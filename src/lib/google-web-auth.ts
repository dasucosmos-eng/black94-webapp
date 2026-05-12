/**
 * Google Web OAuth — uses Google Identity Services (GIS) for web.
 *
 * Loads the GIS library dynamically and uses the One Tap / popup flow
 * to obtain a Google ID token, which is then passed to Firebase's
 * signInWithIdp REST endpoint.
 */

const WEB_CLIENT_ID = '210565807767-jtedotfd6hqn8cn31meuk2cfp2dkm88o.apps.googleusercontent.com';

// Track if GIS is loaded
let gisLoaded = false;
let gisLoading = false;

/**
 * Load the Google Identity Services library dynamically.
 */
function loadGIS(): Promise<void> {
  if (gisLoaded) return Promise.resolve();
  if (gisLoading) {
    return new Promise((resolve, reject) => {
      const check = () => {
        if (gisLoaded) resolve();
        else setTimeout(check, 100);
      };
      setTimeout(() => { check(); }, 0);
      setTimeout(() => reject(new Error('GIS load timeout')), 30000);
    });
  }

  gisLoading = true;

  return new Promise((resolve, reject) => {
    // Remove any existing script
    const existing = document.getElementById('gis-script');
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = 'gis-script';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      gisLoaded = true;
      gisLoading = false;
      console.log('[GoogleWebAuth] GIS loaded');
      resolve();
    };
    script.onerror = () => {
      gisLoading = false;
      reject(new Error('Failed to load Google Identity Services'));
    };
    document.head.appendChild(script);
  });
}

interface CredentialResponse {
  credential?: string;
  select_by?: string;
}

interface PromptMomentNotification {
  isNotDisplayed(): boolean;
  isSkippedMoment(): boolean;
  getNotDisplayedReason(): string;
}

/**
 * Initialize the Google accounts library with callback.
 * Returns the credential callback resolver.
 */
function initializeGIS(): Promise<CredentialResponse> {
  return new Promise((resolve, reject) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const g = w.google?.accounts?.id;
    if (!g) {
      reject(new Error('Google Identity Services not loaded'));
      return;
    }

    w.googleCallbackResolve = (response: CredentialResponse) => {
      resolve(response);
    };

    g.initialize({
      client_id: WEB_CLIENT_ID,
      callback: (response: CredentialResponse) => {
        w.googleCallbackResolve(response);
      },
      auto_select: false,
      cancel_on_tap_outside: true,
    });

    // Use the popup/one-tap prompt
    g.prompt((notification: PromptMomentNotification) => {
      if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
        reject(new Error('Sign-in prompt was not displayed'));
      }
    });
  });
}

/**
 * Sign in with Google using Google Identity Services on the web.
 *
 * Uses One Tap (popup) flow. Returns a Google ID token for Firebase signInWithIdp.
 *
 * Falls back to the OAuth2 redirect flow if One Tap is not available.
 */
export async function signInWithGoogleWeb(): Promise<string> {
  try {
    await loadGIS();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;

    // Try One Tap first
    try {
      console.log('[GoogleWebAuth] Starting GIS One Tap flow...');
      const response = await initializeGIS();
      if (response.credential) {
        console.log('[GoogleWebAuth] Got ID token from One Tap');
        return response.credential;
      }
      throw new Error('No credential in response');
    } catch (oneTapErr) {
      console.warn('[GoogleWebAuth] One Tap failed, trying redirect flow:', oneTapErr);
    }

    // Fallback: use OAuth2 implicit flow via redirect
    const redirectUri = `${window.location.origin}/__/auth/handler`;
    const params = new URLSearchParams({
      client_id: WEB_CLIENT_ID,
      redirect_uri: redirectUri,
      response_type: 'id_token',
      scope: 'openid profile email',
      prompt: 'select_account',
    });

    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
    throw new Error('Redirecting to Google sign-in...');
  } catch (e: any) {
    console.error('[GoogleWebAuth] Sign-in error:', e?.message);
    throw e;
  }
}

/**
 * Render the Google Sign-In button into a container element.
 * This uses the GIS renderButton API which shows a styled Google button.
 */
export async function renderGoogleSignInButton(
  container: HTMLElement,
  callback: (idToken: string) => void,
): Promise<void> {
  await loadGIS();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const g = (window as any).google?.accounts?.id;
  if (!g) throw new Error('Google Identity Services not loaded');

  g.initialize({
    client_id: WEB_CLIENT_ID,
    callback: (response: CredentialResponse) => {
      if (response.credential) {
        callback(response.credential);
      }
    },
    auto_select: false,
  });

  g.renderButton(container, {
    theme: 'filled_black',
    size: 'large',
    width: '100%',
    text: 'signin_with',
    shape: 'pill',
    logo_alignment: 'left',
  });

  console.log('[GoogleWebAuth] Google button rendered');
}
