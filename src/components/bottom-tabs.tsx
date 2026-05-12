'use client';

import { Home, Search, Mail, Bell, BookOpen, Eye } from 'lucide-react';
import { useB94Store, type ViewType } from '@/components/b94-store';

interface TabItem {
  id: ViewType;
  label: string;
  icon: React.ElementType;
  badgeKey?: 'unreadNotifications' | 'unreadMessages';
}

const tabs: TabItem[] = [
  { id: 'feed', label: 'Home', icon: Home },
  { id: 'explore', label: 'Search', icon: Search },
  { id: 'messages', label: 'Messages', icon: Mail, badgeKey: 'unreadMessages' },
  { id: 'notifications', label: 'Alerts', icon: Bell, badgeKey: 'unreadNotifications' },
  { id: 'stories', label: 'Stories', icon: BookOpen },
  { id: 'anonymous', label: 'Anonymous', icon: Eye },
];

export function BottomTabs() {
  const { currentView, setCurrentView, unreadNotifications, unreadMessages } = useB94Store();

  const getBadge = (tab: TabItem): number => {
    if (tab.badgeKey === 'unreadNotifications') return unreadNotifications;
    if (tab.badgeKey === 'unreadMessages') return unreadMessages;
    return 0;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-black/90 backdrop-blur-md border-t border-white/[0.06]">
      <div className="flex items-center justify-around px-2 py-1">
        {tabs.map((tab) => {
          const isActive = currentView === tab.id;
          const badge = getBadge(tab);
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentView(tab.id)}
              className="flex flex-col items-center gap-0.5 py-1.5 px-3 relative min-w-[56px]"
            >
              <div className="relative">
                <Icon
                  className={`w-[24px] h-[24px] transition-colors ${
                    isActive ? 'text-[#1d9bf0]' : 'text-gray-500'
                  }`}
                  fill={isActive ? '#1d9bf0' : 'none'}
                />
                {badge > 0 && !isActive && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#1d9bf0] text-white text-[10px] font-bold min-w-[16px] h-4 rounded-full flex items-center justify-center px-1">
                    {badge}
                  </span>
                )}
              </div>
              <span className={`text-[11px] transition-colors ${
                isActive ? 'text-[#1d9bf0] font-semibold' : 'text-gray-500'
              }`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
