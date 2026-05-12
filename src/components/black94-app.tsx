'use client';

import { useEffect } from 'react';
import { onAuthStateChanged, auth } from '@/lib/firebase';
import { restoreAuth } from '@/lib/firebase';
import { useB94Store } from '@/components/b94-store';
import { fetchUserProfile } from '@/lib/api';
import { Sidebar } from '@/components/sidebar';
import { BottomTabs } from '@/components/bottom-tabs';
import { FeedScreen } from '@/components/screens/feed';
import { ExploreScreen } from '@/components/screens/explore';
import { NotificationsScreen } from '@/components/screens/notifications';
import { MessagesScreen } from '@/components/screens/messages';
import { ChatRoomScreen } from '@/components/screens/chat-room';
import { StoriesScreen, StoryViewerScreen } from '@/components/screens/stories';
import { AnonymousChatScreen } from '@/components/screens/anonymous-chat';
import { ProfileScreen, UserProfileScreen } from '@/components/screens/profile';
import { SettingsScreen } from '@/components/screens/settings';
import { AuthScreen } from '@/components/screens/auth';
import { BookmarksScreen } from '@/components/screens/bookmarks';
import { CreatePostScreen } from '@/components/screens/create-post';
import { StorefrontScreen } from '@/components/screens/storefront';
import { BusinessDashboardScreen } from '@/components/screens/business-dashboard';
import { Menu, Loader2 } from 'lucide-react';

function MainContent() {
  const { currentView, setSidebarOpen } = useB94Store();

  // Full-screen views (no sidebar/bottom tabs)
  const fullScreenViews = ['auth', 'create-post', 'chat-room', 'anonymous', 'story-viewer'];
  if (fullScreenViews.includes(currentView)) {
    switch (currentView) {
      case 'auth':
        return <AuthScreen />;
      case 'create-post':
        return <CreatePostScreen />;
      case 'chat-room':
        return <ChatRoomScreen />;
      case 'anonymous':
        return <AnonymousChatScreen />;
      case 'story-viewer':
        return <StoryViewerScreen />;
      default:
        return null;
    }
  }

  // Sub-views (back button in header, no sidebar on mobile)
  const subViews = ['user-profile', 'settings', 'business-dashboard', 'storefront', 'bookmarks'];

  const renderScreen = () => {
    switch (currentView) {
      case 'feed':
        return <FeedScreen />;
      case 'explore':
        return <ExploreScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      case 'messages':
        return <MessagesScreen />;
      case 'stories':
        return <StoriesScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'user-profile':
        return <UserProfileScreen />;
      case 'settings':
        return <SettingsScreen />;
      case 'bookmarks':
        return <BookmarksScreen />;
      case 'storefront':
        return <StorefrontScreen />;
      case 'business-dashboard':
        return <BusinessDashboardScreen />;
      default:
        return <FeedScreen />;
    }
  };

  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 min-w-0 overflow-y-auto">
        {/* Mobile header with hamburger */}
        <div className="sticky top-0 z-20 lg:hidden bg-black/80 backdrop-blur-md border-b border-white/[0.06]">
          <div className="flex items-center justify-between px-4 py-2">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-full hover:bg-white/[0.06] transition-colors -ml-2"
            >
              <Menu className="w-5 h-5 text-gray-300" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#1d9bf0] flex items-center justify-center">
                <span className="text-white font-black text-[11px]">B94</span>
              </div>
              <span className="text-base font-black text-white">Black94</span>
            </div>
            <div className="w-9" />
          </div>
        </div>

        {/* Screen content */}
        <div className={subViews.includes(currentView) ? '' : 'lg:max-w-[600px] mx-auto'}>
          {renderScreen()}
        </div>

        {/* Bottom padding for mobile tab bar */}
        <div className="h-16 lg:hidden" />
      </main>
      <BottomTabs />
    </div>
  );
}

export function Black94App() {
  const { isAuthenticated, authLoading, setUser, setAuthenticated } = useB94Store();

  // Restore auth on mount
  useEffect(() => {
    async function restore() {
      try {
        const restored = await restoreAuth();
        if (restored) {
          const fbUser = auth().currentUser;
          if (fbUser) {
            // Fetch user profile from Firestore
            try {
              const profile = await fetchUserProfile(fbUser.uid);
              if (profile) {
                setUser({
                  id: profile.id,
                  email: profile.email,
                  username: profile.username,
                  displayName: profile.displayName,
                  bio: profile.bio,
                  profileImage: profile.profileImage,
                  coverImage: profile.coverImage,
                  role: profile.role,
                  badge: profile.badge,
                  subscription: profile.subscription,
                  isVerified: profile.isVerified,
                  createdAt: profile.createdAt,
                });
                return;
              }
            } catch (e) {
              console.warn('[App] Failed to fetch user profile:', e);
            }

            // Fallback: use data from stored auth
            setUser({
              id: fbUser.uid,
              email: fbUser.email || '',
              username: fbUser.displayName?.replace(/\s/g, '').toLowerCase() || fbUser.uid,
              displayName: fbUser.displayName || 'User',
              bio: '',
              profileImage: fbUser.photoURL,
              coverImage: null,
              role: 'personal',
              badge: '',
              subscription: 'free',
              isVerified: false,
              createdAt: Date.now(),
            });
            return;
          }
        }
        setAuthenticated(false);
      } catch {
        setAuthenticated(false);
      }
    }
    restore();

    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth(), (user) => {
      if (user) {
        // Auth state updated — but don't refetch profile here,
        // restore() already handles it
      } else {
        // Only clear if we're not already in the process of restoring
        setAuthenticated(false);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [setUser, setAuthenticated]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-[#1d9bf0] animate-spin" />
          <span className="text-gray-500 text-sm">Loading...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthScreen />;
  }

  return <MainContent />;
}
