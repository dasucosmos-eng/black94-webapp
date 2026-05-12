'use client';

import { useState } from 'react';
import { Plus, X, BadgeCheck } from 'lucide-react';
import { stories, getInitials } from '@/lib/mock-data';
import { useB94Store } from '@/components/b94-store';

function getAvatarColorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const colors = ['#1d9bf0', '#f91880', '#7856ff', '#ff7a00', '#00ba7c', '#ffd400'];
  return colors[Math.abs(hash) % colors.length];
}

const STORY_COLORS = [
  'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
  'linear-gradient(135deg, #667eea, #764ba2)',
  'linear-gradient(135deg, #f5af19, #f12711)',
  'linear-gradient(135deg, #11998e, #38ef7d)',
];

export function StoriesScreen() {
  const { setViewingStoryId, setCurrentView } = useB94Store();
  const [activeTab, setActiveTab] = useState('Recent');

  const openStory = (storyId: string) => {
    setViewingStoryId(storyId);
    setCurrentView('story-viewer');
  };

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-white/[0.06] px-4 py-3">
        <h1 className="text-xl font-bold text-gray-200">Stories</h1>
      </div>

      {/* Story Circles */}
      <div className="flex gap-4 px-4 py-4 overflow-x-auto no-scrollbar">
        {/* Your Story */}
        <button className="flex flex-col items-center gap-1 shrink-0">
          <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center border-2 border-white/[0.06] relative">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg"
              style={{ backgroundColor: getAvatarColorFromName('Alex Morgan') }}
            >
              AM
            </div>
            <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[#1d9bf0] border-2 border-black flex items-center justify-center">
              <Plus className="w-3 h-3 text-white" />
            </div>
          </div>
          <span className="text-[12px] text-gray-400">Your Story</span>
        </button>

        {/* Other stories */}
        {stories.filter((s) => !s.isMine).map((story) => (
          <button
            key={story.id}
            onClick={() => openStory(story.id)}
            className="flex flex-col items-center gap-1 shrink-0"
          >
            <div
              className="w-16 h-16 rounded-full p-[3px] relative"
              style={{ background: story.isViewed ? 'rgba(255,255,255,0.1)' : STORY_COLORS[Math.abs(story.id.charCodeAt(1)) % STORY_COLORS.length] }}
            >
              <div className="w-full h-full rounded-full bg-black p-[2px]">
                <div
                  className="w-full h-full rounded-full flex items-center justify-center text-white font-semibold text-sm"
                  style={{ backgroundColor: getAvatarColorFromName(story.user.displayName) }}
                >
                  {getInitials(story.user.displayName)}
                </div>
              </div>
            </div>
            <span className="text-[12px] text-gray-400 max-w-[64px] truncate">{story.user.displayName.split(' ')[0]}</span>
          </button>
        ))}
      </div>

      {/* Story Cards Grid */}
      <div className="border-t border-white/[0.06] px-4 py-3">
        <div className="flex gap-2 mb-3">
          {['Recent', 'Trending', 'Following'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-[14px] font-medium transition-all ${
                activeTab === tab ? 'bg-white text-black' : 'bg-zinc-900 text-gray-400 hover:bg-zinc-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {stories.map((story) => (
            <button
              key={story.id}
              onClick={() => openStory(story.id)}
              className="rounded-2xl overflow-hidden border border-white/[0.06] bg-zinc-900 hover:border-[#1d9bf0]/30 transition-all group"
            >
              <div className="aspect-[3/4] bg-zinc-800 flex flex-col items-center justify-center relative">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white font-semibold text-lg mb-3"
                  style={{ backgroundColor: getAvatarColorFromName(story.user.displayName) }}
                >
                  {getInitials(story.user.displayName)}
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-[14px] text-gray-200">{story.user.displayName}</span>
                  {story.user.isVerified && <BadgeCheck className="w-4 h-4 text-[#1d9bf0] fill-[#1d9bf0]" />}
                </div>
                <span className="text-gray-500 text-[12px] mt-1">{story.timestamp} ago</span>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StoryViewerScreen() {
  const { viewingStoryId, goBack } = useB94Store();
  const [progress, setProgress] = useState(0);

  const story = stories.find((s) => s.id === viewingStoryId);

  if (!story) {
    goBack();
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Progress bars */}
      <div className="flex gap-1 px-3 pt-3">
        <div className="flex-1 h-0.5 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-3 py-3">
        <button onClick={goBack} className="p-1 rounded-full hover:bg-white/10">
          <X className="w-6 h-6 text-white" />
        </button>
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-xs"
            style={{ backgroundColor: getAvatarColorFromName(story.user.displayName) }}
          >
            {getInitials(story.user.displayName)}
          </div>
          <span className="text-white font-semibold text-sm">{story.user.displayName}</span>
          {story.user.isVerified && <BadgeCheck className="w-4 h-4 text-[#1d9bf0] fill-[#1d9bf0]" />}
          <span className="text-gray-400 text-sm">{story.timestamp}</span>
        </div>
        <div className="w-8" />
      </div>

      {/* Story Content */}
      <div
        className="flex-1 flex items-center justify-center cursor-pointer"
        onClick={() => setProgress((p) => (p >= 100 ? 0 : p + 20))}
      >
        <div className="w-full h-full bg-gradient-to-br from-zinc-900 to-zinc-950 flex flex-col items-center justify-center px-8">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-white font-bold text-3xl mb-6"
            style={{ backgroundColor: getAvatarColorFromName(story.user.displayName) }}
          >
            {getInitials(story.user.displayName)}
          </div>
          <p className="text-gray-300 text-lg text-center max-w-sm">
            {story.user.bio}
          </p>
          <p className="text-gray-500 text-sm mt-4">@{story.user.username}</p>
        </div>
      </div>

      {/* Tap areas */}
      <div className="absolute inset-0 flex">
        <div className="w-1/3 cursor-pointer" onClick={goBack} />
        <div className="w-1/3" />
        <div className="w-1/3 cursor-pointer" onClick={() => setProgress(100)} />
      </div>
    </div>
  );
}
