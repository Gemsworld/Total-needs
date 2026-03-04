from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends, Cookie, WebSocket
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
import httpx
from datetime import datetime, timezone, timedelta
import math
import json

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

active_connections = {}

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    email: str
    name: str
    picture: Optional[str] = None
    role: str = "vendor"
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

def calculate_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    R = 6371
    lat1_rad, lon1_rad = math.radians(lat1), math.radians(lon1)
    lat2_rad, lon2_rad = math.radians(lat2), math.radians(lon2)
    dlat = lat2_rad - lat1_rad
    dlon = lon2_rad - lon1_rad
    a = math.sin(dlat/2)**2 + math.cos(lat1_rad) * math.cos(lat2_rad) * math.sin(dlon/2)**2
    c = 2 * math.asin(math.sqrt(a))
    return R * c

@api_router.get("/")
async def root():
    return {"message": "Total Needs API", "status": "running"}

@api_router.post("/auth/session")
async def create_session(request: Request, response: Response):
    body = await request.json()
    session_id = body.get("session_id")
    
    if not session_id:
        raise HTTPException(status_code=400, detail="session_id required")
    
    async with httpx.AsyncClient() as client:
        resp = await client.get(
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

@api_router.post("/search", response_model=List[VendorProfile])
async def search_vendors(search_data: SearchQuery):
    query = {
        "$or": [
            {"category": {"$regex": search_data.keyword, "$options": "i"}},
            {"business_name": {"$regex": search_data.keyword, "$options": "i"}},
            {"description": {"$regex": search_data.keyword, "$options": "i"}}
        ]
    }
    
    vendors = await db.vendors.find(query, {"_id": 0}).to_list(100)
    
    if search_data.latitude and search_data.longitude:
        for vendor in vendors:
            distance = calculate_distance(
                search_data.latitude, search_data.longitude,
                vendor["latitude"], vendor["longitude"]
            )
            vendor["distance"] = round(distance, 2)
        
        vendors = [v for v in vendors if v.get("distance", 999) <= search_data.radius]
        vendors.sort(key=lambda x: x.get("distance", 999))
    
    return [VendorProfile(**v) for v in vendors]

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
    
    return [Message(**m) for m in messages]

@api_router.post("/messages")
async def send_message(message_data: MessageCreate, current_user: User = Depends(get_current_user)):
    message_id = f"msg_{uuid.uuid4().hex[:12]}"
    conversation_id = f"{current_user.user_id}_{message_data.receiver_id}"
    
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
    
    return Message(**message_doc)

app.include_router(api_router)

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