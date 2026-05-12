'use client';

import { useState } from 'react';
import { MapPin, LinkIcon, Calendar, BadgeCheck, Settings } from 'lucide-react';
import { posts, formatNumber, getInitials, getAvatarColor } from '@/lib/mock-data';
import { useB94Store } from '@/components/b94-store';

const profileTabs = ['Posts', 'Replies', 'Media', 'Likes'];

export function ProfileScreen() {
  const { currentUser, setCurrentView } = useB94Store();
  const [activeTab, setActiveTab] = useState('Posts');
  const user = currentUser;

  const displayName = user?.displayName || 'User';
  const username = user?.username || 'user';
  const bio = user?.bio || '';
  const isVerified = user?.isVerified || false;
  const badge = user?.badge || '';

  return (
    <div className="min-h-full">
      {/* Cover */}
      <div className="h-32 md:h-48 bg-gradient-to-br from-zinc-800 to-zinc-950 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
      </div>

      {/* Profile Info */}
      <div className="px-4 -mt-12 relative z-10">
        <div className="flex items-end justify-between mb-3">
          {user?.profileImage ? (
            <img
              src={user.profileImage}
              alt={displayName}
              className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-black"
            />
          ) : (
            <div
              className="w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center text-white font-bold text-2xl md:text-3xl border-4 border-black"
              style={{ backgroundColor: getAvatarColor(displayName) }}
            >
              {getInitials(displayName)}
            </div>
          )}
          <div className="flex items-center gap-2 pb-1">
            <button
              onClick={() => setCurrentView('settings')}
              className="p-2 rounded-full border border-gray-600 hover:bg-white/[0.06] transition-colors"
            >
              <Settings className="w-4 h-4 text-gray-300" />
            </button>
            <button className="px-5 py-1.5 rounded-full border border-gray-600 text-gray-300 font-bold text-[14px] hover:bg-white/[0.06] transition-colors">
              Edit Profile
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1 flex-wrap">
          <h1 className="text-xl font-bold text-gray-200">{displayName}</h1>
          {isVerified && <BadgeCheck className="w-6 h-6 text-[#1d9bf0] fill-[#1d9bf0]" />}
          {badge && <span className="text-[14px]">{badge}</span>}
        </div>
        <p className="text-gray-500 text-[15px]">@{username}</p>

        {bio && <p className="text-gray-300 text-[15px] mt-3 whitespace-pre-wrap">{bio}</p>}

        <div className="flex items-center gap-4 mt-3 text-[14px]">
          <span>
            <strong className="text-gray-200">0</strong>
            <span className="text-gray-500 ml-1">Following</span>
          </span>
          <span>
            <strong className="text-gray-200">0</strong>
            <span className="text-gray-500 ml-1">Followers</span>
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/[0.06] mt-4">
        {profileTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-[14px] font-medium relative transition-colors ${
              activeTab === tab ? 'text-gray-200' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-[#1d9bf0] rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Posts - Show empty state for logged-in user's own profile */}
      <div>
        {activeTab === 'Posts' && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <p className="text-lg">No posts yet</p>
            <p className="text-sm text-gray-600 mt-1">Your posts will appear here.</p>
          </div>
        )}
        {activeTab === 'Likes' && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <p className="text-lg">No likes yet</p>
          </div>
        )}
        {activeTab !== 'Posts' && activeTab !== 'Likes' && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <p className="text-lg">Nothing here yet</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function UserProfileScreen() {
  const { selectedUserId, goBack } = useB94Store();
  const [activeTab, setActiveTab] = useState('Posts');
  const [following, setFollowing] = useState(false);

  // For user profiles, we show mock data since we may not have loaded the profile yet
  const users = require('@/lib/mock-data').users as typeof import('@/lib/mock-data').users;
  const user = users.find((u) => u.id === selectedUserId) || users[0];
  const userPosts = posts.filter((p) => p.userId === user.id);

  return (
    <div className="min-h-full">
      {/* Cover */}
      <div className="h-32 md:h-48 bg-gradient-to-br from-zinc-800 to-zinc-950 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
        <button onClick={goBack} className="absolute top-3 left-3 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* Profile Info */}
      <div className="px-4 -mt-12 relative z-10">
        <div className="flex items-end justify-between mb-3">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-white font-bold text-2xl border-4 border-black"
            style={{ backgroundColor: getAvatarColor(user.displayName) }}
          >
            {getInitials(user.displayName)}
          </div>
          <div className="flex items-center gap-2 pb-1">
            <button
              onClick={() => setFollowing(!following)}
              className={`px-5 py-1.5 rounded-full font-bold text-[14px] transition-all ${
                following
                  ? 'bg-transparent border border-gray-600 text-gray-300 hover:border-red-500/50 hover:text-red-500'
                  : 'bg-white text-black hover:bg-gray-200'
              }`}
            >
              {following ? 'Following' : 'Follow'}
            </button>
            <button className="p-2 rounded-full border border-gray-600 hover:bg-white/[0.06] transition-colors">
              <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <h1 className="text-xl font-bold text-gray-200">{user.displayName}</h1>
          {user.isVerified && <BadgeCheck className="w-6 h-6 text-[#1d9bf0] fill-[#1d9bf0]" />}
          {user.badge && <span className="text-[14px]">{user.badge}</span>}
        </div>
        <p className="text-gray-500 text-[15px]">@{user.username}</p>
        <p className="text-gray-300 text-[15px] mt-3">{user.bio}</p>

        <div className="flex items-center gap-4 mt-3 text-[14px]">
          <span>
            <strong className="text-gray-200">{formatNumber(user.following)}</strong>
            <span className="text-gray-500 ml-1">Following</span>
          </span>
          <span>
            <strong className="text-gray-200">{formatNumber(user.followers)}</strong>
            <span className="text-gray-500 ml-1">Followers</span>
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/[0.06] mt-4">
        {profileTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-[14px] font-medium relative transition-colors ${
              activeTab === tab ? 'text-gray-200' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-[#1d9bf0] rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div>
        {userPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <p className="text-lg">No posts yet</p>
          </div>
        ) : (
          userPosts.map((post) => (
            <article key={post.id} className="border-b border-white/[0.06] px-4 py-3 hover:bg-white/[0.02] transition-colors">
              <div className="flex gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0"
                  style={{ backgroundColor: getAvatarColor(user.displayName) }}
                >
                  {getInitials(user.displayName)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-[15px] text-gray-200">{user.displayName}</span>
                    {user.isVerified && <BadgeCheck className="w-[18px] h-[18px] text-[#1d9bf0] fill-[#1d9bf0]" />}
                    <span className="text-gray-500 text-[15px]">@{user.username} · {post.timestamp}</span>
                  </div>
                  <p className="text-[15px] text-gray-200 mt-0.5 whitespace-pre-wrap">{post.caption}</p>
                  <div className="flex items-center gap-6 mt-2 text-gray-500 text-[13px]">
                    <span>{formatNumber(post.comments)} replies</span>
                    <span>{formatNumber(post.reposts)} reposts</span>
                    <span>{formatNumber(post.likes)} likes</span>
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
