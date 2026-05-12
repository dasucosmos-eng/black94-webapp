'use client';

import { useState } from 'react';
import { Bell, Heart, MessageCircle, Repeat2, UserPlus, AtSign, BadgeCheck, CheckCheck } from 'lucide-react';
import { notifications as initialNotifications, getInitials } from '@/lib/mock-data';
import { useB94Store } from '@/components/b94-store';

const tabs = ['All', 'Mentions', 'Likes', 'Follows'];

function getAvatarColorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const colors = ['#1d9bf0', '#f91880', '#7856ff', '#ff7a00', '#00ba7c', '#ffd400'];
  return colors[Math.abs(hash) % colors.length];
}

export function NotificationsScreen() {
  const [activeTab, setActiveTab] = useState('All');
  const [notifs, setNotifs] = useState(initialNotifications);
  const { setUnreadNotifications } = useB94Store();

  const filteredNotifs = notifs.filter((n) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Mentions') return n.type === 'mention';
    if (activeTab === 'Likes') return n.type === 'like';
    if (activeTab === 'Follows') return n.type === 'follow';
    return true;
  });

  const markAllRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadNotifications(0);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart className="w-4 h-4 text-pink-500" />;
      case 'follow':
        return <UserPlus className="w-4 h-4 text-[#1d9bf0]" />;
      case 'mention':
        return <AtSign className="w-4 h-4 text-[#1d9bf0]" />;
      case 'repost':
        return <Repeat2 className="w-4 h-4 text-green-500" />;
      case 'comment':
        return <MessageCircle className="w-4 h-4 text-[#1d9bf0]" />;
      default:
        return <Bell className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-white/[0.06]">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold text-gray-200">Notifications</h1>
          <button
            onClick={markAllRead}
            className="p-2 rounded-full hover:bg-white/[0.06] transition-colors"
          >
            <CheckCheck className="w-5 h-5 text-[#1d9bf0]" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex px-4 gap-0">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-[15px] font-medium relative transition-colors ${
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
      </div>

      {/* Notifications List */}
      <div>
        {filteredNotifs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <Bell className="w-12 h-12 mb-3 opacity-50" />
            <p className="text-lg">Nothing to see here — yet</p>
            <p className="text-sm text-gray-600 mt-1">Notifications about your activity will show up here.</p>
          </div>
        ) : (
          filteredNotifs.map((notif) => (
            <div
              key={notif.id}
              className={`flex gap-3 px-4 py-3 border-b border-white/[0.06] hover:bg-white/[0.02] transition-colors cursor-pointer ${
                !notif.isRead ? 'bg-[#1d9bf0]/[0.03]' : ''
              }`}
            >
              <div className="relative">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0"
                  style={{ backgroundColor: getAvatarColorFromName(notif.actor.displayName) }}
                >
                  {getInitials(notif.actor.displayName)}
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-black flex items-center justify-center">
                  {getIcon(notif.type)}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[15px] text-gray-300">
                  <span className="font-bold text-gray-200 hover:underline">{notif.actor.displayName}</span>
                  {notif.actor.isVerified && <BadgeCheck className="w-[18px] h-[18px] text-[#1d9bf0] fill-[#1d9bf0] inline ml-1" />}
                  {' '}{notif.text}
                </p>
                {notif.postCaption && (
                  <p className="text-gray-500 text-[13px] mt-0.5 truncate">{notif.postCaption}</p>
                )}
                <span className="text-gray-500 text-[13px]">{notif.timestamp}</span>
              </div>
              {!notif.isRead && (
                <div className="w-2.5 h-2.5 rounded-full bg-[#1d9bf0] shrink-0 mt-2" />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
