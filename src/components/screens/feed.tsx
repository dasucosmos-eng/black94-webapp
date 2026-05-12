'use client';

import { useState, useCallback, useRef } from 'react';
import {
  Heart,
  MessageCircle,
  Repeat2,
  Bookmark,
  Share2,
  BarChart3,
  Image as ImageIcon,
  Smile,
  BadgeCheck,
} from 'lucide-react';
import { posts as mockPosts, formatNumber, getInitials, getAvatarColor, type Post as MockPost } from '@/lib/mock-data';
import { useB94Store } from '@/components/b94-store';

function AvatarFallback({ name, size = 'md', imageUrl }: { name: string; size?: 'sm' | 'md' | 'lg'; imageUrl?: string | null }) {
  const color = getAvatarColor(name);
  const sizeClass = size === 'sm' ? 'w-8 h-8 text-xs' : size === 'lg' ? 'w-16 h-16 text-xl' : 'w-10 h-10 text-sm';

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={name}
        className={`${sizeClass} rounded-full object-cover shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full flex items-center justify-center text-white font-semibold shrink-0`}
      style={{ backgroundColor: color }}
    >
      {getInitials(name)}
    </div>
  );
}

function PostCard({ post }: { post: MockPost }) {
  const { setCurrentView, setSelectedUserId, triggerLikeAnimation, clearLikeAnimation, likeAnimations } = useB94Store();
  const [liked, setLiked] = useState(post.isLiked);
  const [bookmarked, setBookmarked] = useState(post.isBookmarked);
  const [reposted, setReposted] = useState(post.isReposted);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [repostCount, setRepostCount] = useState(post.reposts);
  const [showHeart, setShowHeart] = useState(false);
  const lastTapRef = useRef(0);

  const handleDoubleTap = useCallback(() => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      if (!liked) {
        setLiked(true);
        setLikeCount((c) => c + 1);
      }
      triggerLikeAnimation(post.id);
      setShowHeart(true);
      setTimeout(() => setShowHeart(false), 800);
    }
    lastTapRef.current = now;
  }, [liked, post.id, triggerLikeAnimation]);

  const animated = likeAnimations[post.id];

  return (
    <article
      className="border-b border-white/[0.06] px-4 py-3 transition-colors hover:bg-white/[0.02] cursor-pointer"
      onClick={handleDoubleTap}
    >
      {post.isPromoted && (
        <div className="text-[11px] text-gray-500 mb-1 pl-12">Promoted</div>
      )}
      <div className="flex gap-3">
        <div
          onClick={(e) => {
            e.stopPropagation();
            setSelectedUserId(post.userId);
            setCurrentView('user-profile');
          }}
        >
          <AvatarFallback name={post.user.displayName} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 flex-wrap">
            <span
              className="font-bold text-[15px] text-gray-200 hover:underline cursor-pointer truncate"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedUserId(post.userId);
                setCurrentView('user-profile');
              }}
            >
              {post.user.displayName}
            </span>
            {post.user.isVerified && <BadgeCheck className="w-[18px] h-[18px] text-[#1d9bf0] fill-[#1d9bf0] shrink-0" />}
            <span className="text-gray-500 text-[15px] truncate">@{post.user.username}</span>
            <span className="text-gray-500 text-[15px]">·</span>
            <span className="text-gray-500 text-[15px] hover:underline shrink-0">{post.timestamp}</span>
          </div>

          {post.user.badge && (
            <span className="text-[12px] text-gray-500">{post.user.badge}</span>
          )}

          <div className="text-[15px] text-gray-200 whitespace-pre-wrap mt-0.5 leading-relaxed">
            {post.caption}
          </div>

          {post.image && (
            <div className="mt-3 rounded-2xl overflow-hidden border border-white/[0.06] bg-zinc-900 h-64 flex items-center justify-center">
              <ImageIcon className="w-12 h-12 text-gray-600" />
            </div>
          )}

          <div className="flex items-center justify-between mt-3 max-w-md -ml-2">
            <button
              className="group flex items-center gap-1 text-gray-500 hover:text-[#1d9bf0] transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentView('messages');
              }}
            >
              <div className="p-2 rounded-full group-hover:bg-[#1d9bf0]/10 transition-colors">
                <MessageCircle className="w-[18px] h-[18px]" />
              </div>
              <span className="text-[13px]">{post.comments > 0 ? formatNumber(post.comments) : ''}</span>
            </button>

            <button
              className={`group flex items-center gap-1 transition-colors ${reposted ? 'text-green-500' : 'text-gray-500 hover:text-green-500'}`}
              onClick={(e) => {
                e.stopPropagation();
                setReposted(!reposted);
                setRepostCount((c) => (reposted ? c - 1 : c + 1));
              }}
            >
              <div className="p-2 rounded-full group-hover:bg-green-500/10 transition-colors">
                <Repeat2 className="w-[18px] h-[18px]" />
              </div>
              <span className="text-[13px]">{repostCount > 0 ? formatNumber(repostCount) : ''}</span>
            </button>

            <button
              className={`group flex items-center gap-1 transition-colors ${liked ? 'text-pink-500' : 'text-gray-500 hover:text-pink-500'}`}
              onClick={(e) => {
                e.stopPropagation();
                setLiked(!liked);
                setLikeCount((c) => (liked ? c - 1 : c + 1));
              }}
            >
              <div className="p-2 rounded-full group-hover:bg-pink-500/10 transition-colors relative">
                <Heart className={`w-[18px] h-[18px] transition-transform ${liked ? 'fill-pink-500 scale-110' : ''} ${animated ? 'animate-bounce' : ''}`} />
              </div>
              <span className="text-[13px]">{likeCount > 0 ? formatNumber(likeCount) : ''}</span>
            </button>

            <button
              className={`group flex items-center gap-1 transition-colors ${bookmarked ? 'text-[#1d9bf0]' : 'text-gray-500 hover:text-[#1d9bf0]'}`}
              onClick={(e) => {
                e.stopPropagation();
                setBookmarked(!bookmarked);
              }}
            >
              <div className="p-2 rounded-full group-hover:bg-[#1d9bf0]/10 transition-colors">
                <Bookmark className={`w-[18px] h-[18px] ${bookmarked ? 'fill-[#1d9bf0]' : ''}`} />
              </div>
            </button>

            <button
              className="group text-gray-500 hover:text-[#1d9bf0] transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-2 rounded-full group-hover:bg-[#1d9bf0]/10 transition-colors">
                <BarChart3 className="w-[18px] h-[18px]" />
              </div>
            </button>

            <button
              className="group text-gray-500 hover:text-[#1d9bf0] transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-2 rounded-full group-hover:bg-[#1d9bf0]/10 transition-colors">
                <Share2 className="w-[18px] h-[18px]" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {showHeart && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <Heart
            className="w-24 h-24 text-pink-500 fill-pink-500 animate-ping"
            onAnimationEnd={() => clearLikeAnimation(post.id)}
          />
        </div>
      )}
    </article>
  );
}

export function FeedScreen() {
  const { currentUser } = useB94Store();
  const [postText, setPostText] = useState('');
  const displayName = currentUser?.displayName || 'You';
  const profileImage = currentUser?.profileImage;

  const feedPosts = useState(() => {
    const result: MockPost[] = [];
    mockPosts.forEach((post, index) => {
      result.push(post);
      if ((index + 1) % 5 === 0) {
        result.push({ ...mockPosts[mockPosts.length - 1], id: `ad-${index}`, caption: '🚀 Black94 Premium — Grow your audience with AI-powered analytics, scheduling, and content suggestions. Try 30 days free!' });
      }
    });
    return result;
  })[0];

  return (
    <div className="min-h-full">
      {/* Post Composer */}
      <div className="border-b border-white/[0.06] p-4">
        <div className="flex gap-3">
          <AvatarFallback name={displayName} imageUrl={profileImage} />
          <div className="flex-1">
            <textarea
              value={postText}
              onChange={(e) => setPostText(e.target.value.slice(0, 280))}
              placeholder="What's happening?"
              className="w-full bg-transparent text-gray-200 text-lg placeholder-gray-600 resize-none outline-none min-h-[60px]"
              rows={2}
            />
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/[0.06]">
              <div className="flex items-center gap-1">
                <button className="p-2 rounded-full hover:bg-[#1d9bf0]/10 text-[#1d9bf0] transition-colors">
                  <ImageIcon className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-full hover:bg-[#1d9bf0]/10 text-[#1d9bf0] transition-colors">
                  <Smile className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-[13px] ${postText.length > 260 ? (postText.length > 280 ? 'text-red-500' : 'text-yellow-500') : 'text-gray-600'}`}>
                  {postText.length}/280
                </span>
                <button
                  className={`px-5 py-1.5 rounded-full font-bold text-[15px] transition-all ${
                    postText.trim()
                      ? 'bg-[#1d9bf0] text-white hover:bg-blue-500'
                      : 'bg-[#1d9bf0]/50 text-white/50 cursor-not-allowed'
                  }`}
                  disabled={!postText.trim()}
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feed */}
      <div>
        {feedPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

export { AvatarFallback };
