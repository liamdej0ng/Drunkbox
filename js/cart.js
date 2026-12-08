// Winkelwagen en (demo-)afrekenen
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
$('openCart').onclick=()=>{log('Winkelwagen geopend');if(mode==='done')mode='cart';renderCart();open(true)};
$('closeCart').onclick=()=>open(false);scrim.onclick=()=>open(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
drawer.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.ci){log('Aantal omhoog',P[b.dataset.ci].name);cart[b.dataset.ci]++;save();renderCart()}
 if(b.dataset.cd){log('Aantal omlaag',P[b.dataset.cd].name);cart[b.dataset.cd]--;if(cart[b.dataset.cd]<1)delete cart[b.dataset.cd];save();renderCart()}
 if(b.dataset.rm){log('Verwijderd uit winkelwagen',P[b.dataset.rm].name);delete cart[b.dataset.rm];save();renderCart()}
 if(b.id==='toCo'){log('Naar afrekenen',eur(sub()));track('begin_checkout',{currency:'EUR',value:sub(),items:Object.entries(cart).filter(([k])=>P[k]).map(([k,n])=>gaItem(k,n))});mode='checkout';renderCart()}
 if(b.id==='back'){mode='cart';renderCart()}
 if(b.id==='again'){mode='cart';renderCart();open(false);if(has('grid'))$('grid').scrollIntoView();else location.href='boxen.html'}});
drawer.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 const bad=[...f.elements].find(x=>x.required&&(x.type==='checkbox'?!x.checked:!x.value.trim()||(x.type==='email'&&!/^\S+@\S+\.\S+$/.test(x.value))));
 if(bad){log('Afrekenformulier niet compleet');$('err').textContent=bad.type==='checkbox'?'Je moet 18+ zijn om te bestellen.':'Vul alle velden goed in.';bad.focus();return}
 log('Demo-bestelling geplaatst',{totaal:eur(sub()),betaalmethode:(f.elements.pm||{}).value});track('purchase',{transaction_id:'demo-'+Date.now(),currency:'EUR',value:sub(),items:Object.entries(cart).filter(([k])=>P[k]).map(([k,n])=>gaItem(k,n))});cart={};save();mode='done';renderCart()});
