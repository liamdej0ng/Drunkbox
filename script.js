const INK='#14183d';
const BOX=(n,lbl)=>`<defs><linearGradient id="t${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3c39b"/><stop offset="1" stop-color="#d1aa7c"/></linearGradient><linearGradient id="f${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c99e6c"/><stop offset="1" stop-color="#b48756"/></linearGradient><linearGradient id="s${n}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9b7247"/><stop offset="1" stop-color="#ad8152"/></linearGradient></defs>
<ellipse cx="260" cy="350" rx="200" ry="22" fill="#000" opacity=".2"/>
<path d="M90 150 L330 110 L440 150 L200 195Z" fill="url(#t${n})"/><path d="M90 150 L200 195 L200 345 L90 300Z" fill="url(#s${n})"/><path d="M200 195 L440 150 L440 300 L200 345Z" fill="url(#f${n})"/>
<path d="M145 172 L385 130" stroke="#c6a57c" stroke-width="22" opacity=".7"/><path d="M200 195 L440 150" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>
<g transform="matrix(1 -.187 0 1 0 0)"><rect x="232" y="263" width="176" height="86" rx="4" fill="#fff"/><path d="M248 282l10-5 10 5v11l-10 5-10-5z" fill="#2340ff"/><text x="275" y="297" font-family="Figtree" font-weight="800" font-size="24" fill="${INK}">Drunkbox</text><text x="248" y="330" font-family="Figtree" font-weight="600" font-size="12" fill="${INK}">${lbl}</text></g>
<text x="105" y="250" font-family="Figtree" font-weight="700" font-size="11" fill="#2a1d10" opacity=".55" transform="rotate(22 105 250)">DEZE KANT BOVEN ↑</text>`;
const IC={tester:'<path d="M9 3h6v4H9zM7 7h10v14H7z"/><path d="M10 11h4v3h-4z"/>',water:'<path d="M10 2h4v3h-4zM8 5h8v16a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"/><path d="M8 11h8"/>',dextro:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M7 6h10M7 18h10"/>',bril:'<path d="M2 10h20"/><path d="M4 10c0 4 1.5 6 4 6s4-2 4-6M12 10c0 4 1.5 6 4 6s4-2 4-6"/>',para:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="10" cy="12" r="2"/><circle cx="16" cy="12" r="2"/>'};
const ITEMS=[['tester','Alcoholtester','Wegwerp blaastester in Solo, digitaal en herbruikbaar in Duo en Party. Zo weet je waar je staat.','1 stuk'],['water','Fles water','Het belangrijkste item van allemaal. Drink hem leeg voor je gaat slapen.','500 ml'],['dextro','Dextro','Een rol druivensuiker voor wat snelle energie als je lijf even niet meewerkt.','1 rol'],['bril','Zonnebril','Tegen het felle ochtendlicht. Zwart montuur, past bij iedereen.','1 stuk'],['para','Paracetamol','Tegen de hoofdpijn. Gebruik volgens de bijsluiter.','10 × 500 mg']];
const PACKS=[
 {id:'solo',name:'Drunkbox Solo',short:'Solo',price:14.95,n:1,per:'1 doos',sub:'Voor jezelf, na een avondje uit',lbl:'SOLO · 1 DOOS',incl:['Wegwerp alcoholtester','Fles water 500 ml','Rol dextro','Zonnebril','Paracetamol 10 × 500 mg']},
 {id:'duo',name:'Drunkbox Duo',short:'Duo',price:24.95,was:29.90,n:2,per:'2 dozen',badge:'Meest gekozen',sub:'Voor jou en je date, of een maat',lbl:'DUO · 2 DOZEN',incl:['Twee complete dozen','Digitale alcoholtester in plaats van wegwerp','Extra fles water','Gratis verzending']},
 {id:'party',name:'Party Pack',short:'Party',price:59.95,was:89.70,n:6,per:'6 dozen',badge:'Voordeligst',sub:'Voor het studentenhuis of het festival',lbl:'PARTY · 6 DOZEN',incl:['Zes complete dozen','Twee digitale alcoholtesters','Voor het studentenhuis, de verjaardag of het festival','Gratis verzending']}];
const P=Object.fromEntries(PACKS.map(p=>[p.id,p]));
const eur=n=>'€'+n.toFixed(2).replace('.',',');
const $=id=>document.getElementById(id);
// Console-log van acties. Logt nooit persoonsgegevens (naam, e-mail, adres). Zet op false om uit te zetten.
const LOG=true;
const log=(a,d)=>{if(LOG)console.log('%c[Drunkbox]%c '+a,'color:#2340ff;font-weight:700','color:inherit',d===undefined?'':d)};
const BLUE=(n,lbl)=>`<rect width="520" height="400" fill="#2340ff"/><g transform="translate(26 20) scale(.9)">${BOX(n,lbl)}</g>`;
$('box').innerHTML=BOX('h','SOLO · 1 DOOS');

$('grid').innerHTML=PACKS.map(p=>`<article class="card"><button class="img" data-pick="${p.id}" aria-label="Bekijk ${p.name}">${p.badge?`<span class="lbl">${p.badge}</span>`:''}<svg viewBox="40 80 440 300">${BOX('g'+p.id,p.lbl)}</svg></button>
 <div class="bd"><h3>${p.name}</h3><div class="sub">${p.sub}</div><div class="stock">Op voorraad</div>
 <div class="pr">${eur(p.price)}${p.was?`<s>${eur(p.was)}</s>`:''}${p.n>1?`<span class="pp">${eur(p.price/p.n)} per doos</span>`:''}</div>
 <div class="row2"><button class="btn ghost" data-pick="${p.id}">Bekijk</button><button class="btn" data-quick="${p.id}" aria-label="${p.name} in winkelwagen"><svg class="i" viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9z"/><path d="M12 11v6M9 14h6"/></svg></button></div></div></article>`).join('');

$('list').innerHTML=ITEMS.map(([k,a,b,c])=>`<div class="li"><div class="n"><svg class="i" viewBox="0 0 24 24">${IC[k]}</svg></div><h3>${a}</h3><span>${c}</span><p>${b}</p></div>`).join('');

let cur='solo',q=1,view=0;
const VIEWS=[p=>BLUE('m'+p.id,p.lbl),p=>`<rect width="520" height="400" fill="#f3f4f8"/><g transform="translate(26 20) scale(.9)">${BOX('w'+p.id,p.lbl)}</g>`,()=>`<rect width="520" height="400" fill="#f3f4f8"/><g transform="translate(60 20) scale(.72)"><rect x="150" y="70" width="70" height="230" rx="18" fill="#d7f3f7" stroke="${INK}" stroke-width="3"/><rect x="167" y="44" width="36" height="30" rx="5" fill="${INK}"/><rect x="150" y="150" width="70" height="56" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="185" y="184" font-family="Figtree" font-weight="800" font-size="14" text-anchor="middle" fill="${INK}">WATER</text><rect x="250" y="130" width="70" height="170" rx="6" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="250" y="130" width="70" height="26" rx="5" fill="#ffd84d" stroke="${INK}" stroke-width="3"/><text x="285" y="225" font-family="Figtree" font-weight="800" font-size="15" text-anchor="middle" fill="#2340ff" transform="rotate(-90 285 220)">DEXTRO</text><rect x="345" y="180" width="60" height="120" rx="14" fill="#2a2d45" stroke="${INK}" stroke-width="3"/><rect x="355" y="196" width="40" height="22" rx="3" fill="#b5f28a"/><rect x="80" y="250" width="56" height="50" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="80" y="250" width="16" height="50" fill="#d62828"/><path d="M60 330 h400" stroke="#c3c5d6" stroke-width="3"/></g>`];
const render=()=>{const p=P[cur];
 $('pname').textContent=p.name;$('crumb').textContent=p.name;
 $('pprice').innerHTML=eur(p.price)+(p.was?`<s>${eur(p.was)}</s>`:'')+(p.n>1?`<span class="pp">${eur(p.price/p.n)} per doos</span>`:'');
 $('pship').textContent=p.price>=25?'Gratis verzending':'Verzending €4,95';
 $('vars').innerHTML=PACKS.map(v=>`<button data-v="${v.id}" aria-pressed="${v.id===cur}">${v.short}<small>${v.per} · ${eur(v.price)}</small></button>`).join('');
 $('incl').innerHTML=p.incl.map(i=>`<li>${i}</li>`).join('');
 $('gmain').innerHTML=`<svg viewBox="0 0 520 400" preserveAspectRatio="xMidYMid slice">${VIEWS[view](p)}</svg>`;
 $('thumbs').innerHTML=VIEWS.map((f,i)=>`<button data-g="${i}" aria-pressed="${i===view}" aria-label="Afbeelding ${i+1}"><svg viewBox="0 0 520 400" preserveAspectRatio="xMidYMid slice">${f(p).replace(/id="(\w)(m|w)/g,'id="$1$2x').replace(/url\(#(\w)(m|w)/g,'url(#$1$2x')}</svg></button>`).join('');
 $('q').textContent=q;$('mbt').textContent=p.name+' · '+eur(p.price)};
render();
const goProduct=id=>{log('Product bekeken',P[id].name);track('view_item',{currency:'EUR',value:P[id].price,items:[gaItem(id,1)]});cur=id;q=1;view=0;render();$('product').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b){e.preventDefault();goProduct(b.dataset.pick)}
 const k=e.target.closest('[data-quick]');if(k){addToCart(k.dataset.quick,1)}});
$('vars').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b){cur=b.dataset.v;render();log('Pakket gekozen',P[cur].name)}});
$('thumbs').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){view=+b.dataset.g;render()}});
$('inc').onclick=()=>{q=Math.min(20,q+1);$('q').textContent=q;log('Aantal',q)};
$('dec').onclick=()=>{q=Math.max(1,q-1);$('q').textContent=q;log('Aantal',q)};

const CMP=[['Aantal dozen',p=>String(p.n)],['Alcoholtester',p=>p.id==='solo'?'Wegwerp':p.id==='duo'?'1 digitaal':'2 digitaal'],['Extra fles water',p=>p.id==='solo'?'—':'Ja'],['Prijs',p=>eur(p.price)],['Prijs per doos',p=>eur(p.price/p.n)],['Verzending',p=>p.price>=25?'Gratis':eur(4.95)]];
$('cmpb').innerHTML=CMP.map(([l,f])=>`<tr><td>${l}</td>${PACKS.map(p=>`<td${p.id==='duo'?' class="hl"':''}>${f(p)}</td>`).join('')}</tr>`).join('');

const eta=()=>{const d=new Date(),day=d.getDay(),h=d.getHours();
 if(day>=1&&day<=5&&h<22){const m=(22-h)*60-d.getMinutes();$('eta').innerHTML=`Bestel binnen <b>${Math.floor(m/60)} uur ${m%60} min</b>, ${day===5?'maandag':'morgen'} in huis`}
 else $('eta').textContent='Op werkdagen voor 22:00 besteld, morgen in huis'};
eta();setInterval(eta,60000);

const FAQ=[['Hoe snel wordt mijn Drunkbox bezorgd?','Bestel je op een werkdag voor 22:00, dan ligt hij de volgende werkdag in huis. Je krijgt een track-and-trace-code per e-mail.'],['Wat kost verzending?','Bestellingen vanaf €25 versturen we gratis. Daaronder betaal je €4,95.'],['Mag ik bestellen als ik onder de 18 ben?','Nee. Drunkbox is alleen voor volwassenen. Bij de bezorging kan om je ID gevraagd worden.'],['Zegt de tester of ik nog mag rijden?','Nee. Het is een indicatie, geen officiële meting. Heb je gedronken, laat de auto dan staan.'],['Kan ik een doos als cadeau sturen?','Ja. Vul bij het afrekenen het adres van de ontvanger in. Er staat geen prijs op de pakbon.'],['Hoe werkt retourneren?','Ongeopende dozen kun je binnen 14 dagen terugsturen. Medicijnen en geopende verpakkingen nemen we niet retour.']];
$('faqs').innerHTML=FAQ.map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('');

const burger=$('burger');burger.onclick=()=>{const o=$('menu').classList.toggle('open');burger.setAttribute('aria-expanded',o)};
$('menu').addEventListener('click',e=>{if(e.target.closest('a')){$('menu').classList.remove('open');burger.setAttribute('aria-expanded',false)}});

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

let cart={};try{cart=JSON.parse(store.get('db_cart')||'{}')||{}}catch(e){}
const save=()=>{if(Object.keys(cart).length)store.set('db_cart',JSON.stringify(cart),30);else store.del('db_cart')};
const drawer=$('drawer'),scrim=$('scrim'),body=$('dbody'),foot=$('dfoot');let mode='cart';
const count=()=>Object.entries(cart).reduce((a,[k,n])=>a+(P[k]?n:0),0);
const sub=()=>Object.entries(cart).reduce((a,[k,n])=>a+(P[k]?P[k].price*n:0),0);
const open=on=>{drawer.classList.toggle('on',on);scrim.classList.toggle('on',on);drawer.setAttribute('aria-hidden',!on);if(on)$('closeCart').focus()};
const addToCart=(id,n)=>{log('In winkelwagen',n+'× '+P[id].name);track('add_to_cart',{currency:'EUR',value:P[id].price*n,items:[gaItem(id,n)]});cart[id]=(cart[id]||0)+n;save();mode='cart';renderCart();open(true)};
const renderCart=()=>{const c=count();$('cnt').textContent=c;$('cnt').dataset.n=c;const s=sub(),ship=s>=25||!s?0:4.95;
 if(mode==='done'){$('dtitle').textContent='Bestelling geplaatst';body.innerHTML='<div class="done"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M7 12l3.5 3.5L17 9"/></svg><h3>Bedankt voor je bestelling</h3><p style="color:var(--mute)">Dit was een demo, er is niets betaald of verstuurd.</p></div>';foot.innerHTML='<button class="btn" id="again">Verder winkelen</button>';return}
 if(!c){$('dtitle').textContent='Winkelwagen';body.innerHTML='<div class="empty"><p>Je winkelwagen is leeg.</p></div>';foot.innerHTML='<button class="btn" id="again">Bekijk de boxen</button>';return}
 if(mode==='checkout'){$('dtitle').textContent='Afrekenen';
  body.innerHTML=`<div class="steps"><span>Winkelwagen</span>›<b>Gegevens en betalen</b>›<span>Klaar</span></div><form class="co" id="co" novalidate>
  <label>Naam<input type="text" name="n" required autocomplete="name"></label><label>E-mail<input type="email" name="e" required autocomplete="email"></label>
  <label>Straat en huisnummer<input type="text" name="a" required autocomplete="street-address"></label><label>Postcode en plaats<input type="text" name="p" required autocomplete="postal-code"></label>
  <div class="lab" style="margin:6px 0 0">Betaalmethode</div><div class="pm">${['iDEAL','Bancontact','Creditcard','PayPal','Klarna, achteraf betalen'].map((m,i)=>`<label><input type="radio" name="pm" value="${m}"${i?'':' checked'}>${m}</label>`).join('')}</div>
  <label class="chk"><input type="checkbox" name="age" required><span>Ik ben 18 jaar of ouder</span></label><p class="note" id="err" role="alert"></p></form>`;
  foot.innerHTML=`<div class="tot big"><span>Totaal</span><span>${eur(s+ship)}</span></div><button class="btn" form="co" type="submit">Bestelling plaatsen</button><button class="btn ghost" id="back">Terug naar winkelwagen</button><p class="note">Demo: er wordt niets betaald.</p>`;return}
 $('dtitle').textContent=`Winkelwagen (${c})`;
 const left=Math.max(0,25-s);
 body.innerHTML=`<div class="free">${left?`Nog <b>${eur(left)}</b> tot gratis verzending`:'<b>Je bestelling wordt gratis verzonden</b>'}<div class="bar"><i style="width:${Math.min(100,s/25*100)}%"></i></div></div>`+
  Object.entries(cart).filter(([k])=>P[k]).map(([k,n])=>`<div class="row"><div class="th"><svg viewBox="60 90 400 280">${BOX('c'+k,'')}</svg></div><b>${P[k].name}</b><b style="white-space:nowrap">${eur(P[k].price*n)}</b><div style="display:flex;gap:14px;align-items:center"><div class="qty"><button data-cd="${k}" aria-label="Minder">−</button><output>${n}</output><button data-ci="${k}" aria-label="Meer">+</button></div><button class="rm" data-rm="${k}">Verwijder</button></div></div>`).join('');
 foot.innerHTML=`<div class="tot"><span>Subtotaal</span><span>${eur(s)}</span></div><div class="tot"><span>Verzending</span><span>${ship?eur(ship):'Gratis'}</span></div><div class="tot big"><span>Totaal</span><span>${eur(s+ship)}</span></div><span class="note">Inclusief btw</span><button class="btn" id="toCo">Verder naar afrekenen</button>`};
renderCart();
$('add').onclick=()=>{const n=q;q=1;render();addToCart(cur,n)};
$('madd').onclick=()=>$('add').click();
$('openCart').onclick=()=>{log('Winkelwagen geopend');if(mode==='done')mode='cart';renderCart();open(true)};
$('closeCart').onclick=()=>open(false);scrim.onclick=()=>open(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
drawer.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.ci){log('Aantal omhoog',P[b.dataset.ci].name);cart[b.dataset.ci]++;save();renderCart()}
 if(b.dataset.cd){log('Aantal omlaag',P[b.dataset.cd].name);cart[b.dataset.cd]--;if(cart[b.dataset.cd]<1)delete cart[b.dataset.cd];save();renderCart()}
 if(b.dataset.rm){log('Verwijderd uit winkelwagen',P[b.dataset.rm].name);delete cart[b.dataset.rm];save();renderCart()}
 if(b.id==='toCo'){log('Naar afrekenen',eur(sub()));track('begin_checkout',{currency:'EUR',value:sub(),items:Object.entries(cart).filter(([k])=>P[k]).map(([k,n])=>gaItem(k,n))});mode='checkout';renderCart()}
 if(b.id==='back'){mode='cart';renderCart()}
 if(b.id==='again'){mode='cart';renderCart();open(false);$('boxen').scrollIntoView()}});
drawer.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 const bad=[...f.elements].find(x=>x.required&&(x.type==='checkbox'?!x.checked:!x.value.trim()||(x.type==='email'&&!/^\S+@\S+\.\S+$/.test(x.value))));
 if(bad){log('Afrekenformulier niet compleet');$('err').textContent=bad.type==='checkbox'?'Je moet 18+ zijn om te bestellen.':'Vul alle velden goed in.';bad.focus();return}
 log('Demo-bestelling geplaatst',{totaal:eur(sub()),betaalmethode:(f.elements.pm||{}).value});track('purchase',{transaction_id:'demo-'+Date.now(),currency:'EUR',value:sub(),items:Object.entries(cart).filter(([k])=>P[k]).map(([k,n])=>gaItem(k,n))});cart={};save();mode='done';renderCart()});
try{const io=new IntersectionObserver(([en])=>{$('mbar').classList.toggle('on',!en.isIntersecting&&en.boundingClientRect.top<0)});io.observe($('add'))}catch(e){}
$('nl').addEventListener('submit',e=>{e.preventDefault();const v=$('nlm').value.trim(),ok=/^\S+@\S+\.\S+$/.test(v);log('Nieuwsbrief',ok?'aangemeld':'ongeldig e-mailadres');$('nlmsg').textContent=ok?'Bedankt! Je bent ingeschreven (demo, er wordt niets verstuurd).':'Vul een geldig e-mailadres in.';if(ok)$('nlm').value=''});
log('Pagina geladen',{winkelwagen:count()+' items',cookiekeuze:consent?'opgeslagen':'nog niet gekozen'});
