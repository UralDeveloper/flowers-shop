const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const fmt = n => n.toLocaleString('ru-RU') + ' ₽';

/* ---------- иконки ---------- */
const P = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  heart:'<path d="M12 20s-7-4.6-9-9.2C1.8 7.4 4 4.5 7 4.5c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3 0 5.2 2.9 4 6.3-2 4.6-9 9.2-9 9.2z"/>',
  bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  leaf:'<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19c3-5 6-8 10-10"/>',
  play:'<path d="M8 5v14l11-7z" fill="currentColor"/>',
  truck:'<path d="M2 6h11v10H2zM13 10h4l3 3v3h-7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  card:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  ring:'<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="m8 5 1.5-2 1.5 2-1.5 2z"/>',
  gift:'<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M12 9v12M3 13h18M12 9c-3-5-7-3-5 0M12 9c3-5 7-3 5 0"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.8 6.600 19.800l1.1-6.1L3.200 9.4l6.1-.8z"/>',
  cap:'<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11.5V16c3 3 9 3 12 0v-4.5"/>',
  plus:'<path d="M12 4v16M4 12h16"/>',
  home:'<path d="M3 11 12 3l9 8v10H3z"/><path d="M10 21v-6h4v6"/>'
};
const ico = n => `<svg viewBox="0 0 24 24">${P[n]}</svg>`;
const fillIcons = (root=document) => root.querySelectorAll('[data-ico]').forEach(el => { if(!el.firstChild) el.innerHTML = ico(el.dataset.ico); });

/* ---------- данные (в WooCommerce — товары и категории) ---------- */
const PRODUCTS = [
  {id:1,name:'Тёмная зелень',cat:'Авторские',old:5600,price:4800,r:4.9,n:48,pal:['#2f5a3f','#8fae6a','#c9a27a'],badge:'-15%'},
  {id:2,name:'Пудровое облако',cat:'Нежные',old:null,price:6200,r:4.8,n:31,pal:['#f1c9c4','#e8a0a6','#9db89a']},
  {id:3,name:'Лесной рассвет',cat:'Авторские',old:6400,price:5400,r:5.0,n:22,pal:['#7a9fb5','#d9b3c6','#5d8a5b'],badge:'-15%'},
  {id:4,name:'Золотой август',cat:'Яркие',old:null,price:3900,r:4.7,n:64,pal:['#f0b429','#d9722b','#5d7a3a']},
  {id:5,name:'Белая классика',cat:'Свадьба',old:8200,price:7500,r:4.9,n:57,pal:['#fbfaf5','#e6e1d3','#8fae8b'],badge:'-10%'},
  {id:6,name:'Малиновый вечер',cat:'Яркие',old:null,price:6800,r:4.8,n:19,pal:['#b5264f','#e0577a','#6a8a4f']},
  {id:7,name:'Нежное «спасибо»',cat:'Нежные',old:3400,price:2900,r:4.9,n:73,pal:['#f4d35e','#f7e9c8','#7fae6b'],badge:'-15%'},
  {id:8,name:'Букет невесты',cat:'Свадьба',old:null,price:9500,r:5.0,n:12,pal:['#f5eee6','#d8b4a0','#86a37a']},
  {id:9,name:'Корзина «Лето»',cat:'Яркие',old:5200,price:4200,r:4.6,n:27,pal:['#e8743b','#f2c14e','#6a994e'],badge:'-20%'},
  {id:10,name:'Лавандовый сон',cat:'Нежные',old:null,price:4600,r:4.9,n:35,pal:['#8e7cc3','#c9b8e8','#7a9a6a']}
];
const OCC = [['Свадьба','ring',42],['День рождения','gift',86],['Годовщина','heart',31],['Спасибо','star',48],['Выпускной','cap',19],['Новоселье','home',14],['Просто так','plus',55]];
const REVIEWS = [
  ['Прекрасные букеты!','Заказывала маме на юбилей — привезли вовремя, букет свежий и очень необычный. Пришло фото перед отправкой.','Анна К.'],
  ['Дизайн на высоте','Не люблю стандартные розы. Здесь собрали композицию с ветками и зеленью — получилось как у дизайнера.','Дмитрий П.'],
  ['Выручили в последний момент','Заказ за час до встречи, привезли точно в срок. Спасибо за внимательность!','Елена С.']
];
const POSTS = [
  ['Советы','Как выбрать идеальный букет к событию','12 дек 2026',3],
  ['Уход','Как продлить жизнь срезанным цветам','05 дек 2026',9],
  ['Идеи','Свадебная флористика: что в тренде','28 ноя 2026',5]
];

/* ---------- иллюстрация-заглушка ---------- */
function art(pal,seed=1,id='x'){
  const [a,b,c]=pal, rnd=i=>{const x=Math.sin(seed*37+i*12.9898)*43758.5453;return x-Math.floor(x)};
  let s=`<svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="g${id}${seed}" cx="50%" cy="30%" r="85%"><stop offset="0" stop-color="${a}" stop-opacity=".3"/><stop offset="1" stop-color="#1d2a22" stop-opacity=".9"/></radialGradient></defs><rect width="400" height="420" fill="#e9e5d9"/><rect width="400" height="420" fill="url(#g${id}${seed})"/>`;
  for(let i=0;i<9;i++){const x=200+(rnd(i)-.5)*220,y=250-rnd(i+9)*60;s+=`<path d="M200 430 Q${(200+x)/2} ${(y+430)/2} ${x} ${y}" stroke="${c}" stroke-width="5" fill="none" opacity=".85"/>`}
  for(let i=0;i<7;i++){const x=200+(rnd(i+20)-.5)*250,y=120+rnd(i+30)*120,r=32+rnd(i+40)*32,col=[a,b,c][i%3];
    s+=`<g transform="translate(${x} ${y})" opacity=".95">`;
    for(let k=0;k<6;k++)s+=`<ellipse rx="${r*.42}" ry="${r*.8}" fill="${col}" transform="rotate(${k*60}) translate(0 ${-r*.45})" opacity=".82"/>`;
    s+=`<circle r="${r*.22}" fill="${b}"/></g>`}
  return s+'</svg>';
}
const byId = id => PRODUCTS.find(p => p.id===id);

/* ---------- рендер ---------- */
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5-Math.round(r));
function card(p, timer){
  return `<li><article class="product">
    <div class="pic">${p.badge?`<span class="badge">${p.badge}</span>`:''}
      <div class="quick"><button data-fav="${p.id}" aria-label="В избранное" data-ico="heart"></button><button aria-label="Быстрый просмотр" data-ico="eye"></button></div>
      ${art(p.pal,p.id,'p')}
      ${timer?'<div class="timer"><span data-t="d">0<small>дн</small></span><span data-t="h">0<small>ч</small></span><span data-t="m">0<small>мин</small></span><span data-t="s">0<small>сек</small></span></div>':''}
    </div>
    <div class="pinfo"><small>${p.cat}</small><h3>${p.name}</h3>
      <div class="stars">${stars(p.r)}<i>${p.r.toFixed(1)} · ${p.n}</i></div>
      <div class="prow"><span class="price">${fmt(p.price)}${p.old?`<s>${fmt(p.old)}</s>`:''}</span><button class="add" data-id="${p.id}">В корзину</button></div>
    </div></article></li>`;
}
$('#rail1').innerHTML = PRODUCTS.slice(0,6).map((p,i) => card(p, i===0)).join('');
$('#rail2').innerHTML = PRODUCTS.slice(6).map(p => card(p)).join('');
$('#deal').innerHTML = [PRODUCTS[0],PRODUCTS[2],PRODUCTS[4],PRODUCTS[6],PRODUCTS[8],PRODUCTS[1],PRODUCTS[7],PRODUCTS[9]].map(p => card(p)).join('');
$('#occ').innerHTML = OCC.map(([t,i,n]) => `<div class="o"><i data-ico="${i}"></i><b>${t}</b><small>${n} букетов</small></div>`).join('');
$('#reviews').innerHTML = REVIEWS.map(([h,t,w]) => `<article class="rev"><div class="stars">★★★★★</div><h4>${h}</h4><p>${t}</p><div class="who"><i></i><div><b>${w}</b><small>Клиент</small></div></div></article>`).join('');
$('#posts').innerHTML = POSTS.map(([c,t,d,s],i) => `<article class="post"><div class="pimg">${art(PRODUCTS[s].pal,s+20,'b'+i)}<span>${c}</span></div><small>${d}</small><h3>${t}</h3></article>`).join('');
$('#insta').innerHTML = Array.from({length:6},(_,i) => `<div>${art(PRODUCTS[(i*3)%10].pal,i+40,'i'+i)}</div>`).join('');
$$('[data-art]').forEach(el => { const p = byId(+el.dataset.art); el.innerHTML = art(p.pal,p.id+60,'a'+p.id); });
const words = ['День рождения','Свадьба','Годовщина','Спасибо','Выпускной','Новоселье'];
const mq = words.map(w => `<span>${w}</span><span><i>✿</i></span>`).join('');
['mq1','mq2','mq3'].forEach(id => $('#'+id).innerHTML = mq.repeat(4));
fillIcons();

/* ---------- корзина ---------- */
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
const toast = t => { const e=$('#toast'); e.textContent=t; e.classList.add('on'); clearTimeout(toast.t); toast.t=setTimeout(()=>e.classList.remove('on'),2200); };
function renderCart(){
  $('#cartCount').textContent = cart.reduce((s,i)=>s+i.q,0);
  $('#cartItems').innerHTML = cart.length ? cart.map(i => { const p=byId(i.id); return `<div class="item"><div class="th">${art(p.pal,p.id,'c')}</div><div><h4>${p.name}</h4><small>${fmt(p.price)}</small><div class="qty"><button data-d="-1" data-id="${p.id}">−</button><span>${i.q}</span><button data-d="1" data-id="${p.id}">+</button></div></div><button class="rm" data-rm="${p.id}" aria-label="Убрать">×</button></div>`; }).join('') : '<p class="empty">Корзина пока пуста</p>';
  $('#cartTotal').textContent = fmt(cart.reduce((s,i)=>s+i.q*byId(i.id).price,0));
  localStorage.setItem('cart', JSON.stringify(cart));
}
function add(id){
  const i = cart.find(x=>x.id===id); i ? i.q++ : cart.push({id,q:1}); renderCart();
  const b=$('#cartBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); toast('Добавлено в корзину');
}
document.addEventListener('click', e => {
  const t = e.target.closest('button'); if(!t) return;
  if(t.classList.contains('add')) add(+t.dataset.id);
  if(t.dataset.fav){ t.classList.toggle('on'); }
  if(t.dataset.rail){ const r=$('#'+t.dataset.rail); r.scrollBy({left:+t.dataset.d*300,behavior:'smooth'}); }
});
$('#cartItems').onclick = e => {
  const d = e.target.dataset;
  if(d.d){ const i=cart.find(x=>x.id==d.id); i.q+=+d.d; if(i.q<1) cart=cart.filter(x=>x!==i); renderCart(); }
  if(d.rm){ cart=cart.filter(x=>x.id!=d.rm); renderCart(); }
};
const open = o => document.body.classList.toggle('open', o);
$('#cartBtn').onclick = () => open(true);
$('#closeCart').onclick = $('#overlay').onclick = () => open(false);
$('#checkout').onclick = () => { if(!cart.length) return toast('Добавьте букет в корзину'); open(false); toast('Оформление заказа — на следующем этапе'); };
$('#burger').onclick = () => $('#header').classList.toggle('menu-open');
$('#menu').onclick = () => $('#header').classList.remove('menu-open');
$('#customForm').onsubmit = e => { e.preventDefault(); $('#formNote').textContent = 'Спасибо! Мы перезвоним в ближайшее время.'; e.target.reset(); };
$('#sub').onsubmit = e => { e.preventDefault(); toast('Спасибо за подписку!'); e.target.reset(); };
renderCart();

/* ---------- таймеры: до 8 марта ---------- */
const target = new Date(new Date().getMonth() > 2 || (new Date().getMonth()===2 && new Date().getDate()>8) ? new Date().getFullYear()+1 : new Date().getFullYear(), 2, 8).getTime();
const pad = n => String(n).padStart(2,'0');
function tick(){
  let s = Math.max(0, Math.floor((target - Date.now())/1000));
  const v = {d:Math.floor(s/86400), h:Math.floor(s%86400/3600), m:Math.floor(s%3600/60), s:s%60};
  const c = $$('#count b'); [v.d,v.h,v.m,v.s].forEach((x,i)=>c[i].textContent=pad(x));
  $$('.timer span').forEach(el => { el.firstChild.textContent = pad(v[el.dataset.t]); });
}
tick(); setInterval(tick, 1000);

/* ---------- появление и счётчики ---------- */
const io = new IntersectionObserver(es => es.forEach(x => {
  if(!x.isIntersecting) return; x.target.classList.add('in'); io.unobserve(x.target);
  x.target.querySelectorAll('[data-n]').forEach(el => {
    const end=+el.dataset.n, suf=el.dataset.s||'+', t0=performance.now();
    (function f(t){ const k=Math.min(1,(t-t0)/1400); el.textContent=Math.round(end*(1-Math.pow(1-k,3))).toLocaleString('ru-RU')+(k===1?suf:''); if(k<1) requestAnimationFrame(f); })(t0);
  });
}), {threshold:.12});
$$('.reveal').forEach(el => io.observe(el));
