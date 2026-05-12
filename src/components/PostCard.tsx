'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  MessageCircle,
  Repeat2,
  Heart,
  TrendingUp,
  Bookmark,
  Share2,
  MoreHorizontal,
} from 'lucide-react';
import { Post } from '../lib/api';
import { Avatar, VerifiedBadge } from './Avatar';
import { timeAgo } from '../utils/timeAgo';
import { auth } from '../lib/firebase';

/* ═══════════════════════════════════════════════════════════════════════════════
   X-App PostCard — Web rebuild (pure HTML/Tailwind/lucide-react)
   ═══════════════════════════════════════════════════════════════════════════════ */

/* ── Color Tokens ──────────────────────────────────────────────────────────── */
const C = {
  bg: '#000000',
  text: '#e7e9ea',
  textDim: '#d6d9db',
  textSecondary: '#8b8f93',
  textLink: '#1d9bf0',
  likeActive: '#f91880',
  likeGlow: 'rgba(249,24,128,0.15)',
  repostActive: '#00ba7c',
  repostGlow: 'rgba(0,186,124,0.15)',
  bookmarkActive: '#1d9bf0',
  bookmarkGlow: 'rgba(29,155,240,0.15)',
  divider: '#2f3336',
  dividerSoft: 'rgba(47,51,54,0.6)',
  mediaBg: '#16181c',
  mediaBorder: '#333639',
};

/* ── Helpers ───────────────────────────────────────────────────────────────── */

export const formatCount = (n: number): string => {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 10_000) return Math.floor(n / 1_000) + 'K';
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  return n.toString();
};

/* Clamp image aspect ratio to sane bounds */
const clampRatio = (w: number, h: number): number => {
  if (!w || !h) return 16 / 9;
  const ratio = w / h;
  return Math.max(0.56, Math.min(2.0, ratio));
};

/* ── Double-Tap Heart Overlay (CSS animation) ─────────────────────────────── */

function AnimatedHeart({ visible }: { visible: boolean }) {
  if (!visible) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
      <Heart
        className="text-[#f91880] fill-[#f91880] animate-[heartBeat_0.9s_ease-out_forwards]"
        style={{ width: 80, height: 80 }}
      />
    </div>
  );
}

/* ── Props ─────────────────────────────────────────────────────────────────── */

interface PostCardProps {
  post: Post;
  onLike: (id: string, liked: boolean) => void;
  onBookmark: (id: string, bookmarked: boolean) => void;
  onDelete: (id: string) => void;
  onRepost: (id: string, reposted: boolean) => void;
  onComment: (id: string, caption?: string, authorUsername?: string, authorDisplayName?: string) => void;
  navigation: any;
}

/* ── PostCard ──────────────────────────────────────────────────────────────── */

const PostCard = React.memo(function PostCard({
  post,
  onLike,
  onBookmark,
  onDelete,
  onRepost,
  onComment,
  navigation,
}: PostCardProps) {
  const currentUser = auth()?.currentUser;
  const [showHeart, setShowHeart] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const lastTapRef = useRef(0);

  // Dynamic image aspect ratio
  const [mediaRatio, setMediaRatio] = useState<number | null>(null);

  // Optimistic state
  const [isLiked, setIsLiked] = useState(post.liked);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [isReposted, setIsReposted] = useState(post.reposted);
  const [repostCount, setRepostCount] = useState(post.repostCount);
  const [isBookmarked, setIsBookmarked] = useState(post.bookmarked);

  // Sync from props
  useEffect(() => {
    setIsLiked(post.liked);
    setLikeCount(post.likeCount);
  }, [post.liked, post.likeCount]);

  useEffect(() => {
    setIsReposted(post.reposted);
    setRepostCount(post.repostCount);
  }, [post.reposted, post.repostCount]);

  useEffect(() => {
    setIsBookmarked(post.bookmarked);
  }, [post.bookmarked]);

  /* ── Navigation ─────────────────────────────────────── */
  const goProfile = useCallback(() => {
    if (navigation) {
      if (post.authorId === currentUser?.uid) {
        navigation.setCurrentView?.('profile');
      } else {
        navigation.setSelectedUserId?.(post.authorId);
        navigation.setCurrentView?.('user-profile');
      }
    }
  }, [navigation, post.authorId, currentUser]);

  const goComments = useCallback(() => {
    if (navigation) {
      // Store post info for the comments screen
      navigation.setSelectedPost?.(post);
    }
    onComment(post.id, post.caption, post.authorUsername, post.authorDisplayName);
  }, [navigation, post, onComment]);

  /* ── Double Tap ─────────────────────────────────────── */
  const handleDoubleTap = useCallback(() => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      if (!isLiked) {
        setIsLiked(true);
        setLikeCount((c) => c + 1);
        onLike(post.id, post.liked);
      }
      setShowHeart(true);
      setTimeout(() => setShowHeart(false), 900);
    }
    lastTapRef.current = now;
  }, [isLiked, onLike, post.id, post.liked]);

  /* ── Image Load — measure natural dimensions ── */
  const handleMediaLoad = useCallback((e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth && img.naturalHeight) {
      setMediaRatio(clampRatio(img.naturalWidth, img.naturalHeight));
    }
  }, []);

  /* ── Actions ────────────────────────────────────────── */
  const handleLike = useCallback(() => {
    const next = !isLiked;
    setIsLiked(next);
    setLikeCount((c) => c + (next ? 1 : -1));
    onLike(post.id, isLiked);
  }, [isLiked, onLike, post.id]);

  const handleRepost = useCallback(() => {
    const next = !isReposted;
    setIsReposted(next);
    setRepostCount((c) => c + (next ? 1 : -1));
    onRepost(post.id, isReposted);
  }, [isReposted, onRepost, post.id]);

  const handleBookmark = useCallback(() => {
    const next = !isBookmarked;
    setIsBookmarked(next);
    onBookmark(post.id, post.bookmarked);
  }, [isBookmarked, onBookmark, post.id, post.bookmarked]);

  const handleShare = useCallback(async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Black94 Post',
          text: post.caption ? `${post.caption.slice(0, 100)}...` : 'Check out this post on Black94!',
          url: typeof window !== 'undefined' ? window.location.href : undefined,
        });
      } catch {
        // User cancelled or share failed — silent
      }
    } else {
      // Fallback: copy to clipboard
      try {
        const text = post.caption ? `${post.caption.slice(0, 100)}... — Black94` : 'Check out this post on Black94!';
        await navigator.clipboard.writeText(text);
      } catch {
        // Clipboard not available — silent
      }
    }
  }, [post.caption]);

  const handleMore = useCallback(() => {
    setShowConfirmDelete(true);
  }, []);

  const confirmDelete = useCallback(() => {
    setShowConfirmDelete(false);
    onDelete(post.id);
  }, [onDelete, post.id]);

  const cancelDelete = useCallback(() => {
    setShowConfirmDelete(false);
  }, []);

  /* ── Render ─────────────────────────────────────────── */
  return (
    <>
      <article
        className="relative px-4 cursor-pointer"
        style={{
          backgroundColor: C.bg,
          borderBottom: `1px solid ${C.dividerSoft}`,
        }}
        onClick={goComments}
      >
        <AnimatedHeart visible={showHeart} />

        {/* ─ Row: Avatar | Content ─ */}
        <div className="flex items-start">
          {/* Avatar */}
          <div
            className="mr-2.5 mt-3"
            onClick={(e) => {
              e.stopPropagation();
              goProfile();
            }}
          >
            <Avatar
              uri={post.authorProfileImage}
              name={post.authorDisplayName}
              size={40}
            />
          </div>

          {/* Content Column */}
          <div className="flex-1 min-w-0">
            {/* User Info Row */}
            <div className="flex items-center flex-nowrap">
              <span
                className="font-bold text-[15px] truncate hover:underline cursor-pointer mr-1"
                style={{ color: C.text, lineHeight: '20px' }}
                onClick={(e) => {
                  e.stopPropagation();
                  goProfile();
                }}
              >
                {post.authorDisplayName || post.authorUsername || 'User'}
              </span>
              <VerifiedBadge
                badge={post.authorBadge}
                isVerified={post.authorIsVerified}
                size={16}
              />
              <span
                className="text-[15px] truncate"
                style={{ color: C.textSecondary, lineHeight: '20px' }}
              >
                @{post.authorUsername || 'user'}
              </span>
              <span
                className="mx-1 text-[15px]"
                style={{ color: C.textSecondary }}
              >
                ·
              </span>
              <span
                className="text-[15px] hover:underline shrink-0"
                style={{ color: C.textSecondary, lineHeight: '20px' }}
              >
                {timeAgo(post.createdAt)}
              </span>

              {/* Spacer + More */}
              <div className="flex-1 min-w-2" />
              <button
                className="w-6 h-5 flex items-center justify-center rounded-full hover:bg-white/[0.07] transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  handleMore();
                }}
                aria-label="More options"
              >
                <MoreHorizontal size={18} color={C.textSecondary} />
              </button>
            </div>

            {/* Caption */}
            {post.caption ? (
              <p
                className="text-[15px] -mt-0.5 whitespace-pre-wrap break-words"
                style={{
                  color: C.text,
                  lineHeight: '20px',
                  letterSpacing: '0.1px',
                  display: '-webkit-box',
                  WebkitLineClamp: 6,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {post.caption}
              </p>
            ) : null}

            {/* Media */}
            {post.mediaUrls?.length > 0 && (
              <div
                className="-mt-0.5 mb-1"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDoubleTap();
                }}
              >
                <div
                  className="overflow-hidden"
                  style={{
                    borderRadius: 14,
                    border: `1px solid ${C.mediaBorder}`,
                  }}
                >
                  <img
                    src={post.mediaUrls[0]}
                    alt="Post media"
                    className="w-full object-cover"
                    style={{
                      aspectRatio: mediaRatio ? mediaRatio : 16 / 9,
                      backgroundColor: C.mediaBg,
                    }}
                    onLoad={handleMediaLoad}
                    draggable={false}
                  />
                </div>
              </div>
            )}

            {/* ── Action Buttons Strip ── */}
            <div
              className="flex items-center justify-between mt-2 pr-1"
            >
              {/* Comment */}
              <button
                className="flex items-center py-1.5 px-0.5 min-w-[32px] rounded-full hover:bg-white/[0.07] transition-colors group"
                onClick={(e) => {
                  e.stopPropagation();
                  goComments();
                }}
                aria-label="Comment"
              >
                <MessageCircle
                  size={17}
                  color={C.textSecondary}
                  className="group-hover:text-[#1d9bf0] transition-colors"
                />
                {post.commentCount > 0 && (
                  <span className="ml-1.5 text-[13px] font-medium" style={{ color: C.textSecondary, lineHeight: '18px' }}>
                    {formatCount(post.commentCount)}
                  </span>
                )}
              </button>

              {/* Repost */}
              <button
                className="flex items-center py-1.5 px-0.5 min-w-[32px] rounded-full hover:bg-white/[0.07] transition-colors group"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRepost();
                }}
                aria-label="Repost"
              >
                <Repeat2
                  size={17}
                  color={isReposted ? C.repostActive : C.textSecondary}
                  className="group-hover:text-[#00ba7c] transition-colors"
                  fill={isReposted ? C.repostActive : 'none'}
                />
                {repostCount > 0 && (
                  <span
                    className="ml-1.5 text-[13px] font-medium"
                    style={{ color: isReposted ? C.repostActive : C.textSecondary, lineHeight: '18px' }}
                  >
                    {formatCount(repostCount)}
                  </span>
                )}
              </button>

              {/* Like */}
              <button
                className="flex items-center py-1.5 px-0.5 min-w-[32px] rounded-full hover:bg-white/[0.07] transition-colors group"
                onClick={(e) => {
                  e.stopPropagation();
                  handleLike();
                }}
                aria-label="Like"
              >
                <Heart
                  size={17}
                  color={isLiked ? C.likeActive : C.textSecondary}
                  className={`group-hover:text-[#f91880] transition-all ${isLiked ? 'scale-110' : ''}`}
                  fill={isLiked ? C.likeActive : 'none'}
                />
                {likeCount > 0 && (
                  <span
                    className="ml-1.5 text-[13px] font-medium"
                    style={{ color: isLiked ? C.likeActive : C.textSecondary, lineHeight: '18px' }}
                  >
                    {formatCount(likeCount)}
                  </span>
                )}
              </button>

              {/* Views / Analytics */}
              <button
                className="flex items-center py-1.5 px-0.5 min-w-[32px] rounded-full hover:bg-white/[0.07] transition-colors"
                onClick={(e) => e.stopPropagation()}
                aria-label="Views"
              >
                <TrendingUp size={17} color={C.textSecondary} />
              </button>

              {/* Bookmark */}
              <button
                className="flex items-center py-1.5 px-0.5 min-w-[32px] rounded-full hover:bg-white/[0.07] transition-colors group"
                onClick={(e) => {
                  e.stopPropagation();
                  handleBookmark();
                }}
                aria-label="Bookmark"
              >
                <Bookmark
                  size={17}
                  color={isBookmarked ? C.bookmarkActive : C.textSecondary}
                  className="group-hover:text-[#1d9bf0] transition-colors"
                  fill={isBookmarked ? C.bookmarkActive : 'none'}
                />
              </button>

              {/* Share */}
              <button
                className="flex items-center py-1.5 px-0.5 min-w-[32px] rounded-full hover:bg-white/[0.07] transition-colors group"
                onClick={(e) => {
                  e.stopPropagation();
                  handleShare();
                }}
                aria-label="Share"
              >
                <Share2
                  size={17}
                  color={C.textSecondary}
                  className="group-hover:text-[#1d9bf0] transition-colors"
                />
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* ── Delete Confirmation Modal ── */}
      {showConfirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
          onClick={cancelDelete}
        >
          <div
            className="rounded-2xl p-4 max-w-xs w-full mx-4"
            style={{ backgroundColor: '#16181c', border: `1px solid ${C.divider}` }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-white mb-2">Delete Post?</h3>
            <p className="text-sm mb-4" style={{ color: C.textSecondary }}>
              This can&apos;t be undone and it will be removed from your profile, the timeline of any accounts that follow you, and from search results.
            </p>
            <div className="flex flex-col gap-2">
              <button
                className="w-full py-2 rounded-full text-sm font-bold text-white transition-colors"
                style={{ backgroundColor: '#f4212e' }}
                onClick={confirmDelete}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
              >
                Delete
              </button>
              <button
                className="w-full py-2 rounded-full text-sm font-bold transition-colors"
                style={{ border: `1px solid ${C.divider}`, color: C.text }}
                onClick={cancelDelete}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
});

export default PostCard;

/* ═══════════════════════════════════════════════════════════════════════════════
   Backward-compat Exports
   ═══════════════════════════════════════════════════════════════════════════════ */

/* PostCardStyles — exported for backward compat, but uses Tailwind in web */
export const PostCardStyles = {
  container: {},
  row: {},
  avatarWrap: {},
  content: {},
  userRow: {},
  displayName: {},
  username: {},
  dot: {},
  time: {},
  userRowSpacer: {},
  moreBtn: {},
  caption: {},
  mediaWrap: {},
  mediaBorder: {},
  media: {},
  actions: {},
  actionBtn: {},
  actionCount: {},
  heartOverlay: {},
};

/* HighlightedCaption — simple text renderer for backward compat */
export function HighlightedCaption({ text, style, numberOfLines, className }: {
  text: string;
  style?: React.CSSProperties;
  numberOfLines?: number;
  className?: string;
}) {
  return (
    <p
      className={`whitespace-pre-wrap break-words ${className || ''}`}
      style={{
        ...style,
        display: numberOfLines ? '-webkit-box' : undefined,
        WebkitLineClamp: numberOfLines || undefined,
        WebkitBoxOrient: numberOfLines ? 'vertical' : undefined,
        overflow: numberOfLines ? 'hidden' : undefined,
      } as React.CSSProperties}
    >
      {text}
    </p>
  );
}
