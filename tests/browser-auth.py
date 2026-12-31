"""Real Chromium, but entirely synthetic website requests, Auth and Firestore.
All traffic is intercepted. No production site, Firebase, or student record is used.
The mock Firestore database is shared across separate browser contexts (devices).
"""
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
import mimetypes
from playwright.sync_api import sync_playwright, expect

root=Path(__file__).resolve().parent.parent
origin='https://asadullahboyz2.github.io'
base=origin+'/Medfolio/'
legacy='https://medfolio-alimentary-26.asad-6523.chatgpt.site'
key='mf:medi4303:v1'
records={}
blocked=[]
errors=[]
firebase_app='export const getApps=()=>[];export const initializeApp=x=>x;export const getApp=()=>({});'
firebase_check='export class ReCaptchaEnterpriseProvider{constructor(key){this.key=key}};export const initializeAppCheck=()=>({});'
firebase_auth="""
let u=JSON.parse(sessionStorage.getItem('test-user')||localStorage.getItem('test-user')||'null'), listeners=[];
let auth={currentUser:u,authStateReady:async()=>{}};
let persistence=sessionStorage.getItem('test-persistence')||'session';
function persist(u){sessionStorage.removeItem('test-user');localStorage.removeItem('test-user');if(u)(persistence==='local'?localStorage:sessionStorage).setItem('test-user',JSON.stringify(u))}
function change(u){auth.currentUser=u;persist(u);listeners.forEach(f=>f(u))}
export const getAuth=()=>auth, browserLocalPersistence='local',browserSessionPersistence='session',
setPersistence=async(a,v)=>{persistence=v;sessionStorage.setItem('test-persistence',v);persist(a.currentUser)},
onAuthStateChanged=(a,f)=>{listeners.push(f);queueMicrotask(()=>f(a.currentUser))};
const mk=(email,verified,provider='password')=>({uid:email,email,emailVerified:verified,displayName:'Test student',providerData:[{providerId:provider}]});
export const signInWithEmailAndPassword=async(a,email,p)=>{if(p==='bad')throw {code:'auth/invalid-credential'};const user=mk(email,true);change(user);return {user}};
export const createUserWithEmailAndPassword=async(a,email,p)=>{const user=mk(email,false);change(user);return {user}};
export const sendEmailVerification=async u=>sessionStorage.setItem('test-verification','yes');
export const updateProfile=async(u,info)=>{Object.assign(u,info);persist(u)};
export const sendPasswordResetEmail=async()=>sessionStorage.setItem('test-reset','yes');
export const signOut=async()=>change(null);
export const deleteUser=async()=>change(null);
export class GoogleAuthProvider{setCustomParameters(){}};
export const signInWithPopup=async()=>change(mk('google@example.test',true,'google.com'));
export const reload=async u=>{u.emailVerified=true;persist(u)};
export const getIdToken=async()=>null;
export const getIdTokenResult=async()=>({authTime:new Date().toISOString()});
"""
firebase_firestore="""
const call=async(type,args)=>{const r=await fetch('/Medfolio/__test-api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type,args})});if(!r.ok)throw Error('Mock backend rejected request');return r.json()};
const snapshot=v=>({exists:()=>v!==null,data:()=>v});
export const getFirestore=()=>({});
export const collection=(_,...parts)=>parts.join('/');
export const doc=(p,k)=>p+'/'+k;
export const getDocFromServer=async p=>snapshot(await call('get',p));
export const getDocsFromServer=async p=>({docs:(await call('list',p)).map(([ref,data])=>({id:ref.split('/').at(-1),ref,data:()=>data}))});
export const serverTimestamp=()=>Date.now();
export const runTransaction=async(_,fn)=>{const writes=[];const result=await fn({get:async p=>snapshot(await call('get',p)),set:(p,v)=>writes.push([p,v])});await call('write',writes);return result};
export const writeBatch=()=>{const paths=[];return{delete:p=>paths.push(p),commit:async()=>call('delete',paths)}};
"""
firebase_analytics="""
export const isSupported=async()=>true;
export const initializeAnalytics=(_app,options)=>{sessionStorage.setItem('test-analytics-config',JSON.stringify(options.config));return {}};
export const setConsent=c=>sessionStorage.setItem('test-analytics-consent',JSON.stringify(c));
export const setAnalyticsCollectionEnabled=(_service,enabled)=>sessionStorage.setItem('test-analytics-enabled',enabled?'yes':'no');
"""
modules={'firebase-analytics.js':firebase_analytics,'firebase-app.js':firebase_app,'firebase-auth.js':firebase_auth,'firebase-firestore.js':firebase_firestore,'firebase-app-check.js':firebase_check}

def fulfill_json(route,data):
 route.fulfill(status=200,content_type='application/json',body=json.dumps(data))

def serve_file(route,path):
 path=path.resolve()
 if not path.is_relative_to(root) or not path.is_file():
  route.fulfill(status=404,body='Missing test asset')
  return
 mime='text/javascript' if path.suffix in ('.js','.mjs') else (mimetypes.guess_type(path)[0] or 'application/octet-stream')
 route.fulfill(status=200,content_type=mime,path=path)

def route_all(route):
 u=urlsplit(route.request.url)
 path=unquote(u.path)
 if u.scheme=='https' and u.netloc=='www.gstatic.com' and path.startswith('/firebasejs/'):
  name=path.rsplit('/',1)[-1]
  if name in modules:route.fulfill(status=200,content_type='text/javascript',headers={'Access-Control-Allow-Origin':'*'},body=modules[name]);return
 if u.scheme=='https' and u.netloc=='asadullahboyz2.github.io' and path.startswith('/Medfolio/'):
  file=path[len('/Medfolio/'):]
  if file=='__test-api':
   msg=route.request.post_data_json
   op,args=msg['type'],msg['args']
   if op=='list':return fulfill_json(route,[(p,v) for p,v in records.items() if p.startswith(args+'/')])
   if op=='get':return fulfill_json(route,records.get(args))
   if op=='write':records.update(args);return fulfill_json(route,True)
   if op=='delete':
    for p in args:records.pop(p,None)
    return fulfill_json(route,True)
   route.fulfill(status=400,body='Unknown mock operation');return
  return serve_file(route,root/(file or 'index.html'))
 if u.scheme=='https' and u.netloc==urlsplit(legacy).netloc and path in ['/medfolio-transfer.html','/medfolio-transfer.js','/medfolio-transfer.css']:
  return serve_file(route,root/'migration-bridge'/path[1:])
 blocked.append(route.request.url)
 route.abort()

def ready(page):
 page.locator('.mf-account-button').wait_for()
 expect(page.locator('#nav a').first).to_be_visible(timeout=15000)
 expect(page.locator('main .loading')).to_have_count(0,timeout=15000)
 assert 'Could not load' not in page.locator('main').inner_text()
 assert 'Refresh to try again' not in page.locator('main').inner_text()

def account(page):page.locator('.mf-account-button').click()
def click(page,name):page.get_by_role('button',name=name,exact=True).click()
def change_page(page,action):
 with page.expect_navigation(wait_until='domcontentloaded'):action()
 ready(page)
def signin(page,email='sample@example.test',password='Medfolio!x'):
 account(page);page.get_by_label('Email address').fill(email);page.get_by_label('Password',exact=True).fill(password)
 change_page(page,lambda:click(page,'Sign in'))
def signout(page):
 account(page);change_page(page,lambda:click(page,'Sign out'))
def saved(page):return page.evaluate("(key)=>JSON.parse(MedfolioStorage.getItem(key)||'{}').saved||[]",key)
def set_saved(page,ids):page.evaluate("([key,ids])=>MedfolioStorage.setItem(key,JSON.stringify({saved:ids}))",[key,ids])
def eventually(page,expression,value):
 for _ in range(50):
  if page.evaluate(expression)==value:return
  page.wait_for_timeout(100)
 raise AssertionError('Expected browser state: '+expression)
def new_device(browser,width=1440,height=900,offline_sdk=False):
 ctx=browser.new_context(viewport={'width':width,'height':height},service_workers='block')
 if offline_sdk:
  ctx.route('**/*',lambda r:r.abort() if 'www.gstatic.com/firebasejs/' in r.request.url else route_all(r))
 else:ctx.route('**/*',route_all)
 page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('dialog',lambda d:d.accept()) # only synthetic confirmation dialogs
 return ctx,page

with sync_playwright() as p:
 browser=p.chromium.launch(headless=True,args=['--no-sandbox'])
 ctx,page=new_device(browser)
 for html in ['index.html','uro.html','nutrition.html','integrated.html']:
  page.goto(base+html+'#study');ready(page)
  expect(page.locator('.mf-guest-note')).to_be_visible()
  print('Guest course loads:',html)
 page.goto(base+'index.html#study');ready(page)
 # Consent starts disabled, and revocation in a second tab stops both tabs.
 assert page.evaluate("sessionStorage.getItem('test-analytics-config')") is None
 account(page);checkbox=page.get_by_label('Allow optional website usage analytics')
 expect(checkbox).not_to_be_checked();checkbox.check()
 eventually(page,"sessionStorage.getItem('test-analytics-enabled')",'yes')
 assert page.evaluate("JSON.parse(sessionStorage.getItem('test-analytics-consent')).ad_storage")=='denied'
 tab2=ctx.new_page();tab2.on('pageerror',lambda e:errors.append(str(e)))
 tab2.goto(base+'index.html#study');ready(tab2)
 eventually(tab2,"sessionStorage.getItem('test-analytics-enabled')",'yes')
 account(tab2);tab2.get_by_label('Allow optional website usage analytics').uncheck()
 eventually(tab2,"sessionStorage.getItem('test-analytics-enabled')",'no')
 eventually(page,"sessionStorage.getItem('test-analytics-enabled')",'no')
 expect(checkbox).not_to_be_checked();tab2.close();click(page,'Close')
 print('Analytics off by default, explicit consent and cross-tab revocation passed')
 ids=page.evaluate('Q.slice(0,4).map(q=>q.id)')
 guest,private,old,draft=ids
 page.evaluate("([key,id])=>localStorage.setItem(key,JSON.stringify({saved:[id]}))",[key,guest])
 account(page);click(page,'Create an account')
 form=page.locator('.mf-account-form')
 form.get_by_label('Name',exact=True).fill('Sample Student')
 form.get_by_label('Email address').fill('sample@example.test')
 form.get_by_label('Password',exact=True).fill('bad')
 form.get_by_label('Confirm password').fill('bad')
 form.get_by_role('button',name='Create account').click()
 expect(page.get_by_text('Enter your name and a valid matching password.')).to_be_visible()
 form.get_by_label('Password',exact=True).fill('Medfolio!x')
 form.get_by_label('Confirm password').fill('Medfolio!x')
 change_page(page,lambda:form.get_by_role('button',name='Create account').click())
 assert page.evaluate("sessionStorage.getItem('test-verification')")=='yes'
 assert page.evaluate("sessionStorage.getItem('test-persistence')")=='session'
 set_saved(page,[draft])
 account(page);expect(page.get_by_text('Email verification required',exact=True)).to_be_visible()
 expect(page.get_by_role('button',name='Migrate existing progress')).to_have_count(0)
 change_page(page,lambda:click(page,'I have verified my email'))
 assert saved(page)==[draft]
 # Exercise the real quiz controls, not merely direct storage writes.
 page.locator('main [data-a="shuffle"]').click()
 page.locator('main [data-a="start"]').click()
 expect(page.locator('main .question')).to_be_visible()
 page.locator('main [data-a="pick:0"]').click()
 page.locator('main [data-a="check"]').click()
 expect(page.locator('main .feedback')).to_be_visible()
 current=page.evaluate("(k)=>JSON.parse(MedfolioStorage.getItem(k)).session.ids[0]",key)
 assert current!=draft
 private=current
 old=next(i for i in ids if i not in (private,draft))
 page.locator('main [data-a^="bm:"]').first.click()
 page.locator('main [data-a="advance"]').click()
 quiz=page.evaluate("(k)=>JSON.parse(MedfolioStorage.getItem(k)).session",key)
 assert quiz['pos']==1 and quiz['picks'][current]==0
 page.get_by_role('button',name='Save & exit',exact=True).click()
 expect(page.locator('main [data-a="resume"]')).to_be_visible()
 signout(page)
 assert page.evaluate("(k)=>JSON.parse(localStorage.getItem(k)).saved",key)==[guest]
 assert not page.evaluate("Object.keys(sessionStorage).some(k=>k.startsWith('mf:account-session:'))")
 assert json.loads(records['users/sample@example.test/progress/'+key]['data'])['saved']==[draft,private]
 print('Signup, validation, verification, draft recovery, sync and shared-device logout passed')

 # Completely separate browser context with a different viewport and storage.
 second,device=new_device(browser,390,844)
 device.goto(base+'index.html#study');ready(device)
 assert saved(device)==[]
 signin(device)
 assert set(saved(device))=={draft,private}
 expect(device.locator('main [data-a="resume"]')).to_be_visible()
 device.locator('main [data-a="resume"]').click()
 expect(device.locator('main [data-a="jump:1"]')).to_have_attribute('aria-current','step')
 assert device.evaluate("(k)=>JSON.parse(MedfolioStorage.getItem(k)).session",key)==quiz
 device.get_by_role('button',name='Save & exit',exact=True).click()
 account(device);expect(device.get_by_text('Email verified',exact=True)).to_be_visible()
 expect(device.locator('.mf-account-dialog')).to_be_in_viewport()
 click(device,'Close')
 # Mock the actual original-site origin and its browser storage.
 second.add_init_script(script="if(location.origin==="+json.dumps(legacy)+"){localStorage.setItem("+json.dumps(key)+","+json.dumps(json.dumps({'saved':[old]}))+");}")
 account(device);click(device,'Migrate existing progress')
 with device.expect_popup() as transfer_info:click(device,'Open original Medfolio')
 transfer=transfer_info.value
 expect(transfer.get_by_role('button',name='Confirm transfer to new Medfolio')).to_be_enabled()
 assert transfer.evaluate("(key)=>JSON.parse(localStorage.getItem(key)).saved",key)==[old]
 click(transfer,'Confirm transfer to new Medfolio')
 expect(device.get_by_text('Ready to import.',exact=True)).to_be_visible()
 expect(device.get_by_text('Destination: sample@example.test',exact=True)).to_be_visible()
 assert json.loads(records['users/sample@example.test/progress/'+key]['data'])['saved']==[draft,private]
 click(device,'Import into my account')
 expect(device.get_by_text('Progress imported successfully.',exact=True)).to_be_visible()
 assert transfer.evaluate("(k)=>JSON.parse(localStorage.getItem(k)).saved",key)==[old]
 change_page(device,lambda:click(device,'Refresh to see your progress'))
 assert set(saved(device))=={draft,private,old}
 signout(device)
 assert saved(device)==[]
 print('Cross-device resume, mobile dialog, real cross-origin popup and consented migration passed')

 # Different user must not see other account data; Google is entirely mocked.
 account(device);change_page(device,lambda:click(device,'Continue with Google'))
 assert saved(device)==[]
 account(device);expect(device.get_by_text('google@example.test',exact=True)).to_be_visible();click(device,'Close')
 signout(device)
 account(device);click(device,'Forgot password?')
 device.get_by_label('Email address').fill('sample@example.test');click(device,'Send reset link')
 expect(device.get_by_text('If an account exists',exact=False)).to_be_visible()
 assert device.evaluate("sessionStorage.getItem('test-reset')")=='yes'
 click(device,'Close')
 signin(device)
 account(device);click(device,'Delete account')
 change_page(device,lambda:click(device,'Delete my account'))
 assert set(k for k in records if k.startswith('users/sample@example.test/'))=={'users/sample@example.test/account/deletion'}
 assert saved(device)==[]
 print('Google flow, account isolation, reset and account deletion passed')

 fail_ctx,m=new_device(browser,390,844,offline_sdk=True)
 m.goto(base+'integrated.html#study');ready(m)
 account(m);expect(m.get_by_text('Account service unavailable',exact=True)).to_be_visible()
 assert not errors,errors
 print('Mobile guest fallback passed; no page errors')
 browser.close()
