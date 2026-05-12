import { create } from 'zustand';

export type ViewType =
  | 'feed'
  | 'explore'
  | 'notifications'
  | 'messages'
  | 'chat-room'
  | 'stories'
  | 'story-viewer'
  | 'anonymous'
  | 'profile'
  | 'user-profile'
  | 'settings'
  | 'bookmarks'
  | 'create-post'
  | 'storefront'
  | 'business-dashboard'
  | 'cart'
  | 'auth';

export interface AppUser {
  id: string;
  email: string;
  username: string;
  displayName: string;
  bio: string;
  profileImage: string | null;
  coverImage: string | null;
  role: string;
  badge: string;
  subscription: string;
  isVerified: boolean;
  createdAt: number;
}

interface AppState {
  currentUser: AppUser | null;
  currentView: ViewType;
  previousView: ViewType[];
  unreadNotifications: number;
  unreadMessages: number;
  sidebarOpen: boolean;
  selectedChatId: string | null;
  selectedUserId: string | null;
  viewingStoryId: string | null;
  isAuthenticated: boolean;
  anonymousState: 'idle' | 'searching' | 'connected';
  likeAnimations: Record<string, boolean>;
  authLoading: boolean;

  setCurrentView: (view: ViewType) => void;
  goBack: () => void;
  setUser: (user: AppUser | null) => void;
  setSidebarOpen: (open: boolean) => void;
  setSelectedChatId: (id: string | null) => void;
  setSelectedUserId: (id: string | null) => void;
  setViewingStoryId: (id: string | null) => void;
  setAuthenticated: (val: boolean) => void;
  setAnonymousState: (state: 'idle' | 'searching' | 'connected') => void;
  triggerLikeAnimation: (postId: string) => void;
  clearLikeAnimation: (postId: string) => void;
  setAuthLoading: (loading: boolean) => void;
  setUnreadNotifications: (count: number) => void;
  setUnreadMessages: (count: number) => void;
}

export const useB94Store = create<AppState>((set) => ({
  currentUser: null,
  currentView: 'feed',
  previousView: [],
  unreadNotifications: 0,
  unreadMessages: 0,
  sidebarOpen: false,
  selectedChatId: null,
  selectedUserId: null,
  viewingStoryId: null,
  isAuthenticated: false,
  anonymousState: 'idle',
  likeAnimations: {},
  authLoading: true,

  setCurrentView: (view) =>
    set((state) => ({
      currentView: view,
      previousView: [...state.previousView, state.currentView],
      sidebarOpen: false,
    })),

  goBack: () =>
    set((state) => {
      const prev = state.previousView;
      if (prev.length === 0) return { currentView: 'feed' };
      const lastView = prev[prev.length - 1];
      return {
        currentView: lastView,
        previousView: prev.slice(0, -1),
        sidebarOpen: false,
      };
    }),

  setUser: (user) => set({ currentUser: user, isAuthenticated: !!user, authLoading: false }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setSelectedChatId: (id) => set({ selectedChatId: id }),
  setSelectedUserId: (id) => set({ selectedUserId: id }),
  setViewingStoryId: (id) => set({ viewingStoryId: id }),
  setAuthenticated: (val) => set({ isAuthenticated: val, authLoading: false }),
  setAnonymousState: (state) => set({ anonymousState: state }),
  triggerLikeAnimation: (postId) =>
    set((state) => ({
      likeAnimations: { ...state.likeAnimations, [postId]: true },
    })),
  clearLikeAnimation: (postId) =>
    set((state) => {
      const next = { ...state.likeAnimations };
      delete next[postId];
      return { likeAnimations: next };
    }),
  setAuthLoading: (loading) => set({ authLoading: loading }),
  setUnreadNotifications: (count) => set({ unreadNotifications: count }),
  setUnreadMessages: (count) => set({ unreadMessages: count }),
}));
