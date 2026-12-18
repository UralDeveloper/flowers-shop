/* Страница корзины */
const root = $('#cartRoot');
function drawCart(){
  const c = calc();
  if(!c.ls.length){
    root.innerHTML = `<div class="empty-big"><h3>В корзине пока пусто</h3><p>Выберите букет в каталоге — мы соберём его и привезём в удобное время.</p><a class="btn" href="catalog.html">Перейти в каталог</a></div>`;
    return;
  }
  const left = Math.max(0, FREE_FROM - c.sub);
  root.innerHTML = `<div class="cart-grid">
    <div><div class="cart-list">${c.ls.map(l => `<article class="cart-line"><a class="th" href="${pUrl(l.p)}">${imgOf(l.p)}</a>
      <div><h3><a href="${pUrl(l.p)}">${l.p.name}</a></h3><small>Размер ${l.size} · ${fmt(l.price)} за шт.</small></div>
      <div class="qty lg"><button data-d="-1" data-key="${l.key}" aria-label="Меньше">−</button><span>${l.i.q}</span><button data-d="1" data-key="${l.key}" aria-label="Больше">+</button></div>
      <div class="sum">${fmt(l.sum)}</div><button class="rm" data-rm="${l.key}" aria-label="Убрать ${l.p.name}">×</button></article>`).join('')}</div>
      <div class="cart-actions"><a class="btn-link" href="catalog.html">← Продолжить покупки</a><button class="btn-link" id="clear" style="background:none;border:0;border-bottom:1px solid;cursor:pointer;font:inherit">Очистить корзину</button></div></div>
    <aside class="summary"><h2>Ваш заказ</h2>
      <div class="free-bar">${left ? `Добавьте ещё на <b>${fmt(left)}</b> — доставка будет бесплатной` : 'Доставка для вас бесплатная'}<i><b style="width:${Math.min(100, c.sub / FREE_FROM * 100)}%"></b></i></div>
      <form class="promo-form" id="promoForm"><input id="promo" placeholder="Промокод" aria-label="Промокод" value="${c.code}"><button class="btn sm" type="submit">Применить</button></form>
      <p class="err-note" id="promoMsg" role="status">${c.code ? 'Промокод ' + c.code + ' применён: −10%' : ''}</p>
      <div class="sum-row"><span>Товары</span><span>${fmt(c.sub)}</span></div>
      ${c.disc ? `<div class="sum-row disc"><span>Скидка по промокоду</span><span>−${fmt(c.disc)}</span></div>` : ''}
      <div class="sum-row"><span>Доставка</span>${c.ship ? `<span>${fmt(c.ship)}</span>` : '<span class="free">бесплатно</span>'}</div>
      <div class="sum-row total"><span>Итого</span><span>${fmt(c.total)}</span></div>
      <a class="btn full" href="checkout.html">Оформить заказ</a>
      <small class="muted">Промокод для демонстрации: FLORA10 (−10%). Бесплатная доставка от ${fmt(FREE_FROM)}.</small></aside></div>`;
  $('#promoForm').onsubmit = e => {
    e.preventDefault(); const v = $('#promo').value.trim().toUpperCase();
    if(!v){ store.set('promo',''); } else if(PROMOS[v]){ store.set('promo', v); toast('Промокод применён'); } else { $('#promoMsg').textContent = 'Такого промокода нет'; return; }
    drawCart();
  };
  $('#clear').onclick = clearCart;
}
root.onclick = e => {
  const b = e.target.closest('button'); if(!b) return;
  if(b.dataset.d) changeQty(b.dataset.key, +b.dataset.d);
  if(b.dataset.rm) removeLine(b.dataset.rm);
};
window.addEventListener('cart:change', drawCart);
drawCart();
const inCart = cart.map(i => i.id);
renderCards($('#upsell'), PRODUCTS.filter(p => !inCart.includes(p.id) && p.stock).sort((a,b) => b.n-a.n).slice(0,4));
