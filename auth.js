import * as AuthSession from 'expo-auth-session';
import Constants from 'expo-constants';
import * as WebBrowser from 'expo-web-browser';
WebBrowser.maybeCompleteAuthSession();

const CLIENT_ID_WEB = "<GOOGLE_WEB_CLIENT_ID>";
const CLIENT_ID_IOS = "<IOS_CLIENT_ID>";
const CLIENT_ID_ANDROID = "<ANDROID_CLIENT_ID>";

export async function signInWithGoogleAsync() {
  const redirectUri = AuthSession.makeRedirectUri({
    useProxy: true, // works with Expo. For prod configure your own redirect URI
  });

  const result = await AuthSession.startAsync({
    authUrl:
      `https://accounts.google.com/o/oauth2/v2/auth` +
      `?client_id=${CLIENT_ID_WEB}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&response_type=token` +
      `&scope=profile%20email`,
  });

  if (result.type === 'success') {
    // result.params.access_token
    // fetch profile:
    const res = await fetch('https://www.googleapis.com/userinfo/v2/me', {
      headers: { Authorization: `Bearer ${result.params.access_token}` },
    });
    const profile = await res.json();
    return { ok: true, profile };
  }
  return { ok: false, error: result };
}
