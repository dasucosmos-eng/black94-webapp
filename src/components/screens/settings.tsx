'use client';

import { useState } from 'react';
import {
  User,
  Shield,
  Bell,
  Globe,
  Lock,
  LogOut,
  ChevronRight,
  Store,
  FileText,
  BarChart3,
  Megaphone,
  CreditCard,
  BadgeCheck,
  Mail,
} from 'lucide-react';
import { useB94Store } from '@/components/b94-store';
import { signOutUser } from '@/lib/api';
import { getInitials, getAvatarColor } from '@/lib/mock-data';

function SettingRow({ icon: Icon, label, sublabel, onClick, danger }: {
  icon: React.ElementType;
  label: string;
  sublabel?: string;
  onClick?: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-white/[0.03] transition-colors text-left ${
        danger ? 'group' : ''
      }`}
    >
      <div className={`p-2 rounded-full ${danger ? 'bg-red-500/10' : 'bg-zinc-900'}`}>
        <Icon className={`w-5 h-5 ${danger ? 'text-red-400 group-hover:text-red-300' : 'text-gray-400'}`} />
      </div>
      <div className="flex-1 min-w-0">
        <span className={`text-[15px] font-medium block ${danger ? 'text-red-400 group-hover:text-red-300' : 'text-gray-200'}`}>
          {label}
        </span>
        {sublabel && <span className="text-[13px] text-gray-500 block">{sublabel}</span>}
      </div>
      <ChevronRight className="w-5 h-5 text-gray-600 shrink-0" />
    </button>
  );
}

function ToggleSetting({ icon: Icon, label, sublabel, enabled, onToggle }: {
  icon: React.ElementType;
  label: string;
  sublabel?: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <div className="p-2 rounded-full bg-zinc-900">
        <Icon className="w-5 h-5 text-gray-400" />
      </div>
      <div className="flex-1 min-w-0">
        <span className="text-[15px] font-medium text-gray-200 block">{label}</span>
        {sublabel && <span className="text-[13px] text-gray-500 block">{sublabel}</span>}
      </div>
      <button
        onClick={onToggle}
        className={`w-12 h-7 rounded-full transition-colors relative shrink-0 ${
          enabled ? 'bg-[#1d9bf0]' : 'bg-zinc-700'
        }`}
      >
        <div
          className={`w-5 h-5 rounded-full bg-white absolute top-1 transition-transform ${
            enabled ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

export function SettingsScreen() {
  const { goBack, setCurrentView, setAuthenticated, setUser, currentUser } = useB94Store();
  const [settings, setSettings] = useState({
    nameVisibility: true,
    dmPermissions: false,
    searchVisibility: true,
    pushNotifications: true,
    emailNotifications: false,
  });

  const user = currentUser;
  const displayName = user?.displayName || 'User';
  const username = user?.username || 'user';
  const isVerified = user?.isVerified || false;
  const badge = user?.badge || '';
  const email = user?.email || '';

  const updateSetting = (key: string) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
  };

  const logout = async () => {
    try {
      await signOutUser();
    } catch {}
    setUser(null);
    setAuthenticated(false);
  };

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-white/[0.06] px-4 py-3 flex items-center gap-3">
        <button onClick={goBack} className="p-1.5 rounded-full hover:bg-white/[0.06] transition-colors">
          <svg className="w-5 h-5 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-200">Settings</h1>
      </div>

      {/* Profile Card */}
      <div className="mx-4 mt-4 p-4 rounded-2xl bg-zinc-900 border border-white/[0.06]">
        <div className="flex items-center gap-3">
          {user?.profileImage ? (
            <img
              src={user.profileImage}
              alt={displayName}
              className="w-14 h-14 rounded-full object-cover shrink-0"
            />
          ) : (
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
              style={{ backgroundColor: getAvatarColor(displayName) }}
            >
              {getInitials(displayName)}
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="font-bold text-gray-200">{displayName}</span>
              {isVerified && <BadgeCheck className="w-5 h-5 text-[#1d9bf0] fill-[#1d9bf0]" />}
            </div>
            <p className="text-gray-500 text-[14px]">@{username}</p>
            <p className="text-gray-400 text-[13px] mt-0.5">{badge}</p>
          </div>
        </div>
      </div>

      {/* Account Section */}
      <div className="mt-6">
        <h3 className="px-4 text-[13px] font-bold text-gray-500 uppercase tracking-wider mb-1">Account</h3>
        <div className="bg-zinc-900/50 rounded-2xl mx-2 border border-white/[0.06] overflow-hidden">
          <SettingRow icon={User} label="Edit Profile" sublabel="Name, bio, avatar, badge" onClick={() => {}} />
          <SettingRow icon={Mail} label="Email & Password" sublabel={email || 'Not set'} onClick={() => {}} />
          <SettingRow icon={CreditCard} label="Subscription" sublabel={`${user?.subscription || 'Free'} Plan`} onClick={() => {}} />
        </div>
      </div>

      {/* Privacy Section */}
      <div className="mt-6">
        <h3 className="px-4 text-[13px] font-bold text-gray-500 uppercase tracking-wider mb-1">Privacy & Security</h3>
        <div className="bg-zinc-900/50 rounded-2xl mx-2 border border-white/[0.06] overflow-hidden">
          <ToggleSetting
            icon={Globe}
            label="Name Visibility"
            sublabel="Show your display name publicly"
            enabled={settings.nameVisibility}
            onToggle={() => updateSetting('nameVisibility')}
          />
          <ToggleSetting
            icon={Lock}
            label="DM Permissions"
            sublabel="Only allow DMs from people you follow"
            enabled={settings.dmPermissions}
            onToggle={() => updateSetting('dmPermissions')}
          />
          <ToggleSetting
            icon={Shield}
            label="Search Visibility"
            sublabel="Allow others to find you by name or email"
            enabled={settings.searchVisibility}
            onToggle={() => updateSetting('searchVisibility')}
          />
        </div>
      </div>

      {/* Notifications Section */}
      <div className="mt-6">
        <h3 className="px-4 text-[13px] font-bold text-gray-500 uppercase tracking-wider mb-1">Notifications</h3>
        <div className="bg-zinc-900/50 rounded-2xl mx-2 border border-white/[0.06] overflow-hidden">
          <ToggleSetting
            icon={Bell}
            label="Push Notifications"
            sublabel="Get notified about activity"
            enabled={settings.pushNotifications}
            onToggle={() => updateSetting('pushNotifications')}
          />
          <ToggleSetting
            icon={Mail}
            label="Email Notifications"
            sublabel="Receive email updates"
            enabled={settings.emailNotifications}
            onToggle={() => updateSetting('emailNotifications')}
          />
        </div>
      </div>

      {/* Business Section */}
      <div className="mt-6">
        <h3 className="px-4 text-[13px] font-bold text-gray-500 uppercase tracking-wider mb-1">Business</h3>
        <div className="bg-zinc-900/50 rounded-2xl mx-2 border border-white/[0.06] overflow-hidden">
          <SettingRow icon={Store} label="My Store" sublabel="Manage products and orders" onClick={() => setCurrentView('storefront')} />
          <SettingRow icon={FileText} label="Write Article" sublabel="Create and publish articles" onClick={() => {}} />
          <SettingRow icon={BarChart3} label="Business Dashboard" sublabel="Revenue, analytics, CRM" onClick={() => setCurrentView('business-dashboard')} />
          <SettingRow icon={Megaphone} label="Ads Manager" sublabel="Create and manage ad campaigns" onClick={() => {}} />
        </div>
      </div>

      {/* Logout */}
      <div className="mt-6 mb-8">
        <div className="bg-zinc-900/50 rounded-2xl mx-2 border border-white/[0.06] overflow-hidden">
          <SettingRow icon={LogOut} label="Log Out" danger onClick={logout} />
        </div>
      </div>
    </div>
  );
}
