/* Общие части: шапка, подвал, корзина-drawer, поиск, избранное, быстрый просмотр, cookie, «наверх». */
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const fmt = n => n.toLocaleString('ru-RU') + ' ₽';
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store = {
  get:(k,d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch(e){ return d; } },
  set:(k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
};

/* ---------- иконки ---------- */
const P = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  heart:'<path d="M12 20s-7-4.6-9-9.2C1.8 7.4 4 4.5 7 4.5c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3 0 5.2 2.9 4 6.3-2 4.6-9 9.2-9 9.2z"/>',
  bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  leaf:'<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19c3-5 6-8 10-10"/>',
  play:'<path d="M8 5v14l11-7z" fill="currentColor"/>',
  truck:'<path d="M2 6h11v10H2zM13 10h4l3 3v3h-7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  card:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  ring:'<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="m8 5 1.5-2 1.5 2-1.5 2z"/>',
  gift:'<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M12 9v12M3 13h18M12 9c-3-5-7-3-5 0M12 9c3-5 7-3 5 0"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.8l-5.4 3 1.1-6.1L3.200 9.4l6.1-.8z"/>',
  cap:'<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11.5V16c3 3 9 3 12 0v-4.5"/>',
  plus:'<path d="M12 4v16M4 12h16"/>',
  home:'<path d="M3 11 12 3l9 8v10H3z"/><path d="M10 21v-6h4v6"/>',
  camera:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.500"/>',
  up:'<path d="m5 14 7-7 7 7"/>',
  pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11z"/><circle cx="12" cy="10" r="2.500"/>',
  phone:'<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  flower:'<circle cx="12" cy="12" r="2.500"/><path d="M12 9.500C10 6 10 3 12 3s2 3 0 6.500zM14.500 12C18 10 21 10 21 12s-3 2-6.500 0zM12 14.500C14 18 14 21 12 21s-2-3 0-6.500zM9.500 12C6 14 3 14 3 12s3-2 6.500 0z"/>'
};
const ico = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const fillIcons = (root=document) => $$('[data-ico]', root).forEach(el => { if(!el.firstChild) el.innerHTML = ico(el.dataset.ico); });

/* ---------- шапка и подвал ---------- */
const MENU = [['index.html','Главная','home'],['catalog.html','Каталог','catalog'],['about.html','О нас','about'],['blog.html','Блог','blog'],['delivery.html','Доставка','delivery'],['contacts.html','Контакты','contacts']];
const PAGE = document.body.dataset.page || '';
const isCur = k => (k === PAGE || (k==='blog' && PAGE==='post') || (k==='catalog' && PAGE==='product')) ? ' aria-current="page"' : '';
const LOGO = '<a class="logo" href="index.html"><i class="logo-mark"></i>Мастерская <em>цветов</em></a>';

const headerHTML = `
<a class="skip" href="#top">Перейти к содержимому</a>
<div class="topbar">
  <span>Звоните: <a href="tel:+79227001659">+7 (922) 700-16-59</a></span>
  <span class="topbar-mid">Бесплатная доставка от 5 000 ₽ · скидка 10% по промокоду FLORA10</span>
  <a href="https://vk.ru/linnik_flowers" target="_blank" rel="noopener">ВКонтакте</a>
</div>
<header class="header" id="header">
  ${LOGO}
  <nav class="menu" id="menu" aria-label="Основное меню">${MENU.map(([h,t,k]) => `<a href="${h}"${isCur(k)}>${t}</a>`).join('')}<a class="m-only" href="account.html">Личный кабинет</a></nav>
  <div class="tools">
    <button class="icon-btn" id="searchBtn" aria-label="Поиск" data-ico="search"></button>
    <a class="icon-btn cart-btn" href="favorites.html" aria-label="Избранное"><span data-ico="heart"></span><b id="favCount">0</b></a>
    <a class="icon-btn user-btn" href="account.html" aria-label="Личный кабинет" data-ico="user"></a>
    <button class="icon-btn cart-btn" id="cartBtn" aria-label="Корзина"><span data-ico="bag"></span><b id="cartCount">0</b></button>
    <button class="icon-btn burger" id="burger" aria-label="Меню" aria-expanded="false"><span></span></button>
  </div>
</header>`;

const footerHTML = `
<section class="perks">
  <div class="wrap">
    <div><span data-ico="truck"></span><h4>Быстрая доставка</h4><p>От 60 минут по городу</p></div>
    <div><span data-ico="card"></span><h4>Удобная оплата</h4><p>Карта, СБП, при получении</p></div>
    <div><span data-ico="chat"></span><h4>На связи 8–20</h4><p>Ежедневно, без выходных</p></div>
  </div>
</section>
<footer class="footer" id="contacts">
  <div class="wrap fgrid">
    <div>${LOGO}<p>Челябинск, ул. Советская, 36а<br>Ежедневно 8:00–20:00</p></div>
    <div><h5>Магазин</h5><a href="catalog.html">Каталог</a><a href="catalog.html?sale=1">Акции</a><a href="catalog.html?cat=Свадьба">Свадебные букеты</a><a href="favorites.html">Избранное</a></div>
    <div><h5>Клиентам</h5><a href="delivery.html">Доставка и оплата</a><a href="delivery.html#faq">Вопросы и ответы</a><a href="blog.html">Журнал</a><a href="account.html">Личный кабинет</a></div>
    <div><h5>Контакты</h5><a href="tel:+79227001659">+7 (922) 700-16-59</a><a href="contacts.html">Написать нам</a><a href="about.html">О мастерской</a><a href="https://vk.ru/linnik_flowers" target="_blank" rel="noopener">ВКонтакте</a></div>
  </div>
  <div class="wrap copy">Макет · цены, товары и отзывы условные<details class="cr"><summary>Источники фото (Wikimedia Commons)</summary><ul id="credits"></ul></details></div>
</footer>
<div class="overlay" id="overlay"></div>
<aside class="drawer" id="drawer" aria-label="Корзина" aria-hidden="true">
  <div class="drawer-head"><h3>Корзина</h3><button id="closeCart" aria-label="Закрыть">×</button></div>
  <div class="drawer-body" id="cartItems"></div>
  <div class="drawer-foot"><div class="total"><span>Итого</span><b id="cartTotal">0 ₽</b></div><a class="btn full" id="checkout" href="checkout.html">Оформить заказ</a><a class="btn-link center-link" href="cart.html">Перейти в корзину</a></div>
</aside>
<div class="search-ov" id="searchOv" role="dialog" aria-modal="true" aria-label="Поиск по каталогу" hidden>
  <div class="search-box">
    <form id="searchForm" action="catalog.html"><span data-ico="search"></span><input id="searchInput" name="q" type="search" placeholder="Найти букет: пионы, гортензия, свадьба…" autocomplete="off" aria-label="Запрос"><button type="button" id="searchClose" aria-label="Закрыть">×</button></form>
    <div id="searchRes" class="search-res"></div>
  </div>
</div>
<div class="modal" id="qv" role="dialog" aria-modal="true" aria-label="Быстрый просмотр" hidden><div class="modal-box" id="qvBox"></div></div>
<div class="cookie" id="cookie" hidden><p>Мы используем файлы cookie, чтобы корзина и избранное сохранялись между визитами.</p><button class="btn sm gold" id="cookieOk">Хорошо</button></div>
<button class="to-top" id="toTop" aria-label="Наверх" data-ico="up"></button>
<div class="toast" id="toast" role="status" aria-live="polite"></div>`;

$('#site-header').outerHTML = headerHTML;
$('#site-footer').outerHTML = footerHTML;

/* ---------- избранное ---------- */
let favs = store.get('fav', []);
const renderFav = () => { $('#favCount').textContent = favs.length; $('#favCount').classList.toggle('zero', !favs.length); $$('[data-fav]').forEach(b => { const on = favs.includes(+b.dataset.fav); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };
function toggleFav(id){
  favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
  store.set('fav', favs); renderFav(); toast(favs.includes(id) ? 'Добавлено в избранное' : 'Убрано из избранного');
  window.dispatchEvent(new Event('fav:change'));
}

/* ---------- карточка товара ---------- */
const imgOf = (p, lazy=true) => `<img src="img/${p.img}.jpg" alt="${esc(p.name)}"${lazy?' loading="lazy"':''}>`;
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5-Math.round(r));
const pUrl = p => `product.html?id=${p.id}`;
function card(p, timer){
  return `<li><article class="product">
    <div class="pic">${p.badge?`<span class="badge">${p.badge}</span>`:''}${!p.stock?'<span class="badge off">Под заказ</span>':''}
      <div class="quick"><button data-fav="${p.id}" aria-label="В избранное" aria-pressed="false" data-ico="heart"></button><button data-qv="${p.id}" aria-label="Быстрый просмотр" data-ico="eye"></button></div>
      <a href="${pUrl(p)}" tabindex="-1" aria-hidden="true">${imgOf(p)}</a>
      ${timer?'<div class="timer"><span data-t="d">0<small>дн</small></span><span data-t="h">0<small>ч</small></span><span data-t="m">0<small>мин</small></span><span data-t="s">0<small>сек</small></span></div>':''}
    </div>
    <div class="pinfo"><small>${p.cat}</small><h3><a href="${pUrl(p)}">${p.name}</a></h3>
      <div class="stars" aria-label="Рейтинг ${p.r.toFixed(1)} из 5">${stars(p.r)}<i>${p.r.toFixed(1)} · ${p.n}</i></div>
      <div class="prow"><span class="price">${fmt(p.price)}${p.old?`<s>${fmt(p.old)}</s>`:''}</span><button class="add" data-id="${p.id}">В корзину</button></div>
    </div></article></li>`;
}
function renderCards(el, list, timerFirst){
  el.innerHTML = list.map((p,i) => card(p, timerFirst && i===0)).join(''); fillIcons(el); renderFav();
}

/* ---------- корзина ---------- */
let cart = store.get('cart', []);
const toast = t => { const e=$('#toast'); e.textContent=t; e.classList.add('on'); clearTimeout(toast.t); toast.t=setTimeout(()=>e.classList.remove('on'),2400); };
const sz = i => i.size || 'M';
function lines(){
  return cart.map(i => { const p = byId(i.id); if(!p) return null; const price = sizePrice(p.price, sz(i)); return {p, i, size:sz(i), price, sum:price*i.q, key:i.id+':'+sz(i)}; }).filter(Boolean);
}
function calc(){
  const ls = lines(), sub = ls.reduce((s,l) => s + l.sum, 0);
  const code = store.get('promo',''), rate = PROMOS[code] || 0, disc = Math.round(sub*rate);
  const ship = !ls.length || sub >= FREE_FROM ? 0 : SHIP_COST;
  return {ls, sub, code: rate ? code : '', rate, disc, ship, total: sub - disc + ship};
}
function saveCart(){
  store.set('cart', cart);
  const cc = cart.reduce((s,i) => s+i.q, 0); $('#cartCount').textContent = cc; $('#cartCount').classList.toggle('zero', !cc);
  const c = calc();
  $('#cartItems').innerHTML = c.ls.length ? c.ls.map(l => `<div class="item"><a class="th" href="${pUrl(l.p)}">${imgOf(l.p)}</a><div><h4><a href="${pUrl(l.p)}">${l.p.name}</a></h4><small>Размер ${l.size} · ${fmt(l.price)}</small><div class="qty"><button data-d="-1" data-key="${l.key}" aria-label="Меньше">−</button><span>${l.i.q}</span><button data-d="1" data-key="${l.key}" aria-label="Больше">+</button></div></div><button class="rm" data-rm="${l.key}" aria-label="Убрать">×</button></div>`).join('')
    : '<div class="empty"><span data-ico="bag"></span><p>Корзина пока пуста</p><a class="btn sm" href="catalog.html">Выбрать букет</a></div>';
  fillIcons($('#cartItems'));
  $('#cartTotal').textContent = fmt(c.sub);
  $('#checkout').classList.toggle('disabled', !c.ls.length);
  window.dispatchEvent(new Event('cart:change'));
}
function addToCart(id, q=1, size, silent){
  const s = size || 'M', i = cart.find(x => x.id === id && sz(x) === s);
  i ? i.q += q : cart.push(size ? {id, q, size} : {id, q});
  saveCart();
  if(silent) return;
  const b = $('#cartBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); toast('Добавлено в корзину');
}
function changeQty(key, d){
  const [id, s] = key.split(':'), i = cart.find(x => x.id === +id && sz(x) === s); if(!i) return;
  i.q += d; if(i.q < 1) cart = cart.filter(x => x !== i); saveCart();
}
function removeLine(key){ const [id, s] = key.split(':'); cart = cart.filter(x => !(x.id === +id && sz(x) === s)); saveCart(); }
function clearCart(){ cart = []; store.set('promo',''); saveCart(); }

const setOpen = (el, on) => { el.hidden = !on; document.body.classList.toggle('lock', !!($('#searchOv') && (!$('#searchOv').hidden || !$('#qv').hidden))); };
const openCart = o => { document.body.classList.toggle('open', o); $('#drawer').setAttribute('aria-hidden', !o); if(o) $('#closeCart').focus(); };

/* ---------- поиск ---------- */
function openSearch(){ setOpen($('#searchOv'), true); $('#searchInput').value=''; showSuggest(''); $('#searchInput').focus(); }
function showSuggest(q){
  q = q.trim().toLowerCase();
  const list = (q ? PRODUCTS.filter(p => (p.name+' '+p.cat+' '+p.comp.join(' ')).toLowerCase().includes(q)) : PRODUCTS.slice().sort((a,b) => b.n-a.n)).slice(0,5);
  const head = q ? (list.length ? 'Найдено в каталоге' : '') : 'Популярное';
  $('#searchRes').innerHTML = list.length ? `<h5>${head}</h5>` + list.map(p => `<a href="${pUrl(p)}"><span class="th">${imgOf(p)}</span><span><b>${p.name}</b><small>${p.cat}</small></span><span class="sp">${fmt(p.price)}</span></a>`).join('') + (q ? `<a class="all" href="catalog.html?q=${encodeURIComponent(q)}">Все результаты по запросу «${esc(q)}» →</a>` : '')
    : `<p class="empty">По запросу «${esc(q)}» ничего не нашлось. Попробуйте «пион», «роза» или <a href="catalog.html">откройте весь каталог</a>.</p>`;
}

/* ---------- быстрый просмотр ---------- */
let qvSize = 'M';
function openQV(id){
  const p = byId(id); qvSize = 'M';
  const draw = () => {
    $('#qvBox').innerHTML = `<button class="modal-x" id="qvX" aria-label="Закрыть">×</button>
      <div class="qv-pic">${imgOf(p,false)}</div>
      <div class="qv-info"><small class="muted">${p.cat}</small><h3>${p.name}</h3>
        <div class="stars">${stars(p.r)}<i>${p.r.toFixed(1)} · ${p.n} отзывов</i></div>
        <p class="muted">${p.desc}</p>
        <div class="sizes" role="radiogroup" aria-label="Размер">${Object.keys(SIZES).map(k => `<button type="button" role="radio" aria-checked="${k===qvSize}" class="${k===qvSize?'on':''}" data-qs="${k}">${k}<small>${fmt(sizePrice(p.price,k))}</small></button>`).join('')}</div>
        <div class="qv-buy"><span class="price big">${fmt(sizePrice(p.price,qvSize))}${p.old?`<s>${fmt(sizePrice(p.old,qvSize))}</s>`:''}</span><button class="btn" data-qadd="${p.id}">В корзину</button></div>
        <a class="btn-link" href="${pUrl(p)}">Подробнее о букете</a></div>`;
    $('#qvX').onclick = closeQV;
  };
  draw(); $('#qvBox').onclick = e => { const b = e.target.closest('[data-qs]'); if(b){ qvSize = b.dataset.qs; draw(); $('[data-qs].on').focus(); } const a = e.target.closest('[data-qadd]'); if(a){ addToCart(p.id, 1, qvSize); closeQV(); } };
  setOpen($('#qv'), true); $('#qvX').focus();
}
function closeQV(){ setOpen($('#qv'), false); }

/* ---------- события ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button'); if(!t) return;
  if(t.classList.contains('add')) addToCart(+t.dataset.id);
  if(t.dataset.fav) toggleFav(+t.dataset.fav);
  if(t.dataset.qv) openQV(+t.dataset.qv);
  if(t.dataset.rail){ $('#'+t.dataset.rail).scrollBy({left:+t.dataset.d*300,behavior:'smooth'}); }
});
$('#cartItems').onclick = e => {
  const d = e.target.closest('button'); if(!d) return;
  if(d.dataset.d) changeQty(d.dataset.key, +d.dataset.d);
  if(d.dataset.rm) removeLine(d.dataset.rm);
};
$('#cartBtn').onclick = () => openCart(true);
$('#closeCart').onclick = $('#overlay').onclick = () => openCart(false);
$('#checkout').onclick = e => { if(!cart.length){ e.preventDefault(); toast('Добавьте букет в корзину'); } };
$('#burger').onclick = () => { const h = $('#header'); h.classList.toggle('menu-open'); $('#burger').setAttribute('aria-expanded', h.classList.contains('menu-open')); };
$('#menu').onclick = () => $('#header').classList.remove('menu-open');
$('#searchBtn').onclick = openSearch;
$('#searchClose').onclick = () => setOpen($('#searchOv'), false);
$('#searchOv').onclick = e => { if(e.target.id === 'searchOv') setOpen($('#searchOv'), false); };
$('#searchInput').oninput = e => showSuggest(e.target.value);
$('#searchForm').onsubmit = e => { if(!$('#searchInput').value.trim()) e.preventDefault(); };
$('#qv').onclick = e => { if(e.target.id === 'qv') closeQV(); };
document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){ openCart(false); setOpen($('#searchOv'), false); closeQV(); }
  if(e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && $('#searchOv').hidden){ e.preventDefault(); openSearch(); }
});
/* cookie и «наверх» */
if(!store.get('cookieOk', false)) setTimeout(() => $('#cookie').hidden = false, 900);
$('#cookieOk').onclick = () => { store.set('cookieOk', true); $('#cookie').hidden = true; };
$('#toTop').onclick = () => scrollTo({top:0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
addEventListener('scroll', () => $('#toTop').classList.toggle('show', scrollY > 700), {passive:true});
addEventListener('storage', () => { cart = store.get('cart', []); favs = store.get('fav', []); saveCart(); renderFav(); });

/* ---------- появление и счётчики ---------- */
const io = new IntersectionObserver(es => es.forEach(x => {
  if(!x.isIntersecting) return; x.target.classList.add('in'); io.unobserve(x.target);
  $$('[data-n]', x.target).forEach(el => {
    const end=+el.dataset.n, suf=el.dataset.s||'+', t0=performance.now();
    (function f(t){ const k=Math.min(1,(t-t0)/1400); el.textContent=Math.round(end*(1-Math.pow(1-k,3))).toLocaleString('ru-RU')+(k===1?suf:''); if(k<1) requestAnimationFrame(f); })(t0);
  });
}), {threshold:.12});
const observe = (root=document) => $$('.reveal:not(.in)', root).forEach(el => io.observe(el));

fetch('img/credits.json').then(r => r.json()).then(c => {
  $('#credits').innerHTML = c.filter(x => x.file.endsWith('.jpg')).map(x => `<li><a href="${x.page}" target="_blank" rel="noopener">${esc(x.title)}</a> — ${esc(x.author||'автор не указан')}, ${esc(x.lic)}</li>`).join('');
}).catch(() => {});

fillIcons(); renderFav(); saveCart(); observe();
