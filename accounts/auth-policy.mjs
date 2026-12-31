export function passwordChecks(value) {
  return [value.length>=10, /[A-Z]/.test(value), /[a-z]/.test(value), /[^A-Za-z0-9\s]/.test(value)];
}
export const validPassword = value => passwordChecks(value).every(Boolean);
export function authMessage(error) {
  switch(error?.code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-login-credentials': return 'Unable to sign in. Check your details or reset your password.';
    case 'auth/email-already-in-use':
    case 'auth/account-exists-with-different-credential': return 'Unable to create or link this account. Try signing in with your original method or resetting your password.';
    case 'auth/weak-password':
    case 'auth/password-does-not-meet-requirements': return 'Use at least 10 characters, including uppercase, lowercase and special characters.';
    case 'auth/popup-blocked': return 'Your browser blocked Google sign-in. Allow pop-ups for Medfolio and try again.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request': return 'Google sign-in was cancelled.';
    case 'auth/network-request-failed': return 'Connection unavailable. Try again when you are online.';
    case 'auth/too-many-requests': return 'Too many attempts. Please wait before trying again.';
    case 'medfolio/unsynced': return 'Sign out cancelled. Your unsynced progress is still here.';
    case 'medfolio/deletion-pending': return 'Account deletion is pending. Open Account to finish deleting your account.';
    case 'medfolio/cloud-unavailable': return 'Connect to the cloud before deleting your account.';
    case 'auth/requires-recent-login': return 'For your security, sign out and sign in again before making this change.';
    case 'auth/invalid-email': return 'Enter a valid email address.';
    default: return 'This action could not be completed. Please try again.';
  }
}
