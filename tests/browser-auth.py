"""Browser integration tests for the account UI; Firebase is mocked, never live."""
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=root))
Thread(target=server.serve_forever,daemon=True).start()
origin=f'http://127.0.0.1:{server.server_port}'
firebase_app='export const getApps=()=>[];export const initializeApp=x=>x;export const getApp=()=>({});'
firebase_auth="""
let u=JSON.parse(sessionStorage.getItem('test-user')||'null'), listeners=[];
let auth={currentUser:u,authStateReady:async()=>{}};
function change(u){auth.currentUser=u;u?sessionStorage.setItem('test-user',JSON.stringify(u)):sessionStorage.removeItem('test-user');listeners.forEach(f=>f(u))}
export const getAuth=()=>auth, browserLocalPersistence='local',browserSessionPersistence='session',setPersistence=async(a,v)=>sessionStorage.setItem('test-persistence',v),onAuthStateChanged=(a,f)=>{listeners.push(f);queueMicrotask(()=>f(a.currentUser))};
const mk=(email,verified)=>({uid:email.split('@')[0],email,emailVerified:verified,displayName:'Test student',providerData:[{providerId:'password'}]});
export const signInWithEmailAndPassword=async(a,email,p)=>{if(p==='bad')throw {code:'auth/invalid-credential'};const user=mk(email,true);change(user);return {user}};
export const createUserWithEmailAndPassword=async(a,email,p)=>{const user=mk(email,false);change(user);return {user}};
export const sendEmailVerification=async u=>sessionStorage.setItem('test-verification','yes');
export const updateProfile=async(u,info)=>{Object.assign(u,info);sessionStorage.setItem('test-user',JSON.stringify(u))};
export const sendPasswordResetEmail=async()=>{};
export const signOut=async()=>change(null);
export const deleteUser=async()=>change(null);
export class GoogleAuthProvider{setCustomParameters(){}};
export const signInWithPopup=async()=>change(mk('google@example.test',true));
export const reload=async u=>{u.emailVerified=true;sessionStorage.setItem('test-user',JSON.stringify(u))};
export const getIdToken=async()=>null;
"""
# Mock Firestore with UID paths and transactional writes. Never send real Firebase requests.
firebase_firestore="""
const prefix='test-firestore:';
const snapshot=p=>({exists:()=>localStorage.getItem(prefix+p)!==null,data:()=>JSON.parse(localStorage.getItem(prefix+p))});
export const getFirestore=()=>({});
export const collection=(_,...parts)=>parts.join('/');
export const doc=(p,k)=>p+'/'+k;
export const getDocsFromServer=async p=>({docs:Object.keys(localStorage).filter(k=>k.startsWith(prefix+p+'/')).map(k=>({id:k.split('/').at(-1),ref:k.slice(prefix.length),data:()=>JSON.parse(localStorage.getItem(k))}))});
export const serverTimestamp=()=>Date.now();
export const runTransaction=async(_,fn)=>{const writes=[];const result=await fn({get:async p=>snapshot(p),set:(p,v)=>writes.push([p,v])});for(const [p,v]of writes)localStorage.setItem(prefix+p,JSON.stringify(v));return result};
export const writeBatch=()=>{const paths=[];return{delete:p=>paths.push(p),commit:async()=>paths.forEach(p=>localStorage.removeItem(prefix+p))}};
"""
def route_sdk(route):
 name=route.request.url.rsplit('/',1)[-1]
 modules={'firebase-app.js':firebase_app,'firebase-auth.js':firebase_auth,'firebase-firestore.js':firebase_firestore}
 if name not in modules:
  route.abort()
 else:
  route.fulfill(status=200,content_type='text/javascript',headers={'Access-Control-Allow-Origin':'*'},body=modules[name])
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True,args=['--no-sandbox'])
 ctx=browser.new_context(viewport={'width':1440,'height':900});page=ctx.new_page()
 page.route('https://www.gstatic.com/firebasejs/**',route_sdk)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 for html in ['index.html','uro.html','nutrition.html','integrated.html']:
  page.goto(f'{origin}/{html}#study');page.locator('.mf-account-button').wait_for()
  page.wait_for_function("document.querySelector('#nav').children.length>0")
  page.wait_for_timeout(300)
  assert 'Could not load' not in page.locator('main').inner_text(), html
  assert page.locator('.mf-guest-note').is_visible(),html
  print('Guest course loads:',html)
 page.goto(f'{origin}/index.html#study')
 page.locator('.mf-account-button').click()
 page.get_by_role('button',name='Create an account',exact=True).click()
 form=page.locator('.mf-account-form')
 form.get_by_label('Name',exact=True).fill('Sample Student')
 form.get_by_label('Email address').fill('sample@example.test')
 form.get_by_label('Password',exact=True).fill('Medfolio!x')
 form.get_by_label('Confirm password').fill('Medfolio!x')
 with page.expect_navigation(): form.get_by_role('button',name='Create account').click()
 page.locator('.mf-account-button').wait_for()
 assert page.evaluate("sessionStorage.getItem('test-verification')")=='yes'
 assert page.evaluate("sessionStorage.getItem('test-persistence')")=='session'
 page.locator('.mf-account-button').click()
 assert page.get_by_text('Email verification required').is_visible()
 with page.expect_navigation(): page.get_by_role('button',name='I have verified my email').click()
 page.locator('.mf-account-button').wait_for();page.locator('.mf-account-button').click()
 assert page.get_by_text('Email verified',exact=True).is_visible()
 page.evaluate("localStorage.setItem('mf:medi4303:v1',JSON.stringify({saved:['guest']}));MedfolioStorage.setItem('mf:medi4303:v1',JSON.stringify({saved:['private']}))")
 with page.expect_navigation(): page.get_by_role('button',name='Sign out',exact=True).click()
 page.locator('.mf-account-button').wait_for()
 assert page.evaluate("JSON.parse(localStorage.getItem('mf:medi4303:v1')).saved")==['guest']
 assert page.evaluate("Object.keys(sessionStorage).some(k=>k.startsWith('mf:account-session:'))")==False
 assert page.evaluate("JSON.parse(JSON.parse(localStorage.getItem('test-firestore:users/sample/progress/mf:medi4303:v1')).data).saved")==['private']
 # Repeat sign-in to confirm remote progress is reloaded and guest state stays isolated.
 page.locator('.mf-account-button').click()
 page.get_by_label('Email address').fill('sample@example.test')
 page.get_by_label('Password',exact=True).fill('Medfolio!x')
 with page.expect_navigation(): page.get_by_role('button',name='Sign in',exact=True).click()
 page.locator('.mf-account-button').wait_for()
 assert page.evaluate("JSON.parse(MedfolioStorage.getItem('mf:medi4303:v1')).saved")==['private']
 page.locator('.mf-account-button').click()
 with page.expect_navigation():page.get_by_role('button',name='Sign out',exact=True).click()
 page.locator('.mf-account-button').wait_for()
 page.locator('.mf-account-button').click();page.get_by_role('button',name='Forgot password?').click()
 page.get_by_label('Email address').fill('sample@example.test')
 page.get_by_role('button',name='Send reset link').click()
 assert page.get_by_text('If an account exists',exact=False).is_visible()
 print('Signup, verification, mocked cloud save/reload, signout isolation, and recovery passed')
 # failed SDK must leave guest courses usable
 ctx2=browser.new_context(viewport={'width':390,'height':844})
 m=ctx2.new_page();m.route('https://www.gstatic.com/firebasejs/**',lambda r:r.abort())
 m.goto(f'{origin}/integrated.html#study');m.locator('.mf-account-button').wait_for()
 m.locator('.mf-account-button').click();assert m.get_by_text('Account service unavailable').is_visible()
 assert not errors,errors
 print('Mobile guest fallback passed; no page errors')
 browser.close()
server.shutdown()
