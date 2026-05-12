'use client';

import { useState, useRef } from 'react';
import { X, Image as ImageIcon, Smile, MapPin, BarChart3 } from 'lucide-react';
import { useB94Store } from '@/components/b94-store';
import { getInitials, getAvatarColor } from '@/lib/mock-data';

export function CreatePostScreen() {
  const { goBack, currentUser } = useB94Store();
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const displayName = currentUser?.displayName || 'You';
  const profileImage = currentUser?.profileImage;

  const handleSubmit = () => {
    if (!text.trim()) return;
    goBack();
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06] shrink-0">
        <button onClick={goBack} className="p-1.5 rounded-full hover:bg-white/[0.06] transition-colors">
          <X className="w-5 h-5 text-gray-200" />
        </button>
        <button
          onClick={handleSubmit}
          className={`px-5 py-1.5 rounded-full font-bold text-[15px] transition-all ${
            text.trim()
              ? 'bg-[#1d9bf0] text-white hover:bg-blue-500'
              : 'bg-[#1d9bf0]/50 text-white/50 cursor-not-allowed'
          }`}
          disabled={!text.trim()}
        >
          Post
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <div className="flex gap-3 p-4">
          {profileImage ? (
            <img src={profileImage} alt={displayName} className="w-10 h-10 rounded-full object-cover shrink-0" />
          ) : (
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0"
              style={{ backgroundColor: getAvatarColor(displayName) }}
            >
              {getInitials(displayName)}
            </div>
          )}
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, 280))}
            placeholder="What's happening?"
            className="flex-1 bg-transparent text-gray-200 text-xl placeholder-gray-600 resize-none outline-none min-h-[200px]"
            autoFocus
            rows={8}
          />
        </div>

        {/* Character Count */}
        <div className="px-16 text-right">
          <span className={`text-[13px] ${text.length > 260 ? (text.length > 280 ? 'text-red-500' : 'text-yellow-500') : 'text-gray-600'}`}>
            {text.length}/280
          </span>
        </div>

        {/* Circle progress */}
        <div className="px-16 py-2">
          <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                text.length > 280 ? 'bg-red-500' : text.length > 260 ? 'bg-yellow-500' : 'bg-[#1d9bf0]'
              }`}
              style={{ width: `${Math.min((text.length / 280) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Image Upload Area */}
        <div className="px-16 py-4">
          <div className="border-2 border-dashed border-white/[0.1] rounded-2xl p-8 text-center hover:border-[#1d9bf0]/30 transition-colors cursor-pointer">
            <ImageIcon className="w-10 h-10 text-gray-600 mx-auto mb-2" />
            <p className="text-gray-500 text-[14px]">Click or drag to add photos</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="shrink-0 border-t border-white/[0.06] px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button className="p-2.5 rounded-full hover:bg-[#1d9bf0]/10 text-[#1d9bf0] transition-colors">
              <ImageIcon className="w-5 h-5" />
            </button>
            <button className="p-2.5 rounded-full hover:bg-[#1d9bf0]/10 text-[#1d9bf0] transition-colors">
              <Smile className="w-5 h-5" />
            </button>
            <button className="p-2.5 rounded-full hover:bg-[#1d9bf0]/10 text-[#1d9bf0] transition-colors">
              <MapPin className="w-5 h-5" />
            </button>
            <button className="p-2.5 rounded-full hover:bg-[#1d9bf0]/10 text-[#1d9bf0] transition-colors">
              <BarChart3 className="w-5 h-5" />
            </button>
          </div>
          <button
            onClick={handleSubmit}
            className={`px-6 py-2 rounded-full font-bold text-[15px] transition-all ${
              text.trim()
                ? 'bg-[#1d9bf0] text-white hover:bg-blue-500'
                : 'bg-[#1d9bf0]/50 text-white/50 cursor-not-allowed'
            }`}
            disabled={!text.trim()}
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
}
