const glow = document.querySelector('.cursor-glow');
let mx=innerWidth/2,my=innerHeight/2,gx=mx,gy=my;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
function cursorLoop(){
 gx+=(mx-gx)*.12; gy+=(my-gy)*.12;
 if(glow){glow.style.left=gx+'px';glow.style.top=gy+'px'}
 requestAnimationFrame(cursorLoop)
} cursorLoop();

const progress=document.querySelector('.scroll-progress span');
addEventListener('scroll',()=>{
 const max=document.documentElement.scrollHeight-innerHeight;
 if(progress) progress.style.width=(max?scrollY/max*100:0)+'%';
 const heroBg=document.querySelector('[data-parallax]');
 if(heroBg && scrollY<innerHeight*1.2) heroBg.style.transform=`scale(1.06) translateY(${scrollY*.10}px)`;
},{passive:true});

document.querySelectorAll('.tilt').forEach(card=>{
 card.addEventListener('pointermove',e=>{
  if(innerWidth<=800)return;
  const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  card.style.transform=`perspective(900px) rotateX(${-y*5}deg) rotateY(${x*6}deg) translateY(-3px)`;
  card.style.boxShadow=`${-x*18}px ${-y*18}px 45px rgba(0,0,0,.35)`;
 });
 card.addEventListener('pointerleave',()=>{card.style.transform='';card.style.boxShadow=''});
});

document.querySelectorAll('.magnetic').forEach(el=>{
 el.addEventListener('pointermove',e=>{
  if(innerWidth<=800)return;
  const r=el.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
  el.style.transform=`translate(${x*.10}px,${y*.10}px)`;
 });
 el.addEventListener('pointerleave',()=>el.style.transform='');
});

const lightbox=document.querySelector('.lightbox'), img=lightbox.querySelector('img'), title=lightbox.querySelector('.lightbox-title');
const cards=[...document.querySelectorAll('.photo-card')]; let current=0;
function show(i){
 current=(i+cards.length)%cards.length;
 img.src=cards[current].dataset.image; img.alt=cards[current].dataset.title; title.textContent=cards[current].dataset.title;
}
cards.forEach((card,i)=>card.addEventListener('click',()=>{
 current=i;show(current);lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}));
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow=''}
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
lightbox.querySelector('.lightbox-prev').addEventListener('click',e=>{e.stopPropagation();show(current-1)});
lightbox.querySelector('.lightbox-next').addEventListener('click',e=>{e.stopPropagation();show(current+1)});
addEventListener('keydown',e=>{
 if(e.key==='Escape')closeLightbox();
 if(lightbox.classList.contains('open')&&e.key==='ArrowLeft')show(current-1);
 if(lightbox.classList.contains('open')&&e.key==='ArrowRight')show(current+1);
});
let touchX=null;
lightbox.addEventListener('touchstart',e=>touchX=e.touches[0].clientX,{passive:true});
lightbox.addEventListener('touchend',e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>45)show(current+(dx<0?1:-1));touchX=null},{passive:true});

const revealObserver=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{
  if(entry.isIntersecting){
   entry.target.animate([{opacity:0,transform:'translateY(35px)'},{opacity:1,transform:'translateY(0)'}],{duration:850,easing:'cubic-bezier(.2,.7,.2,1)',fill:'forwards'});
   revealObserver.unobserve(entry.target);
  }
 });
},{threshold:.12});
document.querySelectorAll('.section > *, .stats-strip, .quote-content').forEach(el=>revealObserver.observe(el));

const timeEl=document.querySelector('#local-time');
const dateEl=document.querySelector('#local-date');
const messageEl=document.querySelector('#now-message');
const atmosphereEl=document.querySelector('#atmosphere');
const symbolEl=document.querySelector('#weather-symbol');
const orb=document.querySelector('#sun-orb');

function updateAtmosphere(){
 const d=new Date(), h=d.getHours(), m=d.getMinutes();
 const pad=n=>String(n).padStart(2,'0');
 if(timeEl) timeEl.textContent=`${pad(h)}:${pad(m)}`;
 if(dateEl) dateEl.textContent=d.toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 let msg,atm,sym,gradient,shadow;
 if(h>=5&&h<11){
   atm='Тихое утро'; sym='☼'; msg='Деревня просыпается. Свет становится мягче, а день только начинается.';
   gradient='radial-gradient(circle at 50% 47%,rgba(244,196,119,.22),transparent 34%),linear-gradient(180deg,#161a1d,#090b0d)';
   shadow='0 0 80px rgba(244,196,119,.42)';
 }else if(h>=11&&h<17){
   atm='Ясный день'; sym='✦'; msg='Самое светлое время дня. Приречное выглядит совсем иначе под высоким солнцем.';
   gradient='radial-gradient(circle at 50% 42%,rgba(255,225,159,.25),transparent 34%),linear-gradient(180deg,#181a1a,#090b0d)';
   shadow='0 0 95px rgba(255,210,125,.42)';
 }else if(h>=17&&h<22){
   atm='Золотой вечер'; sym='◒'; msg='То самое время, когда небо становится главным героем.';
   gradient='radial-gradient(circle at 50% 48%,rgba(233,145,72,.2),transparent 34%),linear-gradient(180deg,#171316,#090b0d)';
   shadow='0 0 90px rgba(233,145,72,.48)';
 }else{
   atm='Тихая ночь'; sym='☾'; msg='Улицы затихают, а над деревней остаётся только ночное небо.';
   gradient='radial-gradient(circle at 50% 47%,rgba(105,135,190,.14),transparent 34%),linear-gradient(180deg,#0b1019,#07090c)';
   shadow='0 0 75px rgba(105,135,190,.32)';
 }
 if(atmosphereEl) atmosphereEl.textContent=atm;
 if(symbolEl) symbolEl.textContent=sym;
 if(messageEl) messageEl.textContent=msg;
 const section=document.querySelector('.now-orb');
 if(section) section.style.background=gradient;
 if(orb) orb.style.boxShadow=shadow;
}
updateAtmosphere(); setInterval(updateAtmosphere,30000);

// Interactive "Приречное сейчас": the central orb reacts to pointer proximity.
const nowOrb=document.querySelector('.now-orb');
if(nowOrb){
 nowOrb.addEventListener('pointerenter',()=>nowOrb.classList.add('is-active'));
 nowOrb.addEventListener('pointerleave',()=>nowOrb.classList.remove('is-active'));
 nowOrb.addEventListener('pointermove',e=>{
   if(innerWidth<=800)return;
   const r=nowOrb.getBoundingClientRect();
   const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
   const sun=nowOrb.querySelector('.sun-orb');
   if(sun) sun.style.transform=`translate3d(${x*28}px,${y*22}px,120px) scale(1.48) rotate(${x*25}deg)`;
 });
}
// Interactive schematic map.
const mapCard=document.querySelector('#map-card');
document.querySelectorAll('.map-pin').forEach(pin=>{
 const activate=()=>{
  document.querySelectorAll('.map-pin').forEach(p=>p.classList.remove('active'));
  pin.classList.add('active');
  if(mapCard) mapCard.innerHTML=`<b>${pin.dataset.place}</b><p>${pin.dataset.desc}</p>`;
 };
 pin.addEventListener('mouseenter',activate);
 pin.addEventListener('focus',activate);
 pin.addEventListener('click',activate);
});

// V5: the central orb becomes a sun or moon and the sky section follows the same time.
function updateSkyTheme(){
 const d=new Date(),h=d.getHours();
 const orb=document.querySelector('#sun-orb'), card=document.querySelector('#sky-card');
 const title=document.querySelector('#sky-title'), text=document.querySelector('#sky-text'), status=document.querySelector('#sky-status');
 if(!orb||!card)return;
 orb.classList.remove('moon-mode');
 card.classList.remove('night','dawn','day','evening');
 if(h>=5&&h<9){
   card.classList.add('dawn'); status.textContent='УТРО';
   title.textContent='Деревня просыпается вместе со светом.';
   text.textContent='Небо постепенно светлеет, и знакомые улицы получают первые тёплые оттенки.';
 }else if(h>=9&&h<17){
   card.classList.add('day'); status.textContent='ДЕНЬ';
   title.textContent='Светлый день в Приречном.';
   text.textContent='Самое ясное время суток. Солнце высоко, а деревня живёт своим обычным ритмом.';
 }else if(h>=17&&h<22){
   card.classList.add('evening'); status.textContent='ВЕЧЕР';
   title.textContent='Золотой час начинается.';
   text.textContent='Свет становится мягким, небо меняет цвет, и именно сейчас хочется просто смотреть вверх.';
 }else{
   card.classList.add('night'); orb.classList.add('moon-mode'); status.textContent='НОЧЬ';
   title.textContent='Над Приречным загораются звёзды.';
   text.textContent='Сайт становится тише: холодное свечение луны, тёмный горизонт и немного ночной атмосферы.';
 }
}
updateSkyTheme(); setInterval(updateSkyTheme,30000);

// V6/V7 interactive village walk.
const tourResult=document.querySelector('#tour-result');
const tourCards=document.querySelectorAll('.tour-card');
function activateTour(card){
  tourCards.forEach(c=>c.classList.remove('active'));
  card.classList.add('active');
  if(tourResult) tourResult.innerHTML=`<b>${card.dataset.tour}</b><span>${card.dataset.tourtext}</span>`;
  markFound('tour');
}
tourCards.forEach(card=>{
  card.addEventListener('mouseenter',()=>activateTour(card));
  card.addEventListener('focus',()=>activateTour(card));
  card.addEventListener('click',()=>activateTour(card));
  card.addEventListener('touchstart',()=>activateTour(card),{passive:true});
});


// V8 exploration progress.
const achievements={photo:false,tour:false,map:false,sky:false,secret:false};
let saved={};
try{saved=JSON.parse(localStorage.getItem('prirechnoe-achievements')||'{}')}catch(e){}
Object.keys(achievements).forEach(k=>achievements[k]=!!saved[k]);

function updateExplore(){
 const keys=Object.keys(achievements);
 const found=keys.filter(k=>achievements[k]).length;
 const pct=Math.round(found/keys.length*100);
 const n=document.querySelector('#explore-percent');
 const bar=document.querySelector('#explore-bar');
 const text=document.querySelector('#explore-text');
 if(n)n.textContent=pct;
 if(bar)bar.style.width=pct+'%';
 if(text)text.textContent=pct===100
   ? 'Ты исследовал Приречное на 100%. Все секреты найдены.'
   : `Исследовано ${found} из ${keys.length}. Исследуй сайт дальше — здесь есть секреты.`;
 document.querySelectorAll('.explore-badge').forEach(b=>{
   b.classList.toggle('found',!!achievements[b.dataset.achievement]);
 });
}

function showSecretToast(){
 const toast=document.querySelector('#secret-toast');
 if(!toast)return;
 toast.classList.add('show');
 clearTimeout(window.secretToastTimer);
 window.secretToastTimer=setTimeout(()=>toast.classList.remove('show'),4500);
}

function markFound(key){
 if(!achievements[key]){
   achievements[key]=true;
   try{localStorage.setItem('prirechnoe-achievements',JSON.stringify(achievements))}catch(e){}
   if(key==='secret')showSecretToast();
 }
 updateExplore();
}

document.querySelectorAll('.photo-card').forEach(c=>c.addEventListener('click',()=>markFound('photo')));
document.querySelectorAll('.map-pin').forEach(p=>{
 p.addEventListener('mouseenter',()=>markFound('map'));
 p.addEventListener('click',()=>markFound('map'));
});
document.querySelector('#sky-card')?.addEventListener('mouseenter',()=>markFound('sky'));
document.querySelectorAll('.tour-card').forEach(c=>c.addEventListener('click',()=>markFound('tour')));

// Secret word: type PRIRECHNOE anywhere on the page.
let secretBuffer='';
addEventListener('keydown',e=>{
 if(e.key.length===1){
   secretBuffer=(secretBuffer+e.key.toLowerCase()).slice(-20);
   if(secretBuffer.includes('prirechnoe')){
     markFound('secret');
     secretBuffer='';
   }
 }
});
updateExplore();
