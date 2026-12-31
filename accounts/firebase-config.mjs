// Firebase web configuration: public application identifiers only. Never put
// service account keys, passwords, or Admin SDK credentials here.
export const firebaseConfig = Object.freeze({
  apiKey: "AIzaSyC1W_t8WkrH60T08VdWOK0TjDy974IRNUo",
  authDomain: "medfolio-67c97.firebaseapp.com",
  projectId: "medfolio-67c97",
  storageBucket: "medfolio-67c97.firebasestorage.app",
  messagingSenderId: "354539715335",
  appId: "1:354539715335:web:1b40dd7199787bb9eea3a2",
  measurementId: "G-5HM0ZK2DTV"
});
// Public, score-based reCAPTCHA Enterprise key registered for Medfolio's production hostname.
export const RECAPTCHA_SITE_KEY = '6LfmmVUuAAAAAOT2yZ8snX_ggafEaew142XI6d6K';
export const APP_CHECK_HOST = 'asadullahboyz2.github.io';
export const SDK_ROOT = "https://www.gstatic.com/firebasejs/13.5.1/";
// Never add localhost to the production key or expose an App Check debug token.
export async function configureAppCheck(app, {
  hostname = globalThis.location?.hostname,
  protocol = globalThis.location?.protocol,
  load = () => import(SDK_ROOT + 'firebase-app-check.js')
} = {}) {
  if(hostname !== APP_CHECK_HOST || protocol !== 'https:') return null;
  const checkSdk = await load();
  return checkSdk.initializeAppCheck(app, {
    provider: new checkSdk.ReCaptchaEnterpriseProvider(RECAPTCHA_SITE_KEY),
    isTokenAutoRefreshEnabled: true
  });
}
export async function connectFirebase() {
  const [appSdk, authSdk] = await Promise.all([
    import(SDK_ROOT + "firebase-app.js"), import(SDK_ROOT + "firebase-auth.js")
  ]);
  const app = appSdk.getApps().length ? appSdk.getApp() : appSdk.initializeApp(firebaseConfig);
  await configureAppCheck(app);
  const auth = authSdk.getAuth(app);
  await auth.authStateReady();
  return {app, auth, authSdk};
}
