/**
 * Google Web OAuth — uses Firebase Authentication's built-in Google sign-in.
 *
 * Instead of using Google Identity Services (GIS) directly (which requires
 * the OAuth client to have the current domain as an authorized JavaScript origin),
 * this uses Firebase Auth's OAuth redirect flow which routes through the
 * Firebase auth domain (black94.firebaseapp.com) — already authorized.
 *
 * Flow:
 * 1. Redirect user to Google's OAuth consent screen via Firebase Auth endpoint
 * 2. Google authenticates the user and redirects back to Firebase
 * 3. Firebase exchanges the Google token and redirects back to our app
 *    with an ID token in the URL fragment
 * 4. We extract the ID token and pass it to signInWithGoogleIdToken()
 */

const API_KEY = 'AIzaSyDOGRbI4V82VJ0KZND3v1ggfO5s3933-3w';
const PROJECT_ID = 'black94';
const AUTH_DOMAIN = `${PROJECT_ID}.firebaseapp.com`;

/**
 * Initiate Google sign-in via Firebase Auth redirect flow.
 * This redirects the browser to Google's consent screen, then back to Firebase,
 * then back to our app with the auth token.
 *
 * Returns the Google ID token if the sign-in completes.
 */
export async function signInWithGoogleWeb(): Promise<string> {
  // Build the Firebase Auth Google OAuth redirect URL
  // This uses Firebase's built-in OAuth handler which is already authorized
  const redirectUri = `${window.location.origin}`;

  const params = new URLSearchParams({
    apiKey: API_KEY,
    authType: 'signIn',
    providerId: 'google.com',
    redirectUrl: redirectUri,
    mode: 'signIn',
    oauthRedirectDomain: AUTH_DOMAIN,
    // Custom parameters for Google OAuth
    'customParameters[prompt]': 'select_account',
    'customParameters[access_type]': 'offline',
  });

  const oauthUrl = `https://${AUTH_DOMAIN}/__/auth/handler?${params.toString()}`;

  console.log('[GoogleWebAuth] Redirecting to Firebase Auth Google OAuth...');
  window.location.href = oauthUrl;

  // This will never resolve because we're redirecting
  throw new Error('Redirecting to Google sign-in...');
}

/**
 * Check if the current URL contains a Firebase Auth redirect result.
 * After Firebase Auth completes the OAuth flow, it redirects back with
 * tokens in the URL.
 *
 * Returns the ID token if present, null otherwise.
 */
export function getAuthResultFromRedirect(): string | null {
  const hash = window.location.hash;
  if (!hash) return null;

  const params = new URLSearchParams(hash.replace('#', ''));
  const idToken = params.get('idToken');
  const refreshToken = params.get('refreshToken');

  if (idToken) {
    console.log('[GoogleWebAuth] Found ID token in URL redirect');
    // Clean up the URL hash
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    return idToken;
  }

  return null;
}

/**
 * Render the Google Sign-In button as a styled HTML button.
 * When clicked, it initiates the Firebase Auth redirect flow.
 *
 * This replaces the GIS renderButton approach which requires authorized origins.
 */
export async function renderGoogleSignInButton(
  container: HTMLElement,
  callback: (idToken: string) => void,
): Promise<void> {
  // Create a styled Google sign-in button
  container.innerHTML = '';

  const button = document.createElement('button');
  button.className = 'w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white hover:bg-gray-100 transition-colors font-semibold text-[15px] text-gray-800';
  button.innerHTML = `
    <svg class="w-5 h-5" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
    <span>Sign in with Google</span>
  `;

  button.addEventListener('click', async () => {
    // Check for existing auth result from a previous redirect
    const existingToken = getAuthResultFromRedirect();
    if (existingToken) {
      callback(existingToken);
      return;
    }

    // Initiate the OAuth redirect flow
    try {
      await signInWithGoogleWeb();
    } catch (e: any) {
      // Expected: "Redirecting to Google sign-in..."
      if (!e.message?.includes('Redirecting')) {
        console.error('[GoogleWebAuth] Sign-in error:', e);
      }
    }
  });

  container.appendChild(button);
  console.log('[GoogleWebAuth] Google button rendered (Firebase Auth redirect mode)');
}
