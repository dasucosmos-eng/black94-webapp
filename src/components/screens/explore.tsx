'use client';

import { useState } from 'react';
import { Search, TrendingUp, Users, BadgeCheck } from 'lucide-react';
import { trendingTopics, users, getInitials, type User } from '@/lib/mock-data';
import { useB94Store } from '@/components/b94-store';

const categories = ['For You', 'Technology', 'Music', 'Sports', 'News', 'Entertainment', 'Health', 'Finance'];

function getAvatarColorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const colors = ['#1d9bf0', '#f91880', '#7856ff', '#ff7a00', '#00ba7c', '#ffd400'];
  return colors[Math.abs(hash) % colors.length];
}

function SuggestedUser({ user }: { user: User }) {
  const { setSelectedUserId, setCurrentView } = useB94Store();
  const [following, setFollowing] = useState(false);

  return (
    <div className="flex items-center gap-3 p-3 hover:bg-white/[0.02] transition-colors rounded-xl cursor-pointer"
      onClick={() => {
        setSelectedUserId(user.id);
        setCurrentView('user-profile');
      }}
    >
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0"
        style={{ backgroundColor: getAvatarColorFromName(user.displayName) }}
      >
        {getInitials(user.displayName)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1">
          <span className="font-bold text-[15px] text-gray-200 truncate">{user.displayName}</span>
          {user.isVerified && <BadgeCheck className="w-4 h-4 text-[#1d9bf0] fill-[#1d9bf0] shrink-0" />}
        </div>
        <p className="text-gray-500 text-[13px] truncate">@{user.username}</p>
        <p className="text-gray-400 text-[13px] truncate mt-0.5">{user.bio.slice(0, 50)}...</p>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setFollowing(!following);
        }}
        className={`px-4 py-1.5 rounded-full text-[14px] font-bold transition-all shrink-0 ${
          following
            ? 'bg-transparent border border-gray-600 text-gray-300 hover:border-red-500/50 hover:text-red-500'
            : 'bg-white text-black hover:bg-gray-200'
        }`}
      >
        {following ? 'Following' : 'Follow'}
      </button>
    </div>
  );
}

export function ExploreScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('For You');

  const filteredUsers = users.filter((u) => u.id !== 'u1').slice(0, 6);

  return (
    <div className="min-h-full">
      {/* Search Bar */}
      <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md p-3 border-b border-white/[0.06]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Black94"
            className="w-full bg-zinc-900 text-gray-200 placeholder-gray-500 rounded-full pl-11 pr-4 py-2.5 text-[15px] outline-none border border-white/[0.06] focus:border-[#1d9bf0] focus:bg-zinc-950 transition-all"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 px-3 py-3 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-[14px] font-semibold whitespace-nowrap transition-all shrink-0 ${
              activeCategory === cat
                ? 'bg-white text-black'
                : 'bg-zinc-900 text-gray-300 hover:bg-zinc-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Trending Topics */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-5 h-5 text-[#1d9bf0]" />
          <h2 className="text-xl font-bold text-gray-200">Trending</h2>
        </div>
        <div className="flex gap-2 flex-wrap">
          {trendingTopics.map((topic) => (
            <button
              key={topic.id}
              className="px-4 py-2 rounded-full bg-zinc-900 border border-white/[0.06] text-gray-300 text-[14px] hover:bg-zinc-800 hover:border-[#1d9bf0]/30 transition-all"
            >
              {topic.name}
            </button>
          ))}
        </div>
      </div>

      {/* Suggested Users */}
      <div className="px-4 py-3 border-t border-white/[0.06]">
        <div className="flex items-center gap-2 mb-3">
          <Users className="w-5 h-5 text-[#1d9bf0]" />
          <h2 className="text-xl font-bold text-gray-200">Suggested for you</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {filteredUsers.map((user) => (
            <SuggestedUser key={user.id} user={user} />
          ))}
        </div>
      </div>
    </div>
  );
}
