import {passwordChecks,validPassword,authMessage} from './auth-policy.mjs';
import {analyticsEnabled,setAnalyticsPreference,ANALYTICS_KEY} from './analytics.mjs';
const q = (root,sel) => root.querySelector(sel);
const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node};
const button=(text,action,cls='outline')=>{let b=el('button',text,cls);b.type='button';b.addEventListener('click',action);return b};
const field=(label,type,autocomplete,required=true)=>{
  const wrap=el('label',label,'mf-field');const input=el('input');
  input.type=type;input.autocomplete=autocomplete;input.required=required;
  if(type==='email')input.maxLength=254;
  if(type==='password')input.maxLength=4096;
  wrap.append(input);return {wrap,input};
};
export function mountAccount({connection,initialUser,onBeforeSignOut=async()=>{},onDelete=async()=>{},getSyncStatus=()=>null,onMigration=null,onRetry=null,hasConflict=()=>false,onConflict=null,isDeletionPending=()=>false}) {
  const quick=q(document,'.quick');if(!quick)return null;
  const btn=el('button',null,'mf-account-button');btn.type='button';
  const symbol=document.createElementNS('http://www.w3.org/2000/svg','svg');
  symbol.setAttribute('viewBox','0 0 24 24');symbol.setAttribute('aria-hidden','true');
  const path=document.createElementNS(symbol.namespaceURI,'path');path.setAttribute('d','M20 21v-2a7 7 0 0 0-7-7h-2a7 7 0 0 0-7 7v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0');path.setAttribute('fill','none');path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','1.7');path.setAttribute('stroke-linecap','round');symbol.append(path);
  const label=el('span',initialUser?'Account':'Sign in');btn.append(symbol,label);btn.setAttribute('aria-label',initialUser?'Your account':'Sign in or create an account');quick.append(btn);
  const dialog=el('dialog',null,'mf-account-dialog');dialog.setAttribute('aria-labelledby','mf-account-title');document.body.append(dialog);
  const {auth,authSdk:sdk}=connection||{};let user=initialUser, mode='login',busy=false;
  let activeMessage=null;let nextMessage='';
  const message=(text,error=false)=>{if(activeMessage){activeMessage.textContent=text;activeMessage.classList.toggle('error',error)}};
  const heading=(title)=>{
    dialog.replaceChildren();const bar=el('div',null,'mf-dialog-bar');const h=el('h2',title);h.id='mf-account-title';
    bar.append(h,button('Close',()=>dialog.close(),'mf-close'));dialog.append(bar);
    activeMessage=el('p',nextMessage,'mf-feedback');nextMessage='';activeMessage.setAttribute('role','status');dialog.append(activeMessage);
  };
  const run=async(action)=>{if(busy)return;busy=true;const controls=[...dialog.querySelectorAll('button,input')];controls.forEach(b=>b.disabled=true);
    try{await action()}catch(e){message(authMessage(e),true)}finally{busy=false;controls.forEach(b=>b.disabled=false)}};
  const persistence=trusted=>sdk.setPersistence(auth,trusted?sdk.browserLocalPersistence:sdk.browserSessionPersistence);
  const open=(which='login')=>{mode=which;render();if(!dialog.open)dialog.showModal()};
  function privacy(){
    const row=el('div',null,'mf-auth-privacy');const label=el('label',null,'mf-trust');const c=el('input');c.type='checkbox';c.checked=analyticsEnabled();c.id='mf-analytics-consent';
    label.append(c,el('span','Allow optional website usage analytics'));
    c.addEventListener('change',()=>{setAnalyticsPreference(connection,c.checked).catch(()=>message('Analytics preference saved; analytics is unavailable right now.'))});
    const a=el('a','Privacy and study data','link');a.href='privacy.html';a.target='_blank';a.rel='noopener noreferrer';
    row.append(label,a);dialog.append(row);
  }
  function render() {
    if(!connection){heading('Account service unavailable');dialog.append(el('p','You can still study as a guest. Reconnect and refresh to sign in.','muted'));privacy();return}
    if(user){profile();return}
    heading(mode==='signup'?'Create your Medfolio account':mode==='reset'?'Reset password':'Sign in to Medfolio');
    dialog.append(el('p',mode==='reset'?'Enter your email address to request a reset link.':'Save your progress and study across devices. Guest access is always available.','muted'));
    const form=el('form',null,'mf-account-form');const name=field('Name','text','name');name.input.maxLength=80;
    const email=field('Email address','email','email');
    const pass=field('Password','password',mode==='signup'?'new-password':'current-password');
    const confirm=field('Confirm password','password','new-password');const trust=el('label',null,'mf-trust');
    const remember=el('input');remember.type='checkbox';trust.append(remember,el('span','Remember me on this personal device'));
    if(mode==='signup')form.append(name.wrap);
    form.append(email.wrap);
    if(mode!=='reset'){
      form.append(pass.wrap);
      const show=button('Show password',()=>{let visible=pass.input.type==='password';pass.input.type=visible?'text':'password';if(mode==='signup')confirm.input.type=pass.input.type;show.textContent=visible?'Hide password':'Show password'},'link');form.append(show);
      if(mode==='signup'){
        const rules=el('ul',null,'mf-password-rules');const labels=['At least 10 characters','Uppercase letter','Lowercase letter','Special character'];
        const items=labels.map(text=>el('li',text));items.forEach(item=>rules.append(item));pass.input.addEventListener('input',()=>passwordChecks(pass.input.value).forEach((v,i)=>items[i].classList.toggle('met',v)));form.append(rules,confirm.wrap);
      }
      form.append(trust,el('p','Leave unchecked on library or shared computers.','mf-hint'));
    }
    const submit=el('button',mode==='signup'?'Create account':mode==='reset'?'Send reset link':'Sign in','primary');submit.type='submit';form.append(submit);
    form.addEventListener('submit',e=>{e.preventDefault();run(async()=>{
      const address=email.input.value.trim();
      if(mode==='reset'){try{await sdk.sendPasswordResetEmail(auth,address)}catch(e){if(e?.code!=='auth/user-not-found')throw e}message('If an account exists for that email, check your inbox for a password reset link.');return}
      if(mode==='signup'&&(!validPassword(pass.input.value)||pass.input.value!==confirm.input.value||!name.input.value.trim())){message('Enter your name and a valid matching password.',true);return}
      await persistence(remember.checked);
      let password=pass.input.value;pass.input.value='';confirm.input.value='';
      try {
        if(mode==='signup'){
          const credential=await sdk.createUserWithEmailAndPassword(auth,address,password);
          // Account exists even if profile or verification email fails; recovery
          // is offered in the authenticated profile instead of retrying signup.
          try{await sdk.updateProfile(credential.user,{displayName:name.input.value.trim()})}catch{}
          try{await sdk.sendEmailVerification(credential.user)}catch{}
          user=credential.user;render();message('Check your email to verify your account.');
        }else{await sdk.signInWithEmailAndPassword(auth,address,password)}
      }finally{password=''}
    })});
    dialog.append(form);
    if(mode!=='reset'){
      dialog.append(button('Continue with Google',()=>run(async()=>{
        await persistence(remember.checked);
        const provider=new sdk.GoogleAuthProvider();
        provider.setCustomParameters({prompt:'select_account'});
        await sdk.signInWithPopup(auth,provider);
      }),'outline mf-google'));
    }
    const links=el('div',null,'mf-auth-links');
    if(mode==='login'){links.append(button('Forgot password?',()=>open('reset'),'link'),button('Create an account',()=>open('signup'),'link'))}
    else links.append(button('Back to sign in',()=>open('login'),'link'));
    links.append(button('Continue as guest',()=>dialog.close(),'link'));dialog.append(links);privacy();
  }
  function profile(){
    heading('Your account');
    const identity=el('div',null,'mf-identity');
    identity.append(el('strong',user.displayName||'Medfolio student'),el('p',user.email||'','muted'),el('span',user.emailVerified?'Email verified':'Email verification required',user.emailVerified?'mf-verified':'mf-unverified'));dialog.append(identity);
    if(!user.emailVerified){
      dialog.append(el('p','Verify your email before using cloud sync or migrating existing progress. Until then, your study changes stay in this browser tab; keep it open to avoid losing them.','muted'),
        button('Resend verification email',()=>run(async()=>{await sdk.sendEmailVerification(user);message('Verification email sent.')})),
        button('I have verified my email',()=>run(async()=>{await sdk.reload(user);await sdk.getIdToken(user,true);if(user.emailVerified){location.reload()}else message('Email is not verified yet. Check your inbox.',true)})));
    }else{
      dialog.append(el('p',getSyncStatus()||'Account connected. This development build does not yet synchronise progress.','muted'));
      if(onMigration&&!isDeletionPending())dialog.append(button('Migrate existing progress',()=>{dialog.close();onMigration(user)}));
      if(hasConflict()&&onConflict){
        dialog.append(el('p','Two devices made incompatible session changes. Choose which session record to retain. Separate answers and other merged records are preserved.','muted'));
        dialog.append(button('Keep this device’s session',()=>run(()=>onConflict('local'))),button('Keep cloud session',()=>run(()=>onConflict('cloud'))));
      }else if(onRetry&&!isDeletionPending())dialog.append(button('Sync and refresh progress',()=>run(onRetry),'link'));
    }
    const name=field('Display name','text','name');name.input.value=user.displayName||'';name.input.maxLength=80;
    const form=el('form',null,'mf-account-form');const save=el('button','Save name','outline');save.type='submit';form.append(name.wrap,save);
    form.addEventListener('submit',e=>{e.preventDefault();run(async()=>{if(!name.input.value.trim()){message('Enter a name.',true);return}await sdk.updateProfile(user,{displayName:name.input.value.trim()});profile();message('Name updated.')})});dialog.append(form);
    if(user.providerData.some(p=>p.providerId==='password'))dialog.append(button('Send password reset email',()=>run(async()=>{await sdk.sendPasswordResetEmail(auth,user.email);message('Check your email for a password reset link.')}),'link'));

    dialog.append(button('Sign out',()=>run(async()=>{await onBeforeSignOut(user);await sdk.signOut(auth)}),'outline mf-signout'));
    dialog.append(button('Delete account',()=>{heading('Delete your account?');dialog.append(el('p','This permanently deletes your Medfolio account and its cloud study progress, including unsynced changes. Other devices will no longer be able to restore deleted records. Guest progress is separate.','muted'),button('Cancel',profile),button('Delete my account',()=>run(async()=>{await onDelete(user);try{await sdk.deleteUser(user)}catch(e){message('Study data was deleted, but account removal did not finish. '+authMessage(e),true)}}),'mf-danger'))},'link mf-danger-link'));privacy();
  }
  window.addEventListener('storage',e=>{if(e.key===ANALYTICS_KEY||e.key===null){const checkbox=q(dialog,'#mf-analytics-consent');if(checkbox)checkbox.checked=e.newValue==='yes'}});
  btn.addEventListener('click',()=>open());dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault()});dialog.addEventListener('close',()=>{dialog.replaceChildren();activeMessage=null});
  if(!initialUser){
    let dismissed=false;try{dismissed=sessionStorage.getItem('mf:guest-note-dismissed')==='1'}catch{}
    if(!dismissed){
      const banner=el('aside',null,'mf-guest-note');banner.setAttribute('aria-label','Guest progress');
      const inner=el('div',null,'wrap mf-guest-inner');
      const copy=el('div');copy.append(el('strong','Studying as a guest?'),el('p','Progress stays in this browser only. It cannot be recovered on another device or if browser data is cleared.'));
      inner.append(copy,button('Create a free account',()=>open('signup'),'outline'),button('Dismiss',()=>{banner.remove();try{sessionStorage.setItem('mf:guest-note-dismissed','1')}catch{}},'mf-close'));banner.append(inner);q(document,'main')?.before(banner);
    }
  }
  return {isBusy:()=>busy,update(next){user=next;label.textContent=user?'Account':'Sign in';btn.setAttribute('aria-label',user?'Your account':'Sign in or create an account');if(dialog.open&&!busy)render()},open};
}
