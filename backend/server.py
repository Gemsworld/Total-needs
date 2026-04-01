from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends, Cookie, WebSocket, WebSocketDisconnect
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
import httpx
from datetime import datetime, timezone, timedelta
import math
import json
import hashlib
import hmac
import asyncio
import pyotp
import qrcode
import io
import base64
import resend
import secrets

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Environment variables for integrations
PAYSTACK_SECRET_KEY = os.environ.get('PAYSTACK_SECRET_KEY', '')
TWILIO_ACCOUNT_SID = os.environ.get('TWILIO_ACCOUNT_SID', '')
TWILIO_AUTH_TOKEN = os.environ.get('TWILIO_AUTH_TOKEN', '')
TWILIO_PHONE_NUMBER = os.environ.get('TWILIO_PHONE_NUMBER', '')
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
APP_URL = os.environ.get('APP_URL', 'https://local-artisans-6.preview.emergentagent.com')

# Initialize Resend
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

# Subscription Plans Configuration
SUBSCRIPTION_PLANS = {
    'free': {'name': 'Free', 'price': 0, 'features': ['basic_profile', 'limited_photos', 'basic_messaging']},
    'premium': {'name': 'Premium', 'price': 5000, 'features': ['unlimited_photos', 'analytics', 'priority_search', 'featured_listing', 'support_24_7']},
    'pro': {'name': 'Pro', 'price': 15000, 'features': ['all_premium', 'verified_badge', 'sms_notifications', 'booking_calendar', 'advanced_analytics', 'social_integration', 'account_manager']}
}

# WebSocket connection manager
class ConnectionManager:
    def __init__(self):
        self.active_connections: Dict[str, WebSocket] = {}
    
    async def connect(self, websocket: WebSocket, user_id: str):
        await websocket.accept()
        self.active_connections[user_id] = websocket
        logger.info(f"WebSocket connected: {user_id}")
    
    def disconnect(self, user_id: str):
        if user_id in self.active_connections:
            del self.active_connections[user_id]
            logger.info(f"WebSocket disconnected: {user_id}")
    
    async def send_personal_message(self, message: dict, user_id: str):
        if user_id in self.active_connections:
            try:
                await self.active_connections[user_id].send_json(message)
            except Exception as e:
                logger.error(f"Error sending message to {user_id}: {e}")
                self.disconnect(user_id)
    
    async def broadcast(self, message: dict):
        for user_id, connection in list(self.active_connections.items()):
            try:
                await connection.send_json(message)
            except Exception as e:
                logger.error(f"Error broadcasting to {user_id}: {e}")
                self.disconnect(user_id)

manager = ConnectionManager()

# Pydantic Models
class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    email: str
    name: str
    picture: Optional[str] = None
    role: str = "vendor"
    subscription_plan: str = "free"
    subscription_expires: Optional[str] = None
    phone: Optional[str] = None
    language: str = "en"
    push_subscription: Optional[dict] = None
    created_at: str

class SessionData(BaseModel):
    user_id: str
    session_token: str
    expires_at: datetime
    created_at: datetime

class VendorProfile(BaseModel):
    model_config = ConfigDict(extra="ignore")
    vendor_id: str
    user_id: str
    business_name: str
    category: str
    description: str
    address: str
    latitude: float
    longitude: float
    phone: str
    email: str
    hours: Optional[str] = None
    photos: List[str] = []
    rating: float = 0.0
    review_count: int = 0
    verified: bool = False
    subscription_plan: str = "free"
    price_range: Optional[str] = None
    availability: Optional[dict] = None
    created_at: str

class VendorCreate(BaseModel):
    business_name: str
    category: str
    description: str
    address: str
    latitude: float
    longitude: float
    phone: str
    email: str
    hours: Optional[str] = None
    photos: List[str] = []
    price_range: Optional[str] = None

class VendorUpdate(BaseModel):
    business_name: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    address: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    hours: Optional[str] = None
    photos: Optional[List[str]] = None
    price_range: Optional[str] = None
    availability: Optional[dict] = None

class Review(BaseModel):
    model_config = ConfigDict(extra="ignore")
    review_id: str
    vendor_id: str
    user_id: str
    user_name: str
    rating: int
    comment: str
    created_at: str

class ReviewCreate(BaseModel):
    vendor_id: str
    rating: int
    comment: str

class Message(BaseModel):
    model_config = ConfigDict(extra="ignore")
    message_id: str
    conversation_id: str
    sender_id: str
    sender_name: str
    receiver_id: str
    content: str
    timestamp: str
    read: bool = False

class MessageCreate(BaseModel):
    receiver_id: str
    content: str

class SearchQuery(BaseModel):
    keyword: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    radius: Optional[float] = 50
    min_rating: Optional[float] = None
    price_range: Optional[str] = None
    verified_only: Optional[bool] = False
    availability: Optional[str] = None
    sort_by: Optional[str] = "relevance"

class PaymentRequest(BaseModel):
    plan: str
    email: str
    callback_url: str

class BookingCreate(BaseModel):
    vendor_id: str
    date: str
    time: str
    notes: Optional[str] = None

class Booking(BaseModel):
    model_config = ConfigDict(extra="ignore")
    booking_id: str
    vendor_id: str
    user_id: str
    user_name: str
    date: str
    time: str
    status: str = "pending"
    notes: Optional[str] = None
    created_at: str

class PushSubscription(BaseModel):
    endpoint: str
    keys: dict

class LanguageUpdate(BaseModel):
    language: str

# Helper functions
async def get_session_token(request: Request) -> Optional[str]:
    token = request.cookies.get("session_token")
    if not token:
        auth_header = request.headers.get("Authorization")
        if auth_header and auth_header.startswith("Bearer "):
            token = auth_header.split(" ")[1]
    return token

async def get_current_user(request: Request) -> User:
    token = await get_session_token(request)
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    session_doc = await db.user_sessions.find_one({"session_token": token}, {"_id": 0})
    if not session_doc:
        raise HTTPException(status_code=401, detail="Invalid session")
    
    expires_at = session_doc["expires_at"]
    if isinstance(expires_at, str):
        expires_at = datetime.fromisoformat(expires_at)
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    if expires_at < datetime.now(timezone.utc):
        raise HTTPException(status_code=401, detail="Session expired")
    
    user_doc = await db.users.find_one({"user_id": session_doc["user_id"]}, {"_id": 0})
    if not user_doc:
        raise HTTPException(status_code=404, detail="User not found")
    
    return User(**user_doc)

async def get_optional_user(request: Request) -> Optional[User]:
    try:
        return await get_current_user(request)
    except HTTPException:
        return None

# Admin emails - can be configured via environment variable
ADMIN_EMAILS = os.environ.get('ADMIN_EMAILS', 'admin@totalneeds.ng').split(',')

async def get_admin_user(request: Request) -> User:
    """Verify that the current user is an admin"""
    user = await get_current_user(request)
    if user.role != "admin" and user.email not in ADMIN_EMAILS:
        raise HTTPException(status_code=403, detail="Admin access required")
    return user

def calculate_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    R = 6371
    lat1_rad, lon1_rad = math.radians(lat1), math.radians(lon1)
    lat2_rad, lon2_rad = math.radians(lat2), math.radians(lon2)
    dlat = lat2_rad - lat1_rad
    dlon = lon2_rad - lon1_rad
    a = math.sin(dlat/2)**2 + math.cos(lat1_rad) * math.cos(lat2_rad) * math.sin(dlon/2)**2
    c = 2 * math.asin(math.sqrt(a))
    return R * c

async def send_sms_notification(phone: str, message: str):
    """Send SMS notification via Twilio"""
    if not all([TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER]):
        logger.warning("Twilio credentials not configured, skipping SMS")
        return False
    
    try:
        from twilio.rest import Client
        twilio_client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
        twilio_client.messages.create(
            body=message,
            from_=TWILIO_PHONE_NUMBER,
            to=phone
        )
        logger.info(f"SMS sent to {phone}")
        return True
    except Exception as e:
        logger.error(f"Failed to send SMS: {e}")
        return False

# Multi-language translations
TRANSLATIONS = {
    'en': {
        'booking_confirmed': 'Your booking has been confirmed for {date} at {time}',
        'new_message': 'You have a new message from {sender}',
        'subscription_activated': 'Your {plan} subscription is now active',
        'payment_successful': 'Payment of ₦{amount} was successful',
    },
    'pcm': {  # Nigerian Pidgin
        'booking_confirmed': 'Your booking don confirm for {date} at {time}',
        'new_message': 'You get new message from {sender}',
        'subscription_activated': 'Your {plan} subscription don dey active',
        'payment_successful': 'Payment of ₦{amount} don successful',
    },
    'yo': {  # Yoruba
        'booking_confirmed': 'Ipade re ti jẹrisi fun {date} ni {time}',
        'new_message': 'O ni ifiranṣẹ tuntun lati {sender}',
        'subscription_activated': 'Ohun-elo {plan} rẹ ti n ṣiṣẹ',
        'payment_successful': 'Sisanwo ti ₦{amount} ti ṣaṣeyọri',
    },
    'ha': {  # Hausa
        'booking_confirmed': 'An tabbatar da ajiyar ku na {date} da karfe {time}',
        'new_message': 'Kuna da sabon sako daga {sender}',
        'subscription_activated': 'Biyan kudin {plan} ɗin ku yana aiki yanzu',
        'payment_successful': 'Biyan ₦{amount} ya yi nasara',
    },
    'ig': {  # Igbo
        'booking_confirmed': 'Egosipụtara nkwekọrịta gị maka {date} na {time}',
        'new_message': 'I nwere ozi ọhụrụ sitere na {sender}',
        'subscription_activated': 'Ndenye aha {plan} gị na-arụ ọrụ ugbu a',
        'payment_successful': 'Ịkwụ ụgwọ nke ₦{amount} gara nke ọma',
    }
}

def get_translation(key: str, language: str = 'en', **kwargs) -> str:
    lang_translations = TRANSLATIONS.get(language, TRANSLATIONS['en'])
    template = lang_translations.get(key, TRANSLATIONS['en'].get(key, key))
    return template.format(**kwargs)

# API Routes
@api_router.get("/")
async def root():
    return {"message": "Total Needs API", "status": "running", "version": "2.0"}

# Auth Routes
@api_router.post("/auth/session")
async def create_session(request: Request, response: Response):
    body = await request.json()
    session_id = body.get("session_id")
    
    if not session_id:
        raise HTTPException(status_code=400, detail="session_id required")
    
    async with httpx.AsyncClient() as http_client:
        resp = await http_client.get(
            "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
            headers={"X-Session-ID": session_id}
        )
    
    if resp.status_code != 200:
        raise HTTPException(status_code=401, detail="Invalid session_id")
    
    data = resp.json()
    user_id = f"user_{uuid.uuid4().hex[:12]}"
    session_token = data["session_token"]
    expires_at = datetime.now(timezone.utc) + timedelta(days=7)
    
    existing_user = await db.users.find_one({"email": data["email"]}, {"_id": 0})
    if existing_user:
        user_id = existing_user["user_id"]
        await db.users.update_one(
            {"user_id": user_id},
            {"$set": {"name": data["name"], "picture": data.get("picture")}}
        )
    else:
        user_doc = {
            "user_id": user_id,
            "email": data["email"],
            "name": data["name"],
            "picture": data.get("picture"),
            "role": "vendor",
            "subscription_plan": "free",
            "subscription_expires": None,
            "phone": None,
            "language": "en",
            "push_subscription": None,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        await db.users.insert_one(user_doc)
    
    session_doc = {
        "user_id": user_id,
        "session_token": session_token,
        "expires_at": expires_at.isoformat(),
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.user_sessions.insert_one(session_doc)
    
    response.set_cookie(
        key="session_token",
        value=session_token,
        httponly=True,
        secure=True,
        samesite="none",
        path="/",
        max_age=7*24*60*60
    )
    
    user = await db.users.find_one({"user_id": user_id}, {"_id": 0})
    return {"user": user}

@api_router.get("/auth/me")
async def get_me(current_user: User = Depends(get_current_user)):
    return current_user

@api_router.post("/auth/logout")
async def logout(request: Request, response: Response):
    token = await get_session_token(request)
    if token:
        await db.user_sessions.delete_one({"session_token": token})
    response.delete_cookie("session_token", path="/")
    return {"message": "Logged out"}

# Email Helper Function
async def send_email(to_email: str, subject: str, html_content: str):
    """Send email via Resend"""
    if not RESEND_API_KEY:
        logger.warning("Resend API key not configured, skipping email")
        return False
    
    try:
        params = {
            "from": SENDER_EMAIL,
            "to": [to_email],
            "subject": subject,
            "html": html_content
        }
        await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Email sent to {to_email}")
        return True
    except Exception as e:
        logger.error(f"Failed to send email: {e}")
        return False

# Admin Login with Email/Password and 2FA
class AdminLoginRequest(BaseModel):
    email: str
    password: str
    totp_code: Optional[str] = None

class TwoFactorSetupRequest(BaseModel):
    password: str

class TwoFactorVerifyRequest(BaseModel):
    totp_code: str

class PasswordResetRequest(BaseModel):
    email: str

class PasswordResetConfirm(BaseModel):
    token: str
    new_password: str

@api_router.post("/auth/admin/login")
async def admin_login(login_data: AdminLoginRequest, response: Response):
    """Admin login with email/password and optional 2FA"""
    # Check if admin account exists
    admin_account = await db.admin_accounts.find_one({"email": login_data.email}, {"_id": 0})
    
    if not admin_account:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Verify password
    password_hash = hashlib.sha256(login_data.password.encode()).hexdigest()
    if admin_account["password_hash"] != password_hash:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Check if 2FA is enabled
    if admin_account.get("two_factor_enabled"):
        if not login_data.totp_code:
            return {
                "requires_2fa": True,
                "message": "Please enter your 2FA code"
            }
        
        # Verify TOTP code
        totp = pyotp.TOTP(admin_account["two_factor_secret"])
        if not totp.verify(login_data.totp_code, valid_window=1):
            raise HTTPException(status_code=401, detail="Invalid 2FA code")
    
    # Check or create user record
    user = await db.users.find_one({"email": login_data.email}, {"_id": 0})
    if not user:
        user_id = f"admin_{uuid.uuid4().hex[:12]}"
        user = {
            "user_id": user_id,
            "email": login_data.email,
            "name": admin_account.get("name", "Admin"),
            "picture": None,
            "role": "admin",
            "subscription_plan": "pro",
            "subscription_expires": None,
            "phone": None,
            "language": "en",
            "push_subscription": None,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        await db.users.insert_one(user)
    else:
        user_id = user["user_id"]
        if user.get("role") != "admin":
            await db.users.update_one({"user_id": user_id}, {"$set": {"role": "admin"}})
    
    # Create session
    session_token = f"admin_session_{uuid.uuid4().hex}"
    expires_at = datetime.now(timezone.utc) + timedelta(days=7)
    
    session_doc = {
        "user_id": user_id,
        "session_token": session_token,
        "expires_at": expires_at.isoformat(),
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.user_sessions.insert_one(session_doc)
    
    response.set_cookie(
        key="session_token",
        value=session_token,
        httponly=True,
        secure=True,
        samesite="none",
        path="/",
        max_age=7*24*60*60
    )
    
    # Log admin login
    await db.admin_logs.insert_one({
        "log_id": f"log_{uuid.uuid4().hex[:12]}",
        "admin_id": user_id,
        "action": "admin_login",
        "target_type": "session",
        "target_id": session_token[:20],
        "details": {"email": login_data.email, "2fa_used": admin_account.get("two_factor_enabled", False)},
        "created_at": datetime.now(timezone.utc).isoformat()
    })
    
    updated_user = await db.users.find_one({"user_id": user_id}, {"_id": 0})
    return {
        "user": updated_user,
        "message": "Login successful",
        "two_factor_enabled": admin_account.get("two_factor_enabled", False)
    }

@api_router.post("/auth/admin/setup")
async def setup_admin_account(request: Request):
    """One-time setup to create default admin account"""
    existing = await db.admin_accounts.find_one({"email": "admin@totalneeds.ng"}, {"_id": 0})
    if existing:
        return {"message": "Admin account already exists", "email": "admin@totalneeds.ng"}
    
    default_password = "TotalNeeds@2024"
    password_hash = hashlib.sha256(default_password.encode()).hexdigest()
    
    admin_doc = {
        "admin_id": f"admin_{uuid.uuid4().hex[:12]}",
        "email": "admin@totalneeds.ng",
        "name": "Total Needs Admin",
        "password_hash": password_hash,
        "two_factor_enabled": False,
        "two_factor_secret": None,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.admin_accounts.insert_one(admin_doc)
    
    return {
        "message": "Admin account created",
        "email": "admin@totalneeds.ng",
        "default_password": default_password,
        "note": "Please change this password and enable 2FA after first login"
    }

# Two-Factor Authentication Routes
@api_router.post("/auth/admin/2fa/setup")
async def setup_two_factor(data: TwoFactorSetupRequest, admin: User = Depends(get_admin_user)):
    """Generate 2FA secret and QR code for setup"""
    admin_account = await db.admin_accounts.find_one({"email": admin.email}, {"_id": 0})
    if not admin_account:
        raise HTTPException(status_code=404, detail="Admin account not found")
    
    # Verify password
    password_hash = hashlib.sha256(data.password.encode()).hexdigest()
    if admin_account["password_hash"] != password_hash:
        raise HTTPException(status_code=401, detail="Invalid password")
    
    # Generate new secret
    secret = pyotp.random_base32()
    totp = pyotp.TOTP(secret)
    
    # Generate provisioning URI for authenticator apps
    provisioning_uri = totp.provisioning_uri(
        name=admin.email,
        issuer_name="Total Needs Admin"
    )
    
    # Generate QR code
    qr = qrcode.QRCode(version=1, box_size=10, border=5)
    qr.add_data(provisioning_uri)
    qr.make(fit=True)
    
    img = qr.make_image(fill_color="black", back_color="white")
    buffer = io.BytesIO()
    img.save(buffer, format="PNG")
    qr_code_base64 = base64.b64encode(buffer.getvalue()).decode()
    
    # Store pending secret (not activated until verified)
    await db.admin_accounts.update_one(
        {"email": admin.email},
        {"$set": {"pending_2fa_secret": secret}}
    )
    
    return {
        "secret": secret,
        "qr_code": f"data:image/png;base64,{qr_code_base64}",
        "message": "Scan the QR code with your authenticator app, then verify with a code"
    }

@api_router.post("/auth/admin/2fa/verify")
async def verify_two_factor(data: TwoFactorVerifyRequest, admin: User = Depends(get_admin_user)):
    """Verify 2FA code and activate 2FA"""
    admin_account = await db.admin_accounts.find_one({"email": admin.email}, {"_id": 0})
    if not admin_account:
        raise HTTPException(status_code=404, detail="Admin account not found")
    
    pending_secret = admin_account.get("pending_2fa_secret")
    if not pending_secret:
        raise HTTPException(status_code=400, detail="No pending 2FA setup found. Please start setup again.")
    
    # Verify the code
    totp = pyotp.TOTP(pending_secret)
    if not totp.verify(data.totp_code, valid_window=1):
        raise HTTPException(status_code=401, detail="Invalid 2FA code. Please try again.")
    
    # Activate 2FA
    await db.admin_accounts.update_one(
        {"email": admin.email},
        {
            "$set": {
                "two_factor_enabled": True,
                "two_factor_secret": pending_secret
            },
            "$unset": {"pending_2fa_secret": ""}
        }
    )
    
    # Generate backup codes
    backup_codes = [secrets.token_hex(4).upper() for _ in range(8)]
    backup_codes_hashed = [hashlib.sha256(code.encode()).hexdigest() for code in backup_codes]
    
    await db.admin_accounts.update_one(
        {"email": admin.email},
        {"$set": {"backup_codes": backup_codes_hashed}}
    )
    
    # Log 2FA activation
    await db.admin_logs.insert_one({
        "log_id": f"log_{uuid.uuid4().hex[:12]}",
        "admin_id": admin.user_id,
        "action": "enable_2fa",
        "target_type": "admin_account",
        "target_id": admin.email,
        "details": {},
        "created_at": datetime.now(timezone.utc).isoformat()
    })
    
    return {
        "message": "Two-factor authentication enabled successfully",
        "backup_codes": backup_codes,
        "warning": "Save these backup codes in a safe place. They can be used if you lose access to your authenticator app."
    }

@api_router.post("/auth/admin/2fa/disable")
async def disable_two_factor(data: TwoFactorSetupRequest, admin: User = Depends(get_admin_user)):
    """Disable 2FA (requires password)"""
    admin_account = await db.admin_accounts.find_one({"email": admin.email}, {"_id": 0})
    if not admin_account:
        raise HTTPException(status_code=404, detail="Admin account not found")
    
    # Verify password
    password_hash = hashlib.sha256(data.password.encode()).hexdigest()
    if admin_account["password_hash"] != password_hash:
        raise HTTPException(status_code=401, detail="Invalid password")
    
    # Disable 2FA
    await db.admin_accounts.update_one(
        {"email": admin.email},
        {
            "$set": {"two_factor_enabled": False},
            "$unset": {"two_factor_secret": "", "backup_codes": ""}
        }
    )
    
    # Log 2FA deactivation
    await db.admin_logs.insert_one({
        "log_id": f"log_{uuid.uuid4().hex[:12]}",
        "admin_id": admin.user_id,
        "action": "disable_2fa",
        "target_type": "admin_account",
        "target_id": admin.email,
        "details": {},
        "created_at": datetime.now(timezone.utc).isoformat()
    })
    
    return {"message": "Two-factor authentication disabled"}

@api_router.get("/auth/admin/2fa/status")
async def get_two_factor_status(admin: User = Depends(get_admin_user)):
    """Get 2FA status for current admin"""
    admin_account = await db.admin_accounts.find_one({"email": admin.email}, {"_id": 0})
    if not admin_account:
        raise HTTPException(status_code=404, detail="Admin account not found")
    
    return {
        "two_factor_enabled": admin_account.get("two_factor_enabled", False),
        "has_backup_codes": bool(admin_account.get("backup_codes"))
    }

# Password Reset Routes
@api_router.post("/auth/admin/forgot-password")
async def forgot_password(data: PasswordResetRequest):
    """Request password reset email"""
    admin_account = await db.admin_accounts.find_one({"email": data.email}, {"_id": 0})
    
    # Always return success to prevent email enumeration
    if not admin_account:
        return {"message": "If an account exists with this email, a reset link has been sent."}
    
    # Generate reset token
    reset_token = secrets.token_urlsafe(32)
    expires_at = datetime.now(timezone.utc) + timedelta(hours=1)
    
    # Store reset token
    await db.password_resets.insert_one({
        "token": reset_token,
        "email": data.email,
        "expires_at": expires_at.isoformat(),
        "used": False,
        "created_at": datetime.now(timezone.utc).isoformat()
    })
    
    # Send reset email
    reset_url = f"{APP_URL}/admin/reset-password?token={reset_token}"
    
    email_html = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif; background-color: #1e293b;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <tr>
                <td style="text-align: center; padding-bottom: 30px;">
                    <div style="background: linear-gradient(135deg, #ef4444, #f97316); width: 60px; height: 60px; border-radius: 16px; display: inline-block; line-height: 60px;">
                        <span style="color: white; font-size: 24px;">🛡️</span>
                    </div>
                    <h1 style="color: white; margin: 20px 0 10px; font-size: 24px;">Password Reset Request</h1>
                    <p style="color: #94a3b8; margin: 0;">Total Needs Admin Portal</p>
                </td>
            </tr>
            <tr>
                <td style="background-color: #334155; border-radius: 16px; padding: 30px;">
                    <p style="color: #e2e8f0; margin: 0 0 20px; font-size: 16px; line-height: 1.6;">
                        We received a request to reset your admin password. Click the button below to create a new password.
                    </p>
                    <table width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                            <td style="text-align: center; padding: 20px 0;">
                                <a href="{reset_url}" style="background: linear-gradient(135deg, #ef4444, #f97316); color: white; padding: 14px 32px; border-radius: 10px; text-decoration: none; font-weight: 600; display: inline-block;">
                                    Reset Password
                                </a>
                            </td>
                        </tr>
                    </table>
                    <p style="color: #94a3b8; margin: 20px 0 0; font-size: 14px; line-height: 1.6;">
                        This link will expire in 1 hour. If you didn't request this reset, please ignore this email.
                    </p>
                    <hr style="border: none; border-top: 1px solid #475569; margin: 20px 0;">
                    <p style="color: #64748b; margin: 0; font-size: 12px;">
                        If the button doesn't work, copy and paste this link:<br>
                        <span style="color: #94a3b8; word-break: break-all;">{reset_url}</span>
                    </p>
                </td>
            </tr>
            <tr>
                <td style="text-align: center; padding-top: 30px;">
                    <p style="color: #64748b; margin: 0; font-size: 12px;">
                        © 2024 Total Needs. All rights reserved.
                    </p>
                </td>
            </tr>
        </table>
    </body>
    </html>
    """
    
    await send_email(data.email, "Reset Your Admin Password - Total Needs", email_html)
    
    return {"message": "If an account exists with this email, a reset link has been sent."}

@api_router.post("/auth/admin/reset-password")
async def reset_password(data: PasswordResetConfirm):
    """Reset password with token"""
    # Find reset token
    reset_record = await db.password_resets.find_one({"token": data.token, "used": False}, {"_id": 0})
    
    if not reset_record:
        raise HTTPException(status_code=400, detail="Invalid or expired reset token")
    
    # Check expiration
    expires_at = datetime.fromisoformat(reset_record["expires_at"])
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    
    if datetime.now(timezone.utc) > expires_at:
        raise HTTPException(status_code=400, detail="Reset token has expired")
    
    # Validate new password
    if len(data.new_password) < 8:
        raise HTTPException(status_code=400, detail="Password must be at least 8 characters")
    
    # Update password
    new_hash = hashlib.sha256(data.new_password.encode()).hexdigest()
    await db.admin_accounts.update_one(
        {"email": reset_record["email"]},
        {"$set": {"password_hash": new_hash, "updated_at": datetime.now(timezone.utc).isoformat()}}
    )
    
    # Mark token as used
    await db.password_resets.update_one(
        {"token": data.token},
        {"$set": {"used": True, "used_at": datetime.now(timezone.utc).isoformat()}}
    )
    
    # Invalidate all existing sessions for this admin
    user = await db.users.find_one({"email": reset_record["email"]}, {"_id": 0})
    if user:
        await db.user_sessions.delete_many({"user_id": user["user_id"]})
    
    # Log password reset
    await db.admin_logs.insert_one({
        "log_id": f"log_{uuid.uuid4().hex[:12]}",
        "admin_id": user["user_id"] if user else "unknown",
        "action": "password_reset",
        "target_type": "admin_account",
        "target_id": reset_record["email"],
        "details": {},
        "created_at": datetime.now(timezone.utc).isoformat()
    })
    
    return {"message": "Password reset successful. Please login with your new password."}

@api_router.get("/auth/admin/reset-password/verify/{token}")
async def verify_reset_token(token: str):
    """Verify if a reset token is valid"""
    reset_record = await db.password_resets.find_one({"token": token, "used": False}, {"_id": 0})
    
    if not reset_record:
        return {"valid": False, "message": "Invalid or expired reset token"}
    
    expires_at = datetime.fromisoformat(reset_record["expires_at"])
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    
    if datetime.now(timezone.utc) > expires_at:
        return {"valid": False, "message": "Reset token has expired"}
    
    return {"valid": True, "email": reset_record["email"]}

@api_router.put("/auth/admin/change-password")
async def change_admin_password(request: Request, admin: User = Depends(get_admin_user)):
    """Change admin password"""
    body = await request.json()
    current_password = body.get("current_password")
    new_password = body.get("new_password")
    
    if not current_password or not new_password:
        raise HTTPException(status_code=400, detail="Current and new password required")
    
    if len(new_password) < 8:
        raise HTTPException(status_code=400, detail="Password must be at least 8 characters")
    
    admin_account = await db.admin_accounts.find_one({"email": admin.email}, {"_id": 0})
    if not admin_account:
        raise HTTPException(status_code=404, detail="Admin account not found")
    
    current_hash = hashlib.sha256(current_password.encode()).hexdigest()
    if admin_account["password_hash"] != current_hash:
        raise HTTPException(status_code=401, detail="Current password is incorrect")
    
    new_hash = hashlib.sha256(new_password.encode()).hexdigest()
    await db.admin_accounts.update_one(
        {"email": admin.email},
        {"$set": {"password_hash": new_hash, "updated_at": datetime.now(timezone.utc).isoformat()}}
    )
    
    return {"message": "Password changed successfully"}

# User Settings Routes
@api_router.put("/users/language")
async def update_language(data: LanguageUpdate, current_user: User = Depends(get_current_user)):
    if data.language not in TRANSLATIONS:
        raise HTTPException(status_code=400, detail="Unsupported language")
    
    await db.users.update_one(
        {"user_id": current_user.user_id},
        {"$set": {"language": data.language}}
    )
    return {"message": "Language updated", "language": data.language}

@api_router.put("/users/phone")
async def update_phone(request: Request, current_user: User = Depends(get_current_user)):
    body = await request.json()
    phone = body.get("phone")
    if not phone:
        raise HTTPException(status_code=400, detail="Phone number required")
    
    await db.users.update_one(
        {"user_id": current_user.user_id},
        {"$set": {"phone": phone}}
    )
    return {"message": "Phone updated"}

# Push Notification Routes
@api_router.post("/push/subscribe")
async def subscribe_push(subscription: PushSubscription, current_user: User = Depends(get_current_user)):
    await db.users.update_one(
        {"user_id": current_user.user_id},
        {"$set": {"push_subscription": subscription.model_dump()}}
    )
    return {"message": "Push subscription saved"}

@api_router.delete("/push/unsubscribe")
async def unsubscribe_push(current_user: User = Depends(get_current_user)):
    await db.users.update_one(
        {"user_id": current_user.user_id},
        {"$set": {"push_subscription": None}}
    )
    return {"message": "Push subscription removed"}

# Vendor Routes
@api_router.post("/vendors", response_model=VendorProfile)
async def create_vendor(vendor_data: VendorCreate, current_user: User = Depends(get_current_user)):
    vendor_id = f"vendor_{uuid.uuid4().hex[:12]}"
    vendor_doc = {
        "vendor_id": vendor_id,
        "user_id": current_user.user_id,
        **vendor_data.model_dump(),
        "rating": 0.0,
        "review_count": 0,
        "verified": False,
        "subscription_plan": current_user.subscription_plan,
        "availability": None,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.vendors.insert_one(vendor_doc)
    vendor_doc.pop("_id", None)
    return VendorProfile(**vendor_doc)

@api_router.get("/vendors/{vendor_id}", response_model=VendorProfile)
async def get_vendor(vendor_id: str):
    vendor = await db.vendors.find_one({"vendor_id": vendor_id}, {"_id": 0})
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    return VendorProfile(**vendor)

@api_router.put("/vendors/{vendor_id}", response_model=VendorProfile)
async def update_vendor(vendor_id: str, vendor_data: VendorUpdate, current_user: User = Depends(get_current_user)):
    vendor = await db.vendors.find_one({"vendor_id": vendor_id}, {"_id": 0})
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    if vendor["user_id"] != current_user.user_id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    update_data = {k: v for k, v in vendor_data.model_dump().items() if v is not None}
    if update_data:
        await db.vendors.update_one({"vendor_id": vendor_id}, {"$set": update_data})
    
    updated_vendor = await db.vendors.find_one({"vendor_id": vendor_id}, {"_id": 0})
    return VendorProfile(**updated_vendor)

@api_router.get("/vendors/me/profile", response_model=Optional[VendorProfile])
async def get_my_vendor(current_user: User = Depends(get_current_user)):
    vendor = await db.vendors.find_one({"user_id": current_user.user_id}, {"_id": 0})
    if not vendor:
        return None
    return VendorProfile(**vendor)

@api_router.get("/vendors/featured/list")
async def get_featured_vendors():
    """Get featured vendors (verified or premium/pro subscribers)"""
    vendors = await db.vendors.find(
        {"$or": [{"verified": True}, {"subscription_plan": {"$in": ["premium", "pro"]}}]},
        {"_id": 0}
    ).sort("rating", -1).limit(6).to_list(6)
    return vendors

# Vendor Verification Routes
@api_router.post("/vendors/{vendor_id}/request-verification")
async def request_verification(vendor_id: str, current_user: User = Depends(get_current_user)):
    vendor = await db.vendors.find_one({"vendor_id": vendor_id}, {"_id": 0})
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    if vendor["user_id"] != current_user.user_id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    # Check if vendor has Pro subscription
    if current_user.subscription_plan != "pro":
        raise HTTPException(status_code=403, detail="Pro subscription required for verification")
    
    # Create verification request
    verification_doc = {
        "verification_id": f"verify_{uuid.uuid4().hex[:12]}",
        "vendor_id": vendor_id,
        "user_id": current_user.user_id,
        "status": "pending",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.verifications.insert_one(verification_doc)
    
    return {"message": "Verification request submitted", "status": "pending"}

@api_router.get("/vendors/{vendor_id}/verification-status")
async def get_verification_status(vendor_id: str, current_user: User = Depends(get_current_user)):
    verification = await db.verifications.find_one(
        {"vendor_id": vendor_id},
        {"_id": 0}
    )
    if not verification:
        return {"status": "not_requested"}
    return {"status": verification["status"]}

# Advanced Search Routes
@api_router.post("/search", response_model=List[VendorProfile])
async def search_vendors(search_data: SearchQuery):
    query = {
        "$or": [
            {"category": {"$regex": search_data.keyword, "$options": "i"}},
            {"business_name": {"$regex": search_data.keyword, "$options": "i"}},
            {"description": {"$regex": search_data.keyword, "$options": "i"}}
        ]
    }
    
    # Apply filters
    if search_data.min_rating:
        query["rating"] = {"$gte": search_data.min_rating}
    
    if search_data.price_range:
        query["price_range"] = search_data.price_range
    
    if search_data.verified_only:
        query["verified"] = True
    
    vendors = await db.vendors.find(query, {"_id": 0}).to_list(100)
    
    # Calculate distance and filter by radius
    if search_data.latitude and search_data.longitude:
        for vendor in vendors:
            distance = calculate_distance(
                search_data.latitude, search_data.longitude,
                vendor["latitude"], vendor["longitude"]
            )
            vendor["distance"] = round(distance, 2)
        
        vendors = [v for v in vendors if v.get("distance", 999) <= search_data.radius]
    
    # Sort results
    if search_data.sort_by == "distance" and search_data.latitude:
        vendors.sort(key=lambda x: x.get("distance", 999))
    elif search_data.sort_by == "rating":
        vendors.sort(key=lambda x: x.get("rating", 0), reverse=True)
    elif search_data.sort_by == "reviews":
        vendors.sort(key=lambda x: x.get("review_count", 0), reverse=True)
    else:  # relevance - sort by distance first, then rating
        vendors.sort(key=lambda x: (x.get("distance", 999), -x.get("rating", 0)))
    
    return [VendorProfile(**v) for v in vendors]

# Review Routes
@api_router.post("/reviews", response_model=Review)
async def create_review(review_data: ReviewCreate, current_user: User = Depends(get_current_user)):
    vendor = await db.vendors.find_one({"vendor_id": review_data.vendor_id}, {"_id": 0})
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    
    review_id = f"review_{uuid.uuid4().hex[:12]}"
    review_doc = {
        "review_id": review_id,
        "vendor_id": review_data.vendor_id,
        "user_id": current_user.user_id,
        "user_name": current_user.name,
        "rating": review_data.rating,
        "comment": review_data.comment,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.reviews.insert_one(review_doc)
    
    reviews = await db.reviews.find({"vendor_id": review_data.vendor_id}, {"_id": 0}).to_list(1000)
    avg_rating = sum(r["rating"] for r in reviews) / len(reviews) if reviews else 0
    await db.vendors.update_one(
        {"vendor_id": review_data.vendor_id},
        {"$set": {"rating": round(avg_rating, 1), "review_count": len(reviews)}}
    )
    
    review_doc.pop("_id", None)
    return Review(**review_doc)

@api_router.get("/reviews/vendor/{vendor_id}", response_model=List[Review])
async def get_vendor_reviews(vendor_id: str):
    reviews = await db.reviews.find({"vendor_id": vendor_id}, {"_id": 0}).sort("created_at", -1).to_list(100)
    return [Review(**r) for r in reviews]

# Messaging Routes (HTTP fallback)
@api_router.get("/conversations")
async def get_conversations(current_user: User = Depends(get_current_user)):
    messages = await db.messages.find(
        {"$or": [{"sender_id": current_user.user_id}, {"receiver_id": current_user.user_id}]},
        {"_id": 0}
    ).sort("timestamp", -1).to_list(1000)
    
    conversations = {}
    for msg in messages:
        other_id = msg["receiver_id"] if msg["sender_id"] == current_user.user_id else msg["sender_id"]
        if other_id not in conversations:
            conversations[other_id] = msg
    
    return list(conversations.values())

@api_router.get("/messages/{other_user_id}", response_model=List[Message])
async def get_messages(other_user_id: str, current_user: User = Depends(get_current_user)):
    messages = await db.messages.find(
        {"$or": [
            {"sender_id": current_user.user_id, "receiver_id": other_user_id},
            {"sender_id": other_user_id, "receiver_id": current_user.user_id}
        ]},
        {"_id": 0}
    ).sort("timestamp", 1).to_list(1000)
    
    # Mark messages as read
    await db.messages.update_many(
        {"sender_id": other_user_id, "receiver_id": current_user.user_id, "read": False},
        {"$set": {"read": True}}
    )
    
    return [Message(**m) for m in messages]

@api_router.post("/messages")
async def send_message(message_data: MessageCreate, current_user: User = Depends(get_current_user)):
    message_id = f"msg_{uuid.uuid4().hex[:12]}"
    conversation_id = f"{min(current_user.user_id, message_data.receiver_id)}_{max(current_user.user_id, message_data.receiver_id)}"
    
    message_doc = {
        "message_id": message_id,
        "conversation_id": conversation_id,
        "sender_id": current_user.user_id,
        "sender_name": current_user.name,
        "receiver_id": message_data.receiver_id,
        "content": message_data.content,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "read": False
    }
    await db.messages.insert_one(message_doc)
    message_doc.pop("_id", None)
    
    # Send via WebSocket if receiver is connected
    await manager.send_personal_message({
        "type": "new_message",
        "message": message_doc
    }, message_data.receiver_id)
    
    # Send SMS notification if configured
    receiver = await db.users.find_one({"user_id": message_data.receiver_id}, {"_id": 0})
    if receiver and receiver.get("phone") and receiver.get("subscription_plan") in ["premium", "pro"]:
        lang = receiver.get("language", "en")
        sms_message = get_translation("new_message", lang, sender=current_user.name)
        await send_sms_notification(receiver["phone"], sms_message)
    
    return Message(**message_doc)

@api_router.get("/messages/unread/count")
async def get_unread_count(current_user: User = Depends(get_current_user)):
    count = await db.messages.count_documents({
        "receiver_id": current_user.user_id,
        "read": False
    })
    return {"unread_count": count}

# Subscription & Payment Routes
@api_router.get("/subscription/plans")
async def get_subscription_plans():
    return SUBSCRIPTION_PLANS

@api_router.get("/subscription/current")
async def get_current_subscription(current_user: User = Depends(get_current_user)):
    return {
        "plan": current_user.subscription_plan,
        "expires": current_user.subscription_expires,
        "features": SUBSCRIPTION_PLANS.get(current_user.subscription_plan, {}).get("features", [])
    }

@api_router.post("/subscription/initialize")
async def initialize_payment(data: PaymentRequest, current_user: User = Depends(get_current_user)):
    if not PAYSTACK_SECRET_KEY:
        raise HTTPException(status_code=503, detail="Payment service not configured")
    
    plan = SUBSCRIPTION_PLANS.get(data.plan)
    if not plan:
        raise HTTPException(status_code=400, detail="Invalid plan")
    
    if plan["price"] == 0:
        raise HTTPException(status_code=400, detail="Cannot pay for free plan")
    
    amount_kobo = plan["price"] * 100
    reference = f"sub_{uuid.uuid4().hex[:16]}"
    
    async with httpx.AsyncClient() as http_client:
        response = await http_client.post(
            "https://api.paystack.co/transaction/initialize",
            headers={
                "Authorization": f"Bearer {PAYSTACK_SECRET_KEY}",
                "Content-Type": "application/json"
            },
            json={
                "email": data.email,
                "amount": amount_kobo,
                "reference": reference,
                "callback_url": data.callback_url,
                "metadata": {
                    "user_id": current_user.user_id,
                    "plan": data.plan,
                    "custom_fields": [
                        {"display_name": "Plan", "variable_name": "plan", "value": plan["name"]},
                        {"display_name": "User", "variable_name": "user_id", "value": current_user.user_id}
                    ]
                }
            }
        )
        result = response.json()
    
    if result.get("status"):
        # Store payment reference
        await db.payments.insert_one({
            "reference": reference,
            "user_id": current_user.user_id,
            "plan": data.plan,
            "amount": plan["price"],
            "status": "pending",
            "created_at": datetime.now(timezone.utc).isoformat()
        })
        
        return {
            "authorization_url": result["data"]["authorization_url"],
            "reference": result["data"]["reference"]
        }
    
    raise HTTPException(status_code=400, detail=result.get("message", "Payment initialization failed"))

@api_router.get("/subscription/verify/{reference}")
async def verify_payment(reference: str, current_user: User = Depends(get_current_user)):
    if not PAYSTACK_SECRET_KEY:
        raise HTTPException(status_code=503, detail="Payment service not configured")
    
    async with httpx.AsyncClient() as http_client:
        response = await http_client.get(
            f"https://api.paystack.co/transaction/verify/{reference}",
            headers={"Authorization": f"Bearer {PAYSTACK_SECRET_KEY}"}
        )
        result = response.json()
    
    if result.get("status") and result["data"]["status"] == "success":
        # Get payment details
        payment = await db.payments.find_one({"reference": reference}, {"_id": 0})
        if payment and payment["user_id"] == current_user.user_id:
            # Update subscription
            expires_at = datetime.now(timezone.utc) + timedelta(days=30)
            await db.users.update_one(
                {"user_id": current_user.user_id},
                {"$set": {
                    "subscription_plan": payment["plan"],
                    "subscription_expires": expires_at.isoformat()
                }}
            )
            
            # Update vendor profile
            await db.vendors.update_one(
                {"user_id": current_user.user_id},
                {"$set": {"subscription_plan": payment["plan"]}}
            )
            
            # Update payment status
            await db.payments.update_one(
                {"reference": reference},
                {"$set": {"status": "success", "verified_at": datetime.now(timezone.utc).isoformat()}}
            )
            
            # Send notification
            lang = current_user.language
            message = get_translation("subscription_activated", lang, plan=SUBSCRIPTION_PLANS[payment["plan"]]["name"])
            if current_user.phone:
                await send_sms_notification(current_user.phone, message)
            
            return {"status": "success", "plan": payment["plan"], "expires": expires_at.isoformat()}
    
    return {"status": "failed"}

@api_router.post("/subscription/webhook")
async def paystack_webhook(request: Request):
    if not PAYSTACK_SECRET_KEY:
        raise HTTPException(status_code=503, detail="Payment service not configured")
    
    signature = request.headers.get("x-paystack-signature")
    body = await request.body()
    
    computed_signature = hmac.new(
        PAYSTACK_SECRET_KEY.encode('utf-8'),
        body,
        hashlib.sha512
    ).hexdigest()
    
    if not hmac.compare_digest(computed_signature, signature or ""):
        raise HTTPException(status_code=401, detail="Invalid signature")
    
    event = await request.json()
    
    if event.get("event") == "charge.success":
        reference = event["data"]["reference"]
        payment = await db.payments.find_one({"reference": reference}, {"_id": 0})
        
        if payment and payment["status"] == "pending":
            expires_at = datetime.now(timezone.utc) + timedelta(days=30)
            
            await db.users.update_one(
                {"user_id": payment["user_id"]},
                {"$set": {
                    "subscription_plan": payment["plan"],
                    "subscription_expires": expires_at.isoformat()
                }}
            )
            
            await db.vendors.update_one(
                {"user_id": payment["user_id"]},
                {"$set": {"subscription_plan": payment["plan"]}}
            )
            
            await db.payments.update_one(
                {"reference": reference},
                {"$set": {"status": "success", "verified_at": datetime.now(timezone.utc).isoformat()}}
            )
    
    return {"status": "ok"}

# Booking Routes
@api_router.post("/bookings", response_model=Booking)
async def create_booking(booking_data: BookingCreate, current_user: User = Depends(get_current_user)):
    vendor = await db.vendors.find_one({"vendor_id": booking_data.vendor_id}, {"_id": 0})
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    
    # Check if vendor has booking feature (Pro plan)
    if vendor.get("subscription_plan") != "pro":
        raise HTTPException(status_code=403, detail="This vendor doesn't accept online bookings")
    
    # Check for existing booking at same time
    existing = await db.bookings.find_one({
        "vendor_id": booking_data.vendor_id,
        "date": booking_data.date,
        "time": booking_data.time,
        "status": {"$ne": "cancelled"}
    }, {"_id": 0})
    
    if existing:
        raise HTTPException(status_code=409, detail="This time slot is already booked")
    
    booking_id = f"booking_{uuid.uuid4().hex[:12]}"
    booking_doc = {
        "booking_id": booking_id,
        "vendor_id": booking_data.vendor_id,
        "user_id": current_user.user_id,
        "user_name": current_user.name,
        "user_email": current_user.email,
        "user_phone": current_user.phone,
        "date": booking_data.date,
        "time": booking_data.time,
        "status": "pending",
        "notes": booking_data.notes,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.bookings.insert_one(booking_doc)
    booking_doc.pop("_id", None)
    
    # Notify vendor via WebSocket
    vendor_user = await db.users.find_one({"user_id": vendor["user_id"]}, {"_id": 0})
    await manager.send_personal_message({
        "type": "new_booking",
        "booking": booking_doc
    }, vendor["user_id"])
    
    # Send SMS to vendor
    if vendor_user and vendor_user.get("phone"):
        lang = vendor_user.get("language", "en")
        message = f"New booking from {current_user.name} on {booking_data.date} at {booking_data.time}"
        await send_sms_notification(vendor_user["phone"], message)
    
    return Booking(**booking_doc)

@api_router.get("/bookings/vendor/{vendor_id}")
async def get_vendor_bookings(vendor_id: str, current_user: User = Depends(get_current_user)):
    vendor = await db.vendors.find_one({"vendor_id": vendor_id}, {"_id": 0})
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    if vendor["user_id"] != current_user.user_id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    bookings = await db.bookings.find({"vendor_id": vendor_id}, {"_id": 0}).sort("date", 1).to_list(100)
    return bookings

@api_router.get("/bookings/user/me")
async def get_my_bookings(current_user: User = Depends(get_current_user)):
    bookings = await db.bookings.find({"user_id": current_user.user_id}, {"_id": 0}).sort("date", -1).to_list(100)
    return bookings

@api_router.put("/bookings/{booking_id}/status")
async def update_booking_status(booking_id: str, request: Request, current_user: User = Depends(get_current_user)):
    body = await request.json()
    new_status = body.get("status")
    
    if new_status not in ["confirmed", "cancelled", "completed"]:
        raise HTTPException(status_code=400, detail="Invalid status")
    
    booking = await db.bookings.find_one({"booking_id": booking_id}, {"_id": 0})
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    
    vendor = await db.vendors.find_one({"vendor_id": booking["vendor_id"]}, {"_id": 0})
    if vendor["user_id"] != current_user.user_id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    await db.bookings.update_one(
        {"booking_id": booking_id},
        {"$set": {"status": new_status, "updated_at": datetime.now(timezone.utc).isoformat()}}
    )
    
    # Notify customer
    customer = await db.users.find_one({"user_id": booking["user_id"]}, {"_id": 0})
    await manager.send_personal_message({
        "type": "booking_update",
        "booking_id": booking_id,
        "status": new_status
    }, booking["user_id"])
    
    # Send SMS confirmation
    if customer and customer.get("phone") and new_status == "confirmed":
        lang = customer.get("language", "en")
        message = get_translation("booking_confirmed", lang, date=booking["date"], time=booking["time"])
        await send_sms_notification(customer["phone"], message)
    
    return {"message": "Booking status updated", "status": new_status}

@api_router.get("/bookings/{vendor_id}/slots/{date}")
async def get_available_slots(vendor_id: str, date: str):
    """Get available time slots for a vendor on a specific date"""
    all_slots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00']
    
    booked = await db.bookings.find({
        "vendor_id": vendor_id,
        "date": date,
        "status": {"$ne": "cancelled"}
    }, {"_id": 0, "time": 1}).to_list(100)
    
    booked_times = [b["time"] for b in booked]
    available = [slot for slot in all_slots if slot not in booked_times]
    
    return {"date": date, "available_slots": available, "booked_slots": booked_times}

# Analytics Routes (for vendors)
@api_router.get("/analytics/vendor/{vendor_id}")
async def get_vendor_analytics(vendor_id: str, current_user: User = Depends(get_current_user)):
    vendor = await db.vendors.find_one({"vendor_id": vendor_id}, {"_id": 0})
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    if vendor["user_id"] != current_user.user_id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    # Get analytics data
    total_reviews = await db.reviews.count_documents({"vendor_id": vendor_id})
    total_messages = await db.messages.count_documents({
        "$or": [{"sender_id": current_user.user_id}, {"receiver_id": current_user.user_id}]
    })
    total_bookings = await db.bookings.count_documents({"vendor_id": vendor_id})
    pending_bookings = await db.bookings.count_documents({"vendor_id": vendor_id, "status": "pending"})
    
    # Recent reviews
    recent_reviews = await db.reviews.find({"vendor_id": vendor_id}, {"_id": 0}).sort("created_at", -1).limit(5).to_list(5)
    
    # Rating distribution
    rating_dist = {}
    all_reviews = await db.reviews.find({"vendor_id": vendor_id}, {"_id": 0, "rating": 1}).to_list(1000)
    for r in all_reviews:
        rating = r["rating"]
        rating_dist[rating] = rating_dist.get(rating, 0) + 1
    
    return {
        "vendor_id": vendor_id,
        "rating": vendor.get("rating", 0),
        "review_count": vendor.get("review_count", 0),
        "total_messages": total_messages,
        "total_bookings": total_bookings,
        "pending_bookings": pending_bookings,
        "rating_distribution": rating_dist,
        "recent_reviews": recent_reviews
    }

# WebSocket endpoint for real-time chat
@app.websocket("/ws/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: str):
    # Verify user session from query params
    token = websocket.query_params.get("token")
    if not token:
        await websocket.close(code=4001)
        return
    
    session_doc = await db.user_sessions.find_one({"session_token": token}, {"_id": 0})
    if not session_doc or session_doc["user_id"] != user_id:
        await websocket.close(code=4001)
        return
    
    await manager.connect(websocket, user_id)
    
    try:
        while True:
            data = await websocket.receive_json()
            
            if data.get("type") == "message":
                receiver_id = data.get("receiver_id")
                content = data.get("content")
                
                if receiver_id and content:
                    user = await db.users.find_one({"user_id": user_id}, {"_id": 0})
                    message_id = f"msg_{uuid.uuid4().hex[:12]}"
                    conversation_id = f"{min(user_id, receiver_id)}_{max(user_id, receiver_id)}"
                    
                    message_doc = {
                        "message_id": message_id,
                        "conversation_id": conversation_id,
                        "sender_id": user_id,
                        "sender_name": user["name"],
                        "receiver_id": receiver_id,
                        "content": content,
                        "timestamp": datetime.now(timezone.utc).isoformat(),
                        "read": False
                    }
                    await db.messages.insert_one(message_doc)
                    message_doc.pop("_id", None)
                    
                    # Send to sender
                    await manager.send_personal_message({
                        "type": "message_sent",
                        "message": message_doc
                    }, user_id)
                    
                    # Send to receiver
                    await manager.send_personal_message({
                        "type": "new_message",
                        "message": message_doc
                    }, receiver_id)
            
            elif data.get("type") == "typing":
                receiver_id = data.get("receiver_id")
                if receiver_id:
                    await manager.send_personal_message({
                        "type": "typing",
                        "sender_id": user_id
                    }, receiver_id)
            
            elif data.get("type") == "read":
                message_ids = data.get("message_ids", [])
                if message_ids:
                    await db.messages.update_many(
                        {"message_id": {"$in": message_ids}},
                        {"$set": {"read": True}}
                    )
    
    except WebSocketDisconnect:
        manager.disconnect(user_id)
    except Exception as e:
        logger.error(f"WebSocket error for {user_id}: {e}")
        manager.disconnect(user_id)

# ============================================
# ADMIN ROUTES
# ============================================

@api_router.get("/admin/stats")
async def get_admin_stats(admin: User = Depends(get_admin_user)):
    """Get admin dashboard statistics"""
    total_vendors = await db.vendors.count_documents({})
    verified_vendors = await db.vendors.count_documents({"verified": True})
    pending_verifications = await db.verifications.count_documents({"status": "pending"})
    total_users = await db.users.count_documents({})
    total_reviews = await db.reviews.count_documents({})
    total_bookings = await db.bookings.count_documents({})
    
    # Subscription breakdown
    free_count = await db.users.count_documents({"subscription_plan": "free"})
    premium_count = await db.users.count_documents({"subscription_plan": "premium"})
    pro_count = await db.users.count_documents({"subscription_plan": "pro"})
    
    # Recent activity counts (last 7 days)
    week_ago = (datetime.now(timezone.utc) - timedelta(days=7)).isoformat()
    recent_vendors = await db.vendors.count_documents({"created_at": {"$gte": week_ago}})
    recent_reviews = await db.reviews.count_documents({"created_at": {"$gte": week_ago}})
    recent_bookings = await db.bookings.count_documents({"created_at": {"$gte": week_ago}})
    
    return {
        "total_vendors": total_vendors,
        "verified_vendors": verified_vendors,
        "pending_verifications": pending_verifications,
        "total_users": total_users,
        "total_reviews": total_reviews,
        "total_bookings": total_bookings,
        "subscriptions": {
            "free": free_count,
            "premium": premium_count,
            "pro": pro_count
        },
        "recent_activity": {
            "vendors": recent_vendors,
            "reviews": recent_reviews,
            "bookings": recent_bookings
        }
    }

@api_router.get("/admin/verifications")
async def get_all_verifications(
    status: Optional[str] = None,
    skip: int = 0,
    limit: int = 20,
    admin: User = Depends(get_admin_user)
):
    """Get all verification requests with optional status filter"""
    query = {}
    if status:
        query["status"] = status
    
    verifications = await db.verifications.find(query, {"_id": 0}).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
    
    # Enrich with vendor details
    enriched = []
    for v in verifications:
        vendor = await db.vendors.find_one({"vendor_id": v["vendor_id"]}, {"_id": 0})
        user = await db.users.find_one({"user_id": v["user_id"]}, {"_id": 0, "email": 1, "name": 1})
        enriched.append({
            **v,
            "vendor": vendor,
            "user": user
        })
    
    total = await db.verifications.count_documents(query)
    
    return {
        "verifications": enriched,
        "total": total,
        "skip": skip,
        "limit": limit
    }

@api_router.put("/admin/verifications/{verification_id}")
async def update_verification(
    verification_id: str,
    request: Request,
    admin: User = Depends(get_admin_user)
):
    """Approve or reject a verification request"""
    body = await request.json()
    new_status = body.get("status")
    notes = body.get("notes", "")
    
    if new_status not in ["approved", "rejected"]:
        raise HTTPException(status_code=400, detail="Status must be 'approved' or 'rejected'")
    
    verification = await db.verifications.find_one({"verification_id": verification_id}, {"_id": 0})
    if not verification:
        raise HTTPException(status_code=404, detail="Verification not found")
    
    # Update verification status
    await db.verifications.update_one(
        {"verification_id": verification_id},
        {"$set": {
            "status": new_status,
            "reviewed_by": admin.user_id,
            "reviewed_at": datetime.now(timezone.utc).isoformat(),
            "admin_notes": notes
        }}
    )
    
    # If approved, update vendor verified status
    if new_status == "approved":
        await db.vendors.update_one(
            {"vendor_id": verification["vendor_id"]},
            {"$set": {"verified": True}}
        )
        
        # Notify vendor
        vendor_user = await db.users.find_one({"user_id": verification["user_id"]}, {"_id": 0})
        if vendor_user and vendor_user.get("phone"):
            await send_sms_notification(
                vendor_user["phone"],
                "Congratulations! Your Total Needs business profile has been verified."
            )
    
    return {"message": f"Verification {new_status}", "verification_id": verification_id}

@api_router.get("/admin/vendors")
async def get_admin_vendors(
    verified: Optional[bool] = None,
    subscription: Optional[str] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 20,
    admin: User = Depends(get_admin_user)
):
    """Get all vendors with filters for admin management"""
    query = {}
    
    if verified is not None:
        query["verified"] = verified
    
    if subscription:
        query["subscription_plan"] = subscription
    
    if search:
        query["$or"] = [
            {"business_name": {"$regex": search, "$options": "i"}},
            {"email": {"$regex": search, "$options": "i"}},
            {"category": {"$regex": search, "$options": "i"}}
        ]
    
    vendors = await db.vendors.find(query, {"_id": 0}).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
    total = await db.vendors.count_documents(query)
    
    return {
        "vendors": vendors,
        "total": total,
        "skip": skip,
        "limit": limit
    }

@api_router.put("/admin/vendors/{vendor_id}/verify")
async def admin_toggle_verification(
    vendor_id: str,
    request: Request,
    admin: User = Depends(get_admin_user)
):
    """Directly toggle vendor verification status (admin override)"""
    body = await request.json()
    verified = body.get("verified", False)
    
    vendor = await db.vendors.find_one({"vendor_id": vendor_id}, {"_id": 0})
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    
    await db.vendors.update_one(
        {"vendor_id": vendor_id},
        {"$set": {"verified": verified}}
    )
    
    # Log the action
    await db.admin_logs.insert_one({
        "log_id": f"log_{uuid.uuid4().hex[:12]}",
        "admin_id": admin.user_id,
        "action": "toggle_verification",
        "target_type": "vendor",
        "target_id": vendor_id,
        "details": {"verified": verified},
        "created_at": datetime.now(timezone.utc).isoformat()
    })
    
    return {"message": f"Vendor verification set to {verified}", "vendor_id": vendor_id}

@api_router.delete("/admin/vendors/{vendor_id}")
async def admin_delete_vendor(vendor_id: str, admin: User = Depends(get_admin_user)):
    """Delete a vendor profile (admin action)"""
    vendor = await db.vendors.find_one({"vendor_id": vendor_id}, {"_id": 0})
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    
    # Delete vendor and related data
    await db.vendors.delete_one({"vendor_id": vendor_id})
    await db.reviews.delete_many({"vendor_id": vendor_id})
    await db.bookings.delete_many({"vendor_id": vendor_id})
    await db.verifications.delete_many({"vendor_id": vendor_id})
    
    # Log the action
    await db.admin_logs.insert_one({
        "log_id": f"log_{uuid.uuid4().hex[:12]}",
        "admin_id": admin.user_id,
        "action": "delete_vendor",
        "target_type": "vendor",
        "target_id": vendor_id,
        "details": {"business_name": vendor["business_name"]},
        "created_at": datetime.now(timezone.utc).isoformat()
    })
    
    return {"message": "Vendor deleted", "vendor_id": vendor_id}

@api_router.get("/admin/users")
async def get_admin_users(
    role: Optional[str] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 20,
    admin: User = Depends(get_admin_user)
):
    """Get all users for admin management"""
    query = {}
    
    if role:
        query["role"] = role
    
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"email": {"$regex": search, "$options": "i"}}
        ]
    
    users = await db.users.find(query, {"_id": 0}).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
    total = await db.users.count_documents(query)
    
    return {
        "users": users,
        "total": total,
        "skip": skip,
        "limit": limit
    }

@api_router.put("/admin/users/{user_id}/role")
async def admin_update_user_role(
    user_id: str,
    request: Request,
    admin: User = Depends(get_admin_user)
):
    """Update a user's role (make admin, etc.)"""
    body = await request.json()
    new_role = body.get("role")
    
    if new_role not in ["vendor", "admin"]:
        raise HTTPException(status_code=400, detail="Role must be 'vendor' or 'admin'")
    
    user = await db.users.find_one({"user_id": user_id}, {"_id": 0})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    await db.users.update_one(
        {"user_id": user_id},
        {"$set": {"role": new_role}}
    )
    
    # Log the action
    await db.admin_logs.insert_one({
        "log_id": f"log_{uuid.uuid4().hex[:12]}",
        "admin_id": admin.user_id,
        "action": "update_role",
        "target_type": "user",
        "target_id": user_id,
        "details": {"new_role": new_role, "old_role": user.get("role")},
        "created_at": datetime.now(timezone.utc).isoformat()
    })
    
    return {"message": f"User role updated to {new_role}", "user_id": user_id}

@api_router.get("/admin/logs")
async def get_admin_logs(
    skip: int = 0,
    limit: int = 50,
    admin: User = Depends(get_admin_user)
):
    """Get admin activity logs"""
    logs = await db.admin_logs.find({}, {"_id": 0}).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
    total = await db.admin_logs.count_documents({})
    
    return {
        "logs": logs,
        "total": total,
        "skip": skip,
        "limit": limit
    }

@api_router.get("/admin/check")
async def check_admin_status(current_user: User = Depends(get_current_user)):
    """Check if the current user has admin privileges"""
    is_admin = current_user.role == "admin" or current_user.email in ADMIN_EMAILS
    return {"is_admin": is_admin, "email": current_user.email}

# =====================
# PUSH NOTIFICATIONS
# =====================

class PushSubscription(BaseModel):
    endpoint: str
    keys: Dict[str, str]

@api_router.post("/push/subscribe")
async def subscribe_push(subscription: PushSubscription, current_user: User = Depends(get_current_user)):
    """Subscribe to push notifications"""
    try:
        await db.push_subscriptions.update_one(
            {"user_id": current_user.user_id},
            {
                "$set": {
                    "user_id": current_user.user_id,
                    "email": current_user.email,
                    "endpoint": subscription.endpoint,
                    "keys": subscription.keys,
                    "updated_at": datetime.now(timezone.utc).isoformat()
                }
            },
            upsert=True
        )
        return {"success": True, "message": "Push subscription saved"}
    except Exception as e:
        logger.error(f"Push subscribe error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.delete("/push/unsubscribe")
async def unsubscribe_push(current_user: User = Depends(get_current_user)):
    """Unsubscribe from push notifications"""
    try:
        await db.push_subscriptions.delete_one({"user_id": current_user.user_id})
        return {"success": True, "message": "Push subscription removed"}
    except Exception as e:
        logger.error(f"Push unsubscribe error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/push/status")
async def get_push_status(current_user: User = Depends(get_current_user)):
    """Check push notification subscription status"""
    subscription = await db.push_subscriptions.find_one({"user_id": current_user.user_id})
    return {"subscribed": subscription is not None}

# =====================
# USER DASHBOARD
# =====================

class ServiceRequest(BaseModel):
    vendor_id: str
    vendor_name: str
    service_type: str
    message: str
    preferred_date: Optional[str] = None
    preferred_time: Optional[str] = None

@api_router.post("/user/service-requests")
async def create_service_request(request: ServiceRequest, current_user: User = Depends(get_current_user)):
    """Create a new service request/inquiry"""
    try:
        request_doc = {
            "id": str(uuid.uuid4()),
            "user_id": current_user.user_id,
            "user_name": current_user.name,
            "user_email": current_user.email,
            "vendor_id": request.vendor_id,
            "vendor_name": request.vendor_name,
            "service_type": request.service_type,
            "message": request.message,
            "preferred_date": request.preferred_date,
            "preferred_time": request.preferred_time,
            "status": "pending",  # pending, accepted, completed, cancelled
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        }
        await db.service_requests.insert_one(request_doc)
        return {"success": True, "request_id": request_doc["id"], "message": "Service request sent"}
    except Exception as e:
        logger.error(f"Create service request error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/user/service-requests")
async def get_user_service_requests(current_user: User = Depends(get_current_user)):
    """Get all service requests made by the user"""
    try:
        requests = await db.service_requests.find(
            {"user_id": current_user.user_id},
            {"_id": 0}
        ).sort("created_at", -1).to_list(100)
        return {"requests": requests}
    except Exception as e:
        logger.error(f"Get service requests error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/user/favorites/{vendor_id}")
async def add_favorite_vendor(vendor_id: str, current_user: User = Depends(get_current_user)):
    """Add a vendor to user's favorites"""
    try:
        # Get vendor details
        vendor = await db.vendors.find_one({"vendor_id": vendor_id}, {"_id": 0})
        if not vendor:
            raise HTTPException(status_code=404, detail="Vendor not found")
        
        favorite_doc = {
            "user_id": current_user.user_id,
            "vendor_id": vendor_id,
            "vendor_name": vendor.get("business_name", vendor.get("name", "")),
            "vendor_category": vendor.get("category", ""),
            "vendor_image": vendor.get("profile_image", ""),
            "added_at": datetime.now(timezone.utc).isoformat()
        }
        
        # Upsert to avoid duplicates
        await db.user_favorites.update_one(
            {"user_id": current_user.user_id, "vendor_id": vendor_id},
            {"$set": favorite_doc},
            upsert=True
        )
        return {"success": True, "message": "Vendor added to favorites"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Add favorite error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.delete("/user/favorites/{vendor_id}")
async def remove_favorite_vendor(vendor_id: str, current_user: User = Depends(get_current_user)):
    """Remove a vendor from user's favorites"""
    try:
        result = await db.user_favorites.delete_one({
            "user_id": current_user.user_id,
            "vendor_id": vendor_id
        })
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Favorite not found")
        return {"success": True, "message": "Vendor removed from favorites"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Remove favorite error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/user/favorites")
async def get_user_favorites(current_user: User = Depends(get_current_user)):
    """Get all user's favorite vendors"""
    try:
        favorites = await db.user_favorites.find(
            {"user_id": current_user.user_id},
            {"_id": 0}
        ).sort("added_at", -1).to_list(100)
        return {"favorites": favorites}
    except Exception as e:
        logger.error(f"Get favorites error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/user/favorites/{vendor_id}/check")
async def check_favorite_status(vendor_id: str, current_user: User = Depends(get_current_user)):
    """Check if a vendor is in user's favorites"""
    try:
        favorite = await db.user_favorites.find_one({
            "user_id": current_user.user_id,
            "vendor_id": vendor_id
        })
        return {"is_favorite": favorite is not None}
    except Exception as e:
        logger.error(f"Check favorite error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

class Booking(BaseModel):
    vendor_id: str
    vendor_name: str
    service_type: str
    date: str
    time: str
    notes: Optional[str] = None

@api_router.post("/user/bookings")
async def create_booking(booking: Booking, current_user: User = Depends(get_current_user)):
    """Create a new booking"""
    try:
        booking_doc = {
            "id": str(uuid.uuid4()),
            "user_id": current_user.user_id,
            "user_name": current_user.name,
            "user_email": current_user.email,
            "vendor_id": booking.vendor_id,
            "vendor_name": booking.vendor_name,
            "service_type": booking.service_type,
            "date": booking.date,
            "time": booking.time,
            "notes": booking.notes,
            "status": "pending",  # pending, confirmed, completed, cancelled
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        }
        await db.bookings.insert_one(booking_doc)
        return {"success": True, "booking_id": booking_doc["id"], "message": "Booking created"}
    except Exception as e:
        logger.error(f"Create booking error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/user/bookings")
async def get_user_bookings(current_user: User = Depends(get_current_user)):
    """Get all user's bookings"""
    try:
        bookings = await db.bookings.find(
            {"user_id": current_user.user_id},
            {"_id": 0}
        ).sort("created_at", -1).to_list(100)
        return {"bookings": bookings}
    except Exception as e:
        logger.error(f"Get bookings error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.patch("/user/bookings/{booking_id}/cancel")
async def cancel_booking(booking_id: str, current_user: User = Depends(get_current_user)):
    """Cancel a booking"""
    try:
        result = await db.bookings.update_one(
            {"id": booking_id, "user_id": current_user.user_id},
            {
                "$set": {
                    "status": "cancelled",
                    "updated_at": datetime.now(timezone.utc).isoformat()
                }
            }
        )
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Booking not found")
        return {"success": True, "message": "Booking cancelled"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Cancel booking error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/user/chat-history")
async def get_user_chat_history(current_user: User = Depends(get_current_user)):
    """Get user's chat history with vendors"""
    try:
        # Get all conversations where user is a participant
        conversations = await db.conversations.find(
            {"participants": current_user.user_id},
            {"_id": 0}
        ).sort("updated_at", -1).to_list(50)
        
        # Enrich with vendor details
        enriched_conversations = []
        for conv in conversations:
            other_participant = [p for p in conv.get("participants", []) if p != current_user.user_id]
            if other_participant:
                vendor = await db.vendors.find_one(
                    {"user_id": other_participant[0]},
                    {"_id": 0, "business_name": 1, "name": 1, "profile_image": 1, "category": 1}
                )
                conv["vendor_info"] = vendor
            enriched_conversations.append(conv)
        
        return {"conversations": enriched_conversations}
    except Exception as e:
        logger.error(f"Get chat history error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/user/dashboard-summary")
async def get_user_dashboard_summary(current_user: User = Depends(get_current_user)):
    """Get summary data for user dashboard"""
    try:
        # Get counts
        service_requests_count = await db.service_requests.count_documents({"user_id": current_user.user_id})
        favorites_count = await db.user_favorites.count_documents({"user_id": current_user.user_id})
        bookings_count = await db.bookings.count_documents({"user_id": current_user.user_id})
        conversations_count = await db.conversations.count_documents({"participants": current_user.user_id})
        
        # Get recent activity
        recent_requests = await db.service_requests.find(
            {"user_id": current_user.user_id},
            {"_id": 0}
        ).sort("created_at", -1).limit(3).to_list(3)
        
        recent_bookings = await db.bookings.find(
            {"user_id": current_user.user_id},
            {"_id": 0}
        ).sort("created_at", -1).limit(3).to_list(3)
        
        return {
            "summary": {
                "service_requests": service_requests_count,
                "favorites": favorites_count,
                "bookings": bookings_count,
                "conversations": conversations_count
            },
            "recent_requests": recent_requests,
            "recent_bookings": recent_bookings
        }
    except Exception as e:
        logger.error(f"Get dashboard summary error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# =====================
# ADMIN ANALYTICS
# =====================

@api_router.get("/admin/analytics/overview")
async def get_admin_analytics_overview(current_user: User = Depends(get_current_user)):
    """Get comprehensive analytics overview for admin dashboard"""
    # Check admin status
    is_admin = current_user.role == "admin" or current_user.email in ADMIN_EMAILS
    if not is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    try:
        # Basic counts
        total_users = await db.users.count_documents({})
        total_vendors = await db.vendors.count_documents({})
        verified_vendors = await db.vendors.count_documents({"verified": True})
        pending_verifications = await db.verifications.count_documents({"status": "pending"})
        total_reviews = await db.reviews.count_documents({})
        total_bookings = await db.bookings.count_documents({})
        total_conversations = await db.conversations.count_documents({})
        
        # Subscription breakdown
        free_vendors = await db.vendors.count_documents({"subscription_plan": {"$in": ["free", None]}})
        premium_vendors = await db.vendors.count_documents({"subscription_plan": "premium"})
        pro_vendors = await db.vendors.count_documents({"subscription_plan": "pro"})
        
        # Calculate estimated revenue (monthly)
        premium_revenue = premium_vendors * 5000  # ₦5,000/month
        pro_revenue = pro_vendors * 15000  # ₦15,000/month
        total_revenue = premium_revenue + pro_revenue
        
        return {
            "users": {
                "total": total_users,
                "growth": 0  # Will be calculated in growth endpoint
            },
            "vendors": {
                "total": total_vendors,
                "verified": verified_vendors,
                "pending_verification": pending_verifications,
                "verification_rate": round((verified_vendors / total_vendors * 100) if total_vendors > 0 else 0, 1)
            },
            "subscriptions": {
                "free": free_vendors,
                "premium": premium_vendors,
                "pro": pro_vendors
            },
            "revenue": {
                "monthly_estimate": total_revenue,
                "premium_revenue": premium_revenue,
                "pro_revenue": pro_revenue,
                "currency": "NGN"
            },
            "engagement": {
                "total_reviews": total_reviews,
                "total_bookings": total_bookings,
                "total_conversations": total_conversations
            }
        }
    except Exception as e:
        logger.error(f"Admin analytics overview error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/admin/analytics/growth")
async def get_admin_growth_analytics(days: int = 30, current_user: User = Depends(get_current_user)):
    """Get user and vendor growth over time"""
    is_admin = current_user.role == "admin" or current_user.email in ADMIN_EMAILS
    if not is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    try:
        # Calculate date range
        end_date = datetime.now(timezone.utc)
        start_date = end_date - timedelta(days=days)
        
        # User growth by day
        user_growth = []
        vendor_growth = []
        
        for i in range(days):
            day_start = start_date + timedelta(days=i)
            day_end = day_start + timedelta(days=1)
            day_str = day_start.strftime("%Y-%m-%d")
            
            # Count users created on this day
            users_count = await db.users.count_documents({
                "created_at": {
                    "$gte": day_start.isoformat(),
                    "$lt": day_end.isoformat()
                }
            })
            
            # Count vendors created on this day
            vendors_count = await db.vendors.count_documents({
                "created_at": {
                    "$gte": day_start.isoformat(),
                    "$lt": day_end.isoformat()
                }
            })
            
            user_growth.append({"date": day_str, "count": users_count})
            vendor_growth.append({"date": day_str, "count": vendors_count})
        
        # Calculate totals for period
        total_new_users = sum(d["count"] for d in user_growth)
        total_new_vendors = sum(d["count"] for d in vendor_growth)
        
        return {
            "period_days": days,
            "user_growth": {
                "data": user_growth,
                "total_new": total_new_users,
                "average_per_day": round(total_new_users / days, 1) if days > 0 else 0
            },
            "vendor_growth": {
                "data": vendor_growth,
                "total_new": total_new_vendors,
                "average_per_day": round(total_new_vendors / days, 1) if days > 0 else 0
            }
        }
    except Exception as e:
        logger.error(f"Admin growth analytics error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/admin/analytics/categories")
async def get_admin_category_analytics(current_user: User = Depends(get_current_user)):
    """Get popular categories and service distribution"""
    is_admin = current_user.role == "admin" or current_user.email in ADMIN_EMAILS
    if not is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    try:
        # Aggregate vendors by category
        pipeline = [
            {"$group": {"_id": "$category", "count": {"$sum": 1}}},
            {"$sort": {"count": -1}},
            {"$limit": 20}
        ]
        
        category_stats = await db.vendors.aggregate(pipeline).to_list(20)
        
        # Format results
        categories = []
        total_vendors = sum(c["count"] for c in category_stats)
        
        for cat in category_stats:
            if cat["_id"]:
                categories.append({
                    "name": cat["_id"],
                    "count": cat["count"],
                    "percentage": round((cat["count"] / total_vendors * 100) if total_vendors > 0 else 0, 1)
                })
        
        return {
            "categories": categories,
            "total_categories": len(categories),
            "total_vendors": total_vendors
        }
    except Exception as e:
        logger.error(f"Admin category analytics error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/admin/analytics/geographic")
async def get_admin_geographic_analytics(current_user: User = Depends(get_current_user)):
    """Get geographic distribution of vendors and users"""
    is_admin = current_user.role == "admin" or current_user.email in ADMIN_EMAILS
    if not is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    try:
        # Aggregate vendors by city/location
        # Extract city from address field
        vendors = await db.vendors.find({}, {"_id": 0, "address": 1, "city": 1}).to_list(1000)
        
        city_counts = {}
        for vendor in vendors:
            # Try to extract city from address or use city field
            city = vendor.get("city", "")
            if not city and vendor.get("address"):
                # Try to extract city from address (last part usually)
                address_parts = vendor["address"].split(",")
                if len(address_parts) >= 2:
                    city = address_parts[-1].strip()
                elif len(address_parts) == 1:
                    city = address_parts[0].strip()
            
            if city:
                city = city.strip()
                city_counts[city] = city_counts.get(city, 0) + 1
        
        # Sort by count and format
        sorted_cities = sorted(city_counts.items(), key=lambda x: x[1], reverse=True)
        total = sum(c[1] for c in sorted_cities)
        
        geographic_data = []
        for city, count in sorted_cities[:15]:  # Top 15 cities
            geographic_data.append({
                "city": city,
                "vendor_count": count,
                "percentage": round((count / total * 100) if total > 0 else 0, 1)
            })
        
        return {
            "distribution": geographic_data,
            "total_locations": len(city_counts),
            "total_vendors": total
        }
    except Exception as e:
        logger.error(f"Admin geographic analytics error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/admin/analytics/engagement")
async def get_admin_engagement_analytics(days: int = 30, current_user: User = Depends(get_current_user)):
    """Get engagement metrics (bookings, messages, reviews over time)"""
    is_admin = current_user.role == "admin" or current_user.email in ADMIN_EMAILS
    if not is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    try:
        end_date = datetime.now(timezone.utc)
        start_date = end_date - timedelta(days=days)
        
        # Aggregate engagement data
        bookings_data = []
        reviews_data = []
        messages_data = []
        
        for i in range(days):
            day_start = start_date + timedelta(days=i)
            day_end = day_start + timedelta(days=1)
            day_str = day_start.strftime("%Y-%m-%d")
            
            # Count bookings
            bookings_count = await db.bookings.count_documents({
                "created_at": {
                    "$gte": day_start.isoformat(),
                    "$lt": day_end.isoformat()
                }
            })
            
            # Count reviews
            reviews_count = await db.reviews.count_documents({
                "created_at": {
                    "$gte": day_start.isoformat(),
                    "$lt": day_end.isoformat()
                }
            })
            
            # Count service requests
            requests_count = await db.service_requests.count_documents({
                "created_at": {
                    "$gte": day_start.isoformat(),
                    "$lt": day_end.isoformat()
                }
            })
            
            bookings_data.append({"date": day_str, "count": bookings_count})
            reviews_data.append({"date": day_str, "count": reviews_count})
            messages_data.append({"date": day_str, "count": requests_count})
        
        # Calculate totals
        total_bookings = sum(d["count"] for d in bookings_data)
        total_reviews = sum(d["count"] for d in reviews_data)
        total_requests = sum(d["count"] for d in messages_data)
        
        # Get booking status breakdown
        pending_bookings = await db.bookings.count_documents({"status": "pending"})
        confirmed_bookings = await db.bookings.count_documents({"status": "confirmed"})
        completed_bookings = await db.bookings.count_documents({"status": "completed"})
        cancelled_bookings = await db.bookings.count_documents({"status": "cancelled"})
        
        return {
            "period_days": days,
            "bookings": {
                "data": bookings_data,
                "total": total_bookings,
                "status_breakdown": {
                    "pending": pending_bookings,
                    "confirmed": confirmed_bookings,
                    "completed": completed_bookings,
                    "cancelled": cancelled_bookings
                }
            },
            "reviews": {
                "data": reviews_data,
                "total": total_reviews
            },
            "service_requests": {
                "data": messages_data,
                "total": total_requests
            }
        }
    except Exception as e:
        logger.error(f"Admin engagement analytics error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/admin/analytics/revenue")
async def get_admin_revenue_analytics(current_user: User = Depends(get_current_user)):
    """Get detailed revenue analytics"""
    is_admin = current_user.role == "admin" or current_user.email in ADMIN_EMAILS
    if not is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    try:
        # Get subscription counts
        free_count = await db.vendors.count_documents({"subscription_plan": {"$in": ["free", None, ""]}})
        premium_count = await db.vendors.count_documents({"subscription_plan": "premium"})
        pro_count = await db.vendors.count_documents({"subscription_plan": "pro"})
        
        # Pricing
        premium_price = 5000
        pro_price = 15000
        
        # Calculate revenue
        monthly_premium = premium_count * premium_price
        monthly_pro = pro_count * pro_price
        monthly_total = monthly_premium + monthly_pro
        
        # Projected annual
        annual_revenue = monthly_total * 12
        
        # Conversion rate
        total_vendors = free_count + premium_count + pro_count
        paid_vendors = premium_count + pro_count
        conversion_rate = round((paid_vendors / total_vendors * 100) if total_vendors > 0 else 0, 1)
        
        return {
            "monthly": {
                "total": monthly_total,
                "premium": monthly_premium,
                "pro": monthly_pro,
                "currency": "NGN"
            },
            "annual_projected": annual_revenue,
            "subscriptions": {
                "free": free_count,
                "premium": premium_count,
                "pro": pro_count,
                "total": total_vendors,
                "paid_percentage": conversion_rate
            },
            "pricing": {
                "premium": premium_price,
                "pro": pro_price,
                "currency": "NGN"
            },
            "average_revenue_per_vendor": round(monthly_total / total_vendors if total_vendors > 0 else 0, 2)
        }
    except Exception as e:
        logger.error(f"Admin revenue analytics error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Include router
app.include_router(api_router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
