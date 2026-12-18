/* Карточка товара: product.html?id=N */
const prod = byId(new URLSearchParams(location.search).get('id'));
const root = $('#pdpRoot');
if(!prod){
  root.innerHTML = `<section class="sec"><div class="wrap"><div class="empty-big"><h3>Такого букета нет</h3><p>Возможно, он закончился или ссылка устарела.</p><a class="btn" href="catalog.html">В каталог</a></div></div></section>`;
} else {
  const p = prod, idx = PRODUCTS.indexOf(p), others = ['bridal','dahlia-peony','hydrangea','orange-roses','pastel-roses','peonies','peony-vase','pink-bouquet','tulips-mix','white-peony','wildflowers','hero'].filter(x => x !== p.img);
  const gal = [p.img, ...[1,4,7].map(k => others[(idx + k) % others.length])];
  let size = 'M', qty = 1, tab = 'desc';
  const saved = store.get('delivery', {});
  const d = new Date(); d.setDate(d.getDate() + 1); const iso = x => x.toISOString().slice(0,10); const min = iso(new Date());
  const rv = Array.from({length:3}, (_,i) => PRODUCT_REVIEWS[(p.id + i) % PRODUCT_REVIEWS.length]);
  document.title = p.name + ' — Цветочная мастерская';
  root.innerHTML = `
  <section class="page-head"><div class="wrap"><nav class="crumbs" aria-label="Хлебные крошки"><a href="index.html">Главная</a><a href="catalog.html">Каталог</a><a href="catalog.html?cat=${encodeURIComponent(p.cat)}">${p.cat}</a><span aria-current="page">${p.name}</span></nav></div></section>
  <section class="sec" style="padding-top:40px"><div class="wrap">
    <div class="pdp">
      <div class="gallery"><div class="gal-main" id="gmain"></div><div class="thumbs" id="thumbs"></div></div>
      <div class="pdp-info">
        <small>${p.cat}</small><h1>${p.name}</h1>
        <div class="rate-row"><span class="stars" aria-label="Рейтинг ${p.r.toFixed(1)} из 5">${stars(p.r)}</span><b style="color:var(--ink)">${p.r.toFixed(1)}</b><a href="#tabs" id="toRev" style="text-decoration:underline">${p.n} отзывов</a><span>${p.stock ? '· В наличии' : '· Под заказ, 1–2 дня'}</span></div>
        <div class="pdp-price" id="pprice"></div>
        <p class="muted">${p.desc}</p>
        <div class="opt"><h4 id="szl">Размер</h4><div class="sizes" role="radiogroup" aria-labelledby="szl" id="sizes"></div></div>
        <div class="opt"><h4>Доставка</h4><div class="row2"><label class="fl">Дата<input type="date" id="pdate" min="${min}" value="${saved.date && saved.date >= min ? saved.date : iso(d)}"></label><label class="fl">Интервал<select id="pslot">${SLOTS.map(s => `<option${saved.slot === s ? ' selected' : ''}>${s}</option>`).join('')}</select></label></div></div>
        <div class="opt"><label for="pcard">Текст открытки (бесплатно)</label><textarea id="pcard" rows="2" maxlength="200" placeholder="Например: «С днём рождения!»">${esc(saved.card || '')}</textarea><div class="count-note"><span id="ccnt">0</span> / 200</div></div>
        <div class="buy"><div class="qty-big"><button type="button" id="qm" aria-label="Меньше">−</button><span id="qv2" aria-live="polite">1</span><button type="button" id="qp" aria-label="Больше">+</button></div>
          <button class="btn" id="padd" type="button">В корзину</button>
          <button class="fav-btn" data-fav="${p.id}" aria-label="В избранное" aria-pressed="false" data-ico="heart"></button></div>
        <div class="pdp-perks"><div><span data-ico="truck"></span>Доставка по Челябинску от 60 минут, бесплатно от 5 000 ₽</div><div><span data-ico="camera"></span>Пришлём фото букета перед отправкой</div><div><span data-ico="shield"></span>Заменим букет, если он не соответствует описанию</div></div>
      </div>
    </div>
    <div class="tabs" id="tabs">
      <div class="tablist" role="tablist" aria-label="Информация о товаре">${[['desc','Описание'],['comp','Состав'],['ship','Доставка'],['rev','Отзывы ('+p.n+')']].map(([k,t]) => `<button role="tab" id="t-${k}" aria-controls="tp" data-tab="${k}" aria-selected="${k==='desc'}">${t}</button>`).join('')}</div>
      <div class="tabpanel" id="tp" role="tabpanel" tabindex="0"></div>
    </div>
  </div></section>
  <section class="sec soft"><div class="wrap"><div class="head split reveal"><div><p class="eyebrow">Дополните подарок</p><h2>С этим покупают</h2></div><a class="btn-link" href="catalog.html">Весь каталог →</a></div><ul class="products grid" id="rel"></ul></div></section>`;
  const panels = {
    desc: () => `<h3>О букете</h3><p>${p.desc}</p><p>Мы собираем каждый букет вручную в день доставки. Реальный букет может незначительно отличаться от фото: цветы живые, и в разные недели оттенки и размер бутонов чуть меняются. Общая идея, цветовая гамма и объём сохраняются.</p><p>Размер S подходит для скромного подарка, M — основной вариант, L — для больших поводов и интерьера.</p>`,
    comp: () => `<h3>Состав букета (размер M)</h3><ul>${p.comp.map(c => `<li>${c}</li>`).join('')}</ul><p>В размерах S и L количество цветов меняется пропорционально цене. Заменить цветы на другие можно по согласованию, позвоните нам или напишите.</p>`,
    ship: () => `<h3>Доставка и оплата</h3><ul><li>Курьером по Челябинску: от 60 минут, 350 ₽, бесплатно от 5 000 ₽.</li><li>Самовывоз с ул. Советской, 36а, бесплатно.</li><li>Оплата картой онлайн, по СБП или при получении.</li></ul><p>Подробнее об условиях, зонах и возврате — на <a href="delivery.html" style="text-decoration:underline">странице доставки</a>.</p>`,
    rev: () => `<div class="rv-sum"><b>${p.r.toFixed(1)}</b><div><div class="stars" style="font-size:1.1rem">${stars(p.r)}</div><small class="muted">на основе ${p.n} оценок</small></div></div>${rv.map(([n,r,dt,t]) => `<article class="rv"><header><b>${n}</b><small>${dt}</small></header><div class="stars" aria-label="Оценка ${r} из 5">${stars(r)}</div><p>${t}</p></article>`).join('')}`
  };
  function showTab(k){ tab = k; $$('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === k)); $('#tp').setAttribute('aria-labelledby', 't-'+k); $('#tp').innerHTML = panels[k](); }
  function price(){
    const pr = sizePrice(p.price, size), o = p.old ? sizePrice(p.old, size) : 0;
    $('#pprice').innerHTML = `<span>${fmt(pr)}</span>${o ? `<s>${fmt(o)}</s><span class="badge">${p.badge}</span>` : ''}`;
    $('#sizes').innerHTML = Object.keys(SIZES).map(k => `<button type="button" role="radio" aria-checked="${k===size}" class="${k===size?'on':''}" data-size="${k}">${k}<small>${SIZES[k].note}</small><small>${fmt(sizePrice(p.price,k))}</small></button>`).join('');
  }
  function gmain(i){ $('#gmain').innerHTML = `<img src="img/${gal[i]}.jpg" alt="${esc(p.name)}, фото ${i+1}">`; $$('#thumbs button').forEach((b,j) => b.classList.toggle('on', i === j)); }
  $('#thumbs').innerHTML = gal.map((g,i) => `<button type="button" data-g="${i}" aria-label="Фото ${i+1}"><img src="img/${g}.jpg" alt=""></button>`).join('');
  $('#thumbs').onclick = e => { const b = e.target.closest('[data-g]'); if(b) gmain(+b.dataset.g); };
  $('#sizes').onclick = e => { const b = e.target.closest('[data-size]'); if(b){ size = b.dataset.size; price(); $('[data-size].on').focus(); } };
  $$('[data-tab]').forEach(b => b.onclick = () => showTab(b.dataset.tab));
  $('.tablist').onkeydown = e => { const t = $$('[data-tab]'), i = t.indexOf(document.activeElement); if(i < 0) return; const n = e.key === 'ArrowRight' ? i+1 : e.key === 'ArrowLeft' ? i-1 : null; if(n === null) return; const b = t[(n + t.length) % t.length]; b.focus(); b.click(); };
  $('#toRev').onclick = () => showTab('rev');
  $('#qm').onclick = () => { qty = Math.max(1, qty-1); $('#qv2').textContent = qty; };
  $('#qp').onclick = () => { qty = Math.min(20, qty+1); $('#qv2').textContent = qty; };
  $('#pcard').oninput = e => $('#ccnt').textContent = e.target.value.length;
  $('#padd').onclick = () => {
    store.set('delivery', {date: $('#pdate').value, slot: $('#pslot').value, card: $('#pcard').value});
    addToCart(p.id, qty, size);
  };
  price(); gmain(0); showTab('desc'); $('#ccnt').textContent = $('#pcard').value.length;
  renderCards($('#rel'), [1,2,3,4].map(k => PRODUCTS[(idx + k * 2) % PRODUCTS.length]).filter((x,i,a) => x !== p && a.indexOf(x) === i));
  fillIcons(root); renderFav(); observe();
}
