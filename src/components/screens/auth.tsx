'use client';

import { useEffect, useRef, useState } from 'react';
import { Zap, Globe, Lock, Eye } from 'lucide-react';
import { useB94Store } from '@/components/b94-store';
import { signInWithGoogle } from '@/lib/api';
import { renderGoogleSignInButton, signInWithGoogleWeb, getAuthResultFromRedirect } from '@/lib/google-web-auth';
import { restoreAuth, signInWithGoogleIdToken } from '@/lib/firebase';

export function AuthScreen() {
  const { setUser, setCurrentView, setAuthenticated, setAuthLoading } = useB94Store();
  const googleBtnRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Try to restore auth on mount
  useEffect(() => {
    async function tryRestore() {
      try {
        const restored = await restoreAuth();
        if (restored) {
          setAuthenticated(true);
          return;
        }
      } catch {}

      // Check if this is a redirect back from Firebase Auth Google OAuth
      const redirectToken = getAuthResultFromRedirect();
      if (redirectToken) {
        setLoading(true);
        try {
          const result = await signInWithGoogleIdToken(redirectToken);
          if (result?.user) {
            // Trigger the auth state listeners by importing signInWithGoogle from api.ts
            const { signInWithGoogle } = await import('@/lib/api');
            const user = await signInWithGoogle(redirectToken);
            if (user) {
              setUser({
                id: user.id, email: user.email, username: user.username,
                displayName: user.displayName, bio: user.bio,
                profileImage: user.profileImage, coverImage: user.coverImage,
                role: user.role, badge: user.badge, subscription: user.subscription,
                isVerified: user.isVerified, createdAt: user.createdAt,
              });
              setCurrentView('feed');
            }
          }
        } catch (err: any) {
          setError(err?.message || 'Google sign-in failed');
        } finally {
          setLoading(false);
        }
      }

      setAuthLoading(false);
    }
    tryRestore();
  }, [setUser, setCurrentView, setAuthenticated, setAuthLoading]);

  // Render the Google button after mount (needs DOM)
  useEffect(() => {
    if (googleBtnRef.current) {
      renderGoogleSignInButton(googleBtnRef.current, async (idToken: string) => {
        setError(null);
        setLoading(true);
        try {
          const user = await signInWithGoogle(idToken);
          if (user) {
            setUser({
              id: user.id,
              email: user.email,
              username: user.username,
              displayName: user.displayName,
              bio: user.bio,
              profileImage: user.profileImage,
              coverImage: user.coverImage,
              role: user.role,
              badge: user.badge,
              subscription: user.subscription,
              isVerified: user.isVerified,
              createdAt: user.createdAt,
            });
            setCurrentView('feed');
          }
        } catch (err: any) {
          setError(err?.message || 'Sign-in failed');
        } finally {
          setLoading(false);
        }
      }).catch((err) => {
        console.warn('[Auth] Google button render failed, will use fallback:', err);
      });
    }
  }, [setUser, setCurrentView]);

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      const idToken = await signInWithGoogleWeb();
      const user = await signInWithGoogle(idToken);
      if (user) {
        setUser({
          id: user.id,
          email: user.email,
          username: user.username,
          displayName: user.displayName,
          bio: user.bio,
          profileImage: user.profileImage,
          coverImage: user.coverImage,
          role: user.role,
          badge: user.badge,
          subscription: user.subscription,
          isVerified: user.isVerified,
          createdAt: user.createdAt,
        });
        setCurrentView('feed');
      }
    } catch (err: any) {
      if (err?.message?.includes('Redirecting')) return; // Expected for redirect flow
      setError(err?.message || 'Sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = () => {
    // Guest mode: set a temporary user without Firebase
    const guestUser = {
      id: 'guest',
      email: '',
      username: 'guest',
      displayName: 'Guest User',
      bio: 'Browsing as guest',
      profileImage: null,
      coverImage: null,
      role: 'personal',
      badge: '',
      subscription: 'free',
      isVerified: false,
      createdAt: Date.now(),
    };
    setUser(guestUser);
    setCurrentView('feed');
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-12">
          <div className="w-16 h-16 rounded-2xl bg-[#1d9bf0] flex items-center justify-center mb-4">
            <span className="text-white font-black text-2xl">B94</span>
          </div>
          <h1 className="text-3xl font-black text-white">Black94</h1>
          <p className="text-gray-500 text-[15px] mt-2">Social media meets AI business</p>
        </div>

        {/* Sign In Card */}
        <div className="bg-zinc-900 rounded-2xl p-6 border border-white/[0.06]">
          <h2 className="text-xl font-bold text-gray-200 text-center mb-6">Sign in to Black94</h2>

          {/* Google Sign-In Button */}
          <div ref={googleBtnRef} className="w-full mb-3" />

          {/* Fallback Google button if GIS fails to load */}
          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white hover:bg-gray-100 transition-colors font-semibold text-[15px] text-gray-800 mb-3 disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            {loading ? 'Signing in...' : 'Sign in with Google'}
          </button>

          {error && (
            <div className="text-red-400 text-[13px] text-center mb-3">{error}</div>
          )}

          <button
            onClick={handleGuest}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-[#1d9bf0] hover:bg-blue-500 transition-colors font-semibold text-[15px] text-white"
          >
            <Zap className="w-5 h-5" />
            Continue as Guest
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-gray-600 text-[13px]">
            By signing up, you agree to our{' '}
            <button className="text-[#1d9bf0] hover:underline">Terms of Service</button>
            {' '}and{' '}
            <button className="text-[#1d9bf0] hover:underline">Privacy Policy</button>
          </p>
        </div>

        {/* Features */}
        <div className="mt-8 flex items-center justify-center gap-6 text-gray-500 text-[12px]">
          <div className="flex items-center gap-1">
            <Lock className="w-3.5 h-3.5" />
            <span>Encrypted</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            <span>Private</span>
          </div>
          <div className="flex items-center gap-1">
            <Globe className="w-3.5 h-3.5" />
            <span>Global</span>
          </div>
        </div>
      </div>
    </div>
  );
}
