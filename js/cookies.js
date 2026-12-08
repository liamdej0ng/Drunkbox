// Cookies, toestemming en Google Analytics
const ck={
 get(n){const m=document.cookie.match('(?:^|; )'+n+'=([^;]*)');return m?decodeURIComponent(m[1]):null},
 set(n,v,days){let s=n+'='+encodeURIComponent(v)+'; Max-Age='+days*86400+'; Path=/; SameSite=Lax';if(location.protocol==='https:')s+='; Secure';try{document.cookie=s}catch(e){}},
 del(n){try{document.cookie=n+'=; Max-Age=0; Path=/'}catch(e){}}};
const store={get:k=>ck.get(k)??(()=>{try{return localStorage.getItem(k)}catch(e){return null}})(),
 set:(k,v,d)=>{ck.set(k,v,d);if(ck.get(k)===null){try{localStorage.setItem(k,v)}catch(e){}}},
 del:k=>{ck.del(k);try{localStorage.removeItem(k)}catch(e){}}};
// Vul hier je Google Analytics Measurement-ID in (begint met G-). Leeg = Analytics staat uit.
const GA_ID='G-SZJJG4EWV1';
const COOKIES=[['db_consent','Noodzakelijk','Onthoudt je cookiekeuze','6 maanden'],['db_cart','Noodzakelijk','Onthoudt wat er in je winkelwagen zit','30 dagen'],['_ga','Analytisch','Google Analytics: onderscheidt bezoekers zodat we anoniem kunnen tellen hoe de site gebruikt wordt (alleen met toestemming)','13 maanden'],['_ga_*','Analytisch','Google Analytics: onthoudt je bezoeksessie (alleen met toestemming)','13 maanden'],['_db_ads','Marketing','Meet of advertenties werken (alleen met toestemming)','3 maanden']];
$('ctb').innerHTML=COOKIES.map(r=>'<tr>'+r.map((x,i)=>i?`<td>${x}</td>`:`<td><code>${x}</code></td>`).join('')+'</tr>').join('');
const readConsent=()=>{try{return JSON.parse(store.get('db_consent'))}catch(e){return null}};
let consent=readConsent();
const gaCookies=()=>document.cookie.split('; ').map(c=>c.split('=')[0]).filter(n=>n==='_ga'||n.startsWith('_ga_'));
const killGA=()=>{if(GA_ID)window['ga-disable-'+GA_ID]=true;const h=location.hostname;gaCookies().forEach(n=>[h,'.'+h,''].forEach(d=>{try{document.cookie=n+'=; Max-Age=0; Path=/'+(d?'; Domain='+d:'')}catch(e){}}))};
window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};
let gaOn=false;
const loadGA=m=>{if(!GA_ID)return;window['ga-disable-'+GA_ID]=false;
 const cs={analytics_storage:'granted',ad_storage:m?'granted':'denied',ad_user_data:m?'granted':'denied',ad_personalization:m?'granted':'denied'};
 if(gaOn){gtag('consent','update',cs);return}
 gaOn=true;log('Google Analytics geladen');gtag('consent','default',cs);gtag('js',new Date());gtag('config',GA_ID,{cookie_expires:34128000});
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA_ID);document.head.appendChild(s)};
const track=(name,params)=>{if(gaOn&&consent&&consent.a)gtag('event',name,params)};
const gaItem=(id,n)=>({item_id:id,item_name:P[id].name,price:P[id].price,quantity:n});
const applyConsent=()=>{
 if(consent&&consent.a)loadGA(consent.m);else{if(gaOn)gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});killGA()}
 if(consent&&consent.m){if(!ck.get('_db_ads'))ck.set('_db_ads','1',90)}else ck.del('_db_ads');
 $('ckNow').textContent=consent?['noodzakelijk',consent.a&&'analytisch',consent.m&&'marketing'].filter(Boolean).join(', ')+' (opgeslagen op '+new Date(consent.t).toLocaleDateString('nl-NL')+')':'nog niet gekozen'};
const saveConsent=(a,m)=>{log('Cookiekeuze opgeslagen',{analytisch:!!a,marketing:!!m});consent={n:1,a:a?1:0,m:m?1:0,t:Date.now()};store.set('db_consent',JSON.stringify(consent),182);applyConsent();showBanner(false)};
const showBanner=(on,prefs)=>{$('cookie').classList.toggle('on',on);$('cookie').setAttribute('aria-hidden',!on);$('ckMain').hidden=!!prefs;$('ckPrefs').hidden=!prefs;
 if(prefs){$('ckA').checked=!!(consent&&consent.a);$('ckM').checked=!!(consent&&consent.m)}};
const policy=on=>{$('policy').hidden=!on};
applyConsent();if(!consent)showBanner(true);
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-ck]');if(b){e.preventDefault();const v=b.dataset.ck;
  if(v==='all')saveConsent(1,1);else if(v==='min')saveConsent(0,0);else{policy(false);showBanner(true,true)}}
 if(e.target.closest('[data-open-policy]')){e.preventDefault();policy(true)}
 if(e.target.closest('[data-close-policy]')||e.target.id==='policy')policy(false)});
$('ckPrefs').addEventListener('submit',e=>{e.preventDefault();saveConsent($('ckA').checked,$('ckM').checked)});
$('ckDel').onclick=()=>{log('Alle cookies verwijderd');COOKIES.forEach(([n])=>store.del(n));consent=null;cart={};renderCart();applyConsent();policy(false);showBanner(true)};
document.addEventListener('keydown',e=>{if(e.key==='Escape')policy(false)});
