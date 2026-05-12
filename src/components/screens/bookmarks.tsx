'use client';

import { Bookmark, Heart, MessageCircle, Repeat2, BadgeCheck } from 'lucide-react';
import { posts as allPosts, formatNumber, getInitials, getAvatarColor } from '@/lib/mock-data';

const bookmarkedPostIds = new Set(['p2', 'p5', 'p8', 'p9']);

export function BookmarksScreen() {
  const bookmarkedPosts = allPosts.filter((p) => bookmarkedPostIds.has(p.id) && !p.isPromoted);

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center gap-2">
          <Bookmark className="w-6 h-6 text-[#1d9bf0] fill-[#1d9bf0]" />
          <h1 className="text-xl font-bold text-gray-200">Bookmarks</h1>
          <span className="text-gray-500 text-[14px]">{bookmarkedPosts.length} items</span>
        </div>
      </div>

      {/* Bookmarks */}
      <div>
        {bookmarkedPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <Bookmark className="w-12 h-12 mb-3 opacity-50" />
            <p className="text-lg">No bookmarks yet</p>
            <p className="text-sm text-gray-600 mt-1">Save posts to read them later.</p>
          </div>
        ) : (
          bookmarkedPosts.map((post) => (
            <article key={post.id} className="border-b border-white/[0.06] px-4 py-3 hover:bg-white/[0.02] transition-colors">
              <div className="flex gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0"
                  style={{ backgroundColor: getAvatarColor(post.user.displayName) }}
                >
                  {getInitials(post.user.displayName)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="font-bold text-[15px] text-gray-200">{post.user.displayName}</span>
                    {post.user.isVerified && <BadgeCheck className="w-[18px] h-[18px] text-[#1d9bf0] fill-[#1d9bf0]" />}
                    <span className="text-gray-500 text-[15px]">@{post.user.username} · {post.timestamp}</span>
                  </div>
                  <p className="text-[15px] text-gray-200 mt-0.5 whitespace-pre-wrap">{post.caption}</p>

                  <div className="flex items-center gap-6 mt-3 -ml-2">
                    <button className="flex items-center gap-1.5 text-gray-500 hover:text-[#1d9bf0] transition-colors">
                      <div className="p-1.5 rounded-full hover:bg-[#1d9bf0]/10">
                        <MessageCircle className="w-[16px] h-[16px]" />
                      </div>
                      <span className="text-[13px]">{post.comments > 0 ? formatNumber(post.comments) : ''}</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-gray-500 hover:text-green-500 transition-colors">
                      <div className="p-1.5 rounded-full hover:bg-green-500/10">
                        <Repeat2 className="w-[16px] h-[16px]" />
                      </div>
                      <span className="text-[13px]">{post.reposts > 0 ? formatNumber(post.reposts) : ''}</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-gray-500 hover:text-pink-500 transition-colors">
                      <div className="p-1.5 rounded-full hover:bg-pink-500/10">
                        <Heart className="w-[16px] h-[16px]" />
                      </div>
                      <span className="text-[13px]">{post.likes > 0 ? formatNumber(post.likes) : ''}</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-[#1d9bf0] transition-colors">
                      <div className="p-1.5 rounded-full">
                        <Bookmark className="w-[16px] h-[16px] fill-[#1d9bf0]" />
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
