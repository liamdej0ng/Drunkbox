// Per pagina: alleen uitvoeren wat op die pagina staat
if(has('box'))$('box').innerHTML=BOX('h','SOLO · 1 DOOS');
if(has('grid'))$('grid').innerHTML=PACKS.map(p=>`<article class="card"><button class="img" data-pick="${p.id}" aria-label="Bekijk ${p.name}">${p.badge?`<span class="lbl">${p.badge}</span>`:''}<svg viewBox="40 80 440 300">${BOX('g'+p.id,p.lbl)}</svg></button>
 <div class="bd"><h3>${p.name}</h3><div class="sub">${p.sub}</div><div class="stock">Op voorraad</div>
 <div class="pr">${eur(p.price)}${p.was?`<s>${eur(p.was)}</s>`:''}${p.n>1?`<span class="pp">${eur(p.price/p.n)} per doos</span>`:''}</div>
 <div class="row2"><button class="btn ghost" data-pick="${p.id}">Bekijk</button><button class="btn" data-quick="${p.id}" aria-label="${p.name} in winkelwagen"><svg class="i" viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9z"/><path d="M12 11v6M9 14h6"/></svg></button></div></div></article>`).join('');
if(has('list'))$('list').innerHTML=ITEMS.map(([k,a,b,c])=>`<div class="li"><div class="n"><svg class="i" viewBox="0 0 24 24">${IC[k]}</svg></div><h3>${a}</h3><span>${c}</span><p>${b}</p>${has('inhoudpage')?`<p class="tip"><b>Tip:</b> ${TIPS[k]}</p>`:''}</div>`).join('');
if(has('moments'))$('moments').innerHTML=MOMENTS.map(([id,t,s])=>`<a class="mo" href="boxen.html#${id}" data-pick="${id}"><b>${t}</b><span>${s}</span><em>${P[id].name} · ${eur(P[id].price)}</em></a>`).join('');

// Productpagina (boxen.html)
let cur='solo',q=1,view=0;
const fromHash=()=>{const h=location.hash.slice(1);if(P[h]){cur=h;q=1;view=0;return true}return false};
const render=()=>{const p=P[cur];
 $('pname').textContent=p.name;$('crumb').textContent=p.name;
 $('pprice').innerHTML=eur(p.price)+(p.was?`<s>${eur(p.was)}</s>`:'')+(p.n>1?`<span class="pp">${eur(p.price/p.n)} per doos</span>`:'');
 $('pship').textContent=p.n<6?'Gratis verzending · past door je brievenbus':'Gratis verzending';
 $('vars').innerHTML=PACKS.map(v=>`<button data-v="${v.id}" aria-pressed="${v.id===cur}">${v.short}<small>${v.per} · ${eur(v.price)}</small></button>`).join('');
 $('incl').innerHTML=p.incl.map(i=>`<li>${i}</li>`).join('');
 $('gmain').innerHTML=`<svg viewBox="0 0 520 400" preserveAspectRatio="xMidYMid slice">${VIEWS[view](p)}</svg>`;
 $('thumbs').innerHTML=VIEWS.map((f,i)=>`<button data-g="${i}" aria-pressed="${i===view}" aria-label="Afbeelding ${i+1}"><svg viewBox="0 0 520 400" preserveAspectRatio="xMidYMid slice">${f(p).replace(/id="(\w)(m|w)/g,'id="$1$2x').replace(/url\(#(\w)(m|w)/g,'url(#$1$2x')}</svg></button>`).join('');
 $('q').textContent=q;$('mbt').textContent=p.name+' · '+eur(p.price)};
if(has('pname')){fromHash();render();
 window.addEventListener('hashchange',()=>{if(fromHash()){render();log('Product bekeken',P[cur].name)}});
 $('vars').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b){cur=b.dataset.v;history.replaceState(null,'','#'+cur);render();log('Pakket gekozen',P[cur].name)}});
 $('thumbs').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){view=+b.dataset.g;render()}});
 $('inc').onclick=()=>{q=Math.min(20,q+1);$('q').textContent=q;log('Aantal',q)};
 $('dec').onclick=()=>{q=Math.max(1,q-1);$('q').textContent=q;log('Aantal',q)};
 $('add').onclick=()=>{const n=q;q=1;render();addToCart(cur,n)};
 $('madd').onclick=()=>$('add').click();
 try{const io=new IntersectionObserver(([en])=>{$('mbar').classList.toggle('on',!en.isIntersecting&&en.boundingClientRect.top<0)});io.observe($('add'))}catch(e){}
}
const goProduct=id=>{log('Product bekeken',P[id].name);track('view_item',{currency:'EUR',value:P[id].price,items:[gaItem(id,1)]});
 if(!has('pname')){location.href='boxen.html#'+id;return}
 cur=id;q=1;view=0;history.replaceState(null,'','#'+id);render();$('product').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b){e.preventDefault();goProduct(b.dataset.pick)}
 const k=e.target.closest('[data-quick]');if(k){addToCart(k.dataset.quick,1)}});

if(has('cmpb'))$('cmpb').innerHTML=CMP.map(([l,f])=>`<tr><td>${l}</td>${PACKS.map(p=>`<td${p.id==='duo'?' class="hl"':''}>${f(p)}</td>`).join('')}</tr>`).join('');
if(has('eta')){const eta=()=>{const d=new Date(),day=d.getDay(),h=d.getHours();
 if(day>=1&&day<=5&&h<22){const m=(22-h)*60-d.getMinutes();$('eta').innerHTML=`Bestel binnen <b>${Math.floor(m/60)} uur ${m%60} min</b>, ${day===5?'maandag':'morgen'} in huis`}
 else $('eta').textContent='Op werkdagen voor 22:00 besteld, morgen in huis'};
eta();setInterval(eta,60000)}
if(has('faqs')){const cats=[...new Set(FAQ.map(f=>f[0]))];
 const draw=t=>{t=(t||'').toLowerCase().trim();let n=0;
  $('faqs').innerHTML=cats.map(c=>{const r=FAQ.filter(f=>f[0]===c&&(!t||(f[1]+' '+f[2]).toLowerCase().includes(t)));n+=r.length;return r.length?`<h3 class="fc">${c}</h3>`+r.map(([,a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join(''):''}).join('')||'<p class="empty">Geen vragen gevonden. Stel je vraag via het contactformulier.</p>';return n};
 draw();if(has('fsearch')){let tm;$('fsearch').addEventListener('input',e=>{const n=draw(e.target.value);clearTimeout(tm);tm=setTimeout(()=>log('FAQ gezocht',n+' resultaten'),600)})}}

// Box-kiezer (vergelijken.html)
if(has('picker')){const ans={p:null,w:null};
 const W={uit:'na een avond uit',fest:'op festival',huis:'na een huisfeest'};
 $('picker').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const [k,v]=b.dataset.a.split(':');ans[k]=v;
  b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  if(ans.p&&ans.w){const id=ans.p==='1'?'solo':ans.p==='2'?'duo':'party',pk=P[id];
   $('advies').innerHTML=`<div class="adv"><div><small>Ons advies</small><b>${pk.name}</b><span>${pk.per} · ${eur(pk.price)}${pk.n>1?' · '+eur(pk.price/pk.n)+' per doos':''}, ideaal ${W[ans.w]}.</span></div><a class="btn" href="boxen.html#${id}" data-pick="${id}">Bekijk ${pk.short}</a></div>`;
   log('Box-kiezer advies',pk.name)}})}

// Contactformulier (klantenservice.html), demo: verstuurt niets
if(has('cform'))$('cform').addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 const bad=[...f.elements].find(x=>x.required&&(!x.value.trim()||(x.type==='email'&&!/^\S+@\S+\.\S+$/.test(x.value))));
 if(bad){$('cmsg').textContent='Vul alle velden goed in.';bad.focus();return}
 log('Contactformulier verstuurd (demo)',f.elements.onderwerp.value);
 f.reset();$('cmsg').textContent='Bedankt! We reageren binnen 24 uur op werkdagen. (Demo: er is niets verstuurd.)'});;

// Menu (mobiel)
const burger=$('burger');burger.onclick=()=>{const o=$('menu').classList.toggle('open');burger.setAttribute('aria-expanded',o)};
$('menu').addEventListener('click',e=>{if(e.target.closest('a')){$('menu').classList.remove('open');burger.setAttribute('aria-expanded',false)}});

// Nieuwsbrief
$('nl').addEventListener('submit',e=>{e.preventDefault();const v=$('nlm').value.trim(),ok=/^\S+@\S+\.\S+$/.test(v);log('Nieuwsbrief',ok?'aangemeld':'ongeldig e-mailadres');$('nlmsg').textContent=ok?'Bedankt! Je bent ingeschreven (demo, er wordt niets verstuurd).':'Vul een geldig e-mailadres in.';if(ok)$('nlm').value=''});

log('Pagina geladen',{pagina:document.title,winkelwagen:count()+' items',cookiekeuze:consent?'opgeslagen':'nog niet gekozen'}); 
