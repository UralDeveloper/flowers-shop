/* Оформление заказа без бэкенда: проверка полей и экран успеха */
const root = $('#coRoot'), saved = store.get('delivery', {});
const iso = x => x.toISOString().slice(0,10), today = iso(new Date());
const tm = new Date(); tm.setDate(tm.getDate()+1);
$('#ddate').min = today; $('#ddate').value = saved.date && saved.date >= today ? saved.date : iso(tm);
$('#dslot').innerHTML = SLOTS.map(s => `<option${saved.slot === s ? ' selected' : ''}>${s}</option>`).join('');
$('#ccard').value = saved.card || '';
$('#self').onchange = e => { $('#rcpt').hidden = e.target.checked; };
const user = store.get('user', null);
if(user){ $('[name=name]').value = user.name || ''; $('[name=email]').value = user.email || ''; }

function drawSum(){
  const c = calc();
  $('#coSum').innerHTML = `<h2>Ваш заказ</h2><div class="co-items">${c.ls.map(l => `<div class="mini"><a class="th" href="${pUrl(l.p)}">${imgOf(l.p)}</a><div>${l.p.name}<small>Размер ${l.size} · ${l.i.q} шт.</small></div><b>${fmt(l.sum)}</b></div>`).join('')}</div>
    <div class="sum-row"><span>Товары</span><span>${fmt(c.sub)}</span></div>
    ${c.disc ? `<div class="sum-row disc"><span>Промокод ${c.code}</span><span>−${fmt(c.disc)}</span></div>` : ''}
    <div class="sum-row"><span>Доставка</span>${c.ship ? `<span>${fmt(c.ship)}</span>` : '<span class="free">бесплатно</span>'}</div>
    <div class="sum-row total"><span>Итого</span><span>${fmt(c.total)}</span></div>
    <button class="btn full" type="submit" form="coForm" ${c.ls.length ? '' : 'disabled'}>Подтвердить заказ</button>
    <a class="btn-link center-link" href="cart.html">Изменить состав заказа</a>`;
}
if(!cart.length){
  root.innerHTML = `<div class="empty-big"><h3>Нечего оформлять</h3><p>Корзина пуста. Выберите букет в каталоге.</p><a class="btn" href="catalog.html">Перейти в каталог</a></div>`;
} else {
  drawSum();
  $('#coForm').onsubmit = e => {
    e.preventDefault();
    const f = e.target, bad = [...f.elements].find(x => x.willValidate && !x.checkValidity());
    if(bad){ $('#coErr').textContent = bad.type === 'checkbox' && bad.id === 'agree' ? 'Подтвердите согласие с условиями.' : 'Проверьте поле: ' + (bad.closest('label')?.firstChild?.textContent.trim() || 'обязательное поле'); bad.focus(); return; }
    const c = calc(), fd = new FormData(f), num = 'F-' + String(Date.now()).slice(-6);
    const dt = new Date(fd.get('date')).toLocaleDateString('ru-RU', {day:'numeric', month:'long'});
    clearCart(); store.set('delivery', {});
    root.innerHTML = `<div class="success"><div class="ok" aria-hidden="true">✓</div><h1>Спасибо за заказ!</h1>
      <p>Мы приняли заказ и уже подбираем цветы. Подтверждение отправим на ${esc(fd.get('email') || 'указанный телефон')}.</p>
      <div class="order">Заказ № ${num} · ${fmt(c.total)}</div>
      <p>Доставка: ${dt}, ${esc(fd.get('slot'))}<br>Адрес: ${esc(fd.get('street'))}${fd.get('flat') ? ', кв. ' + esc(fd.get('flat')) : ''}${fd.get('surprise') ? '<br>Получателю звонить не будем — это сюрприз.' : ''}</p>
      <div class="cta"><a class="btn" href="catalog.html">Продолжить покупки</a><a class="btn-link" href="index.html">На главную</a></div></div>`;
    document.title = 'Заказ принят — Цветочная мастерская'; scrollTo(0,0); $('.success h1').tabIndex = -1; $('.success h1').focus();
  };
  window.addEventListener('cart:change', () => { if($('#coSum')) drawSum(); });
}
