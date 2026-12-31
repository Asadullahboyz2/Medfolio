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
// Set the public reCAPTCHA Enterprise site key after the owner registers App Check.
export const RECAPTCHA_SITE_KEY = '';
export const SDK_ROOT = "https://www.gstatic.com/firebasejs/13.5.1/";
export async function connectFirebase() {
  const [appSdk, authSdk] = await Promise.all([
    import(SDK_ROOT + "firebase-app.js"), import(SDK_ROOT + "firebase-auth.js")
  ]);
  const app = appSdk.getApps().length ? appSdk.getApp() : appSdk.initializeApp(firebaseConfig);
  if(RECAPTCHA_SITE_KEY){
    const checkSdk=await import(SDK_ROOT+'firebase-app-check.js');
    checkSdk.initializeAppCheck(app,{provider:new checkSdk.ReCaptchaEnterpriseProvider(RECAPTCHA_SITE_KEY),isTokenAutoRefreshEnabled:true});
  }
  const auth = authSdk.getAuth(app);
  await auth.authStateReady();
  return {app, auth, authSdk};
}
