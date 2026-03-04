import React from 'react';
import { Share2, MessageCircle, Twitter, Facebook, Link2, Check } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from 'sonner';

const shareText = (vendor) => `Check out ${vendor.business_name} on Total Needs! ⭐ ${vendor.rating}/5 rating. ${vendor.description.substring(0, 100)}...`;

export default function SocialShare({ vendor, size = 'default' }) {
  const shareUrl = `${window.location.origin}/vendor/${vendor.vendor_id}`;

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(shareText(vendor));
    const url = encodeURIComponent(shareUrl);
    window.open(`https://wa.me/?text=${text}%20${url}`, '_blank');
  };

  const handleTwitterShare = () => {
    const text = encodeURIComponent(shareText(vendor));
    const url = encodeURIComponent(shareUrl);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  };

  const handleFacebookShare = () => {
    const url = encodeURIComponent(shareUrl);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success('Link copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy link');
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: vendor.business_name,
          text: shareText(vendor),
          url: shareUrl
        });
      } catch (error) {
        if (error.name !== 'AbortError') {
          toast.error('Failed to share');
        }
      }
    }
  };

  const sizeClasses = {
    small: 'w-8 h-8',
    default: 'w-10 h-10',
    large: 'w-12 h-12'
  };

  const iconSize = {
    small: 'w-4 h-4',
    default: 'w-5 h-5',
    large: 'w-6 h-6'
  };

  return (
    <div className="flex flex-wrap gap-2">
      {navigator.share && (
        <Button
          onClick={handleNativeShare}
          size={size}
          variant="outline"
          className={`${sizeClasses[size]} rounded-xl`}
          title="Share"
        >
          <Share2 className={iconSize[size]} />
        </Button>
      )}

      <Button
        onClick={handleWhatsAppShare}
        size={size}
        className={`${sizeClasses[size]} bg-[#25D366] hover:bg-[#25D366]/90 text-white rounded-xl`}
        title="Share on WhatsApp"
      >
        <MessageCircle className={iconSize[size]} />
      </Button>

      <Button
        onClick={handleTwitterShare}
        size={size}
        className={`${sizeClasses[size]} bg-[#1DA1F2] hover:bg-[#1DA1F2]/90 text-white rounded-xl`}
        title="Share on Twitter"
      >
        <Twitter className={iconSize[size]} />
      </Button>

      <Button
        onClick={handleFacebookShare}
        size={size}
        className={`${sizeClasses[size]} bg-[#1877F2] hover:bg-[#1877F2]/90 text-white rounded-xl`}
        title="Share on Facebook"
      >
        <Facebook className={iconSize[size]} />
      </Button>

      <Button
        onClick={handleCopyLink}
        size={size}
        variant="outline"
        className={`${sizeClasses[size]} rounded-xl`}
        title="Copy Link"
      >
        <Link2 className={iconSize[size]} />
      </Button>
    </div>
  );
}

export function ShareButton({ vendor, variant = 'default', className = '' }) {
  const [showMenu, setShowMenu] = React.useState(false);

  return (
    <div className="relative">
      <Button
        onClick={() => setShowMenu(!showMenu)}
        variant={variant}
        className={`gap-2 ${className}`}
      >
        <Share2 className="w-4 h-4" />
        Share
      </Button>

      {showMenu && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowMenu(false)}
          />
          <div className="absolute right-0 mt-2 p-4 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50">
            <SocialShare vendor={vendor} size="default" />
          </div>
        </>
      )}
    </div>
  );
}
