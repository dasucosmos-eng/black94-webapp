'use client';

import { useState } from 'react';
import { Search, PenSquare, BadgeCheck } from 'lucide-react';
import { chats, getInitials, getAvatarColor } from '@/lib/mock-data';
import { useB94Store } from '@/components/b94-store';

export function MessagesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const { setCurrentView, setSelectedChatId } = useB94Store();

  const filteredChats = chats.filter((chat) => {
    const otherUser = chat.participants.find((p) => p.id !== 'u1');
    if (!otherUser) return false;
    return (
      otherUser.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const openChat = (chatId: string) => {
    setSelectedChatId(chatId);
    setCurrentView('chat-room');
  };

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-white/[0.06]">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold text-gray-200">Messages</h1>
          <button className="p-2 rounded-full hover:bg-white/[0.06] transition-colors">
            <PenSquare className="w-5 h-5 text-[#1d9bf0]" />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Direct Messages"
              className="w-full bg-zinc-900 text-gray-200 placeholder-gray-500 rounded-full pl-10 pr-4 py-2 text-[14px] outline-none border border-white/[0.06] focus:border-[#1d9bf0] transition-all"
            />
          </div>
        </div>
      </div>

      {/* Chat List */}
      <div>
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <PenSquare className="w-12 h-12 mb-3 opacity-50" />
            <p className="text-lg">No messages yet</p>
            <p className="text-sm text-gray-600 mt-1">Start a conversation to see messages here.</p>
          </div>
        ) : (
          filteredChats.map((chat) => {
            const otherUser = chat.participants.find((p) => p.id !== 'u1');
            if (!otherUser) return null;
            return (
              <button
                key={chat.id}
                onClick={() => openChat(chat.id)}
                className="w-full flex items-center gap-3 px-4 py-3 border-b border-white/[0.06] hover:bg-white/[0.02] transition-colors text-left"
              >
                <div className="relative shrink-0">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                    style={{ backgroundColor: getAvatarColor(otherUser.displayName) }}
                  >
                    {getInitials(otherUser.displayName)}
                  </div>
                  {chat.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-black" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 min-w-0">
                      <span className="font-bold text-[15px] text-gray-200 truncate">
                        {otherUser.displayName}
                      </span>
                      {otherUser.isVerified && <BadgeCheck className="w-[16px] h-[16px] text-[#1d9bf0] fill-[#1d9bf0] shrink-0" />}
                    </div>
                    <span className="text-gray-500 text-[13px] shrink-0 ml-2">{chat.lastMessageTime}</span>
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <p className="text-gray-500 text-[14px] truncate">{chat.lastMessage}</p>
                    {chat.unreadCount > 0 && (
                      <span className="ml-2 px-2 py-0.5 rounded-full bg-[#1d9bf0] text-white text-[12px] font-bold shrink-0">
                        {chat.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
