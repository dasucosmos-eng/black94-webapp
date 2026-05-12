'use client';

import {
  Home,
  Search,
  Bell,
  Mail,
  BookOpen,
  Eye,
  Bookmark,
  ShoppingBag,
  Settings,
  User,
  BadgeCheck,
  BarChart3,
  X,
  Plus,
} from 'lucide-react';
import { useB94Store, type ViewType } from '@/components/b94-store';
import { getInitials, getAvatarColor } from '@/lib/mock-data';

interface NavItem {
  id: ViewType;
  label: string;
  icon: React.ElementType;
  badge?: number;
}

export function Sidebar() {
  const { currentView, setCurrentView, sidebarOpen, setSidebarOpen, unreadNotifications, unreadMessages, currentUser } = useB94Store();

  const user = currentUser;
  const displayName = user?.displayName || 'User';
  const username = user?.username || 'user';
  const isVerified = user?.isVerified || false;

  const navItems: NavItem[] = [
    { id: 'feed', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore', icon: Search },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifications },
    { id: 'messages', label: 'Messages', icon: Mail, badge: unreadMessages },
    { id: 'stories', label: 'Stories', icon: BookOpen },
    { id: 'anonymous', label: 'Anonymous', icon: Eye },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
    { id: 'storefront', label: 'Store', icon: ShoppingBag },
    { id: 'business-dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-[275px] bg-black border-r border-white/[0.06] flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Close button (mobile) */}
        <div className="flex items-center justify-end p-2 lg:hidden">
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-full hover:bg-white/[0.06] transition-colors"
          >
            <X className="w-5 h-5 text-gray-300" />
          </button>
        </div>

        {/* Logo */}
        <div className="px-6 py-4 flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-[#1d9bf0] flex items-center justify-center">
            <span className="text-white font-black text-sm">B94</span>
          </div>
          <span className="text-xl font-black text-white">Black94</span>
        </div>

        {/* Post Button */}
        <div className="px-4 mb-2">
          <button
            onClick={() => setCurrentView('create-post')}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#1d9bf0] text-white font-bold text-[15px] hover:bg-blue-500 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Post
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-2 py-2 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-[15px] font-medium transition-all relative ${
                  isActive
                    ? 'text-gray-200 font-bold'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/[0.04]'
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-[#1d9bf0]" />
                )}
                <Icon className={`w-[26px] h-[26px] ${isActive ? 'text-[#1d9bf0]' : ''}`} />
                <span className="truncate">{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="ml-auto bg-[#1d9bf0] text-white text-[12px] font-bold min-w-[20px] h-5 rounded-full flex items-center justify-center px-1.5">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Info */}
        <div className="p-3 m-3 rounded-2xl hover:bg-white/[0.04] transition-colors cursor-pointer"
          onClick={() => setCurrentView('profile')}
        >
          <div className="flex items-center gap-3">
            {user?.profileImage ? (
              <img
                src={user.profileImage}
                alt={displayName}
                className="w-10 h-10 rounded-full object-cover shrink-0"
              />
            ) : (
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0"
                style={{ backgroundColor: getAvatarColor(displayName) }}
              >
                {getInitials(displayName)}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <span className="font-bold text-[14px] text-gray-200 truncate">{displayName}</span>
                {isVerified && <BadgeCheck className="w-[16px] h-[16px] text-[#1d9bf0] fill-[#1d9bf0] shrink-0" />}
              </div>
              <p className="text-gray-500 text-[13px] truncate">@{username}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
