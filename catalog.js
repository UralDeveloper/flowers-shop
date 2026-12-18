/* Каталог: фильтры, сортировка, «показать ещё». Состояние хранится в адресной строке. */
const PAGE_SIZE = 6;
const qs = new URLSearchParams(location.search);
const state = {q: qs.get('q') || '', cats: qs.get('cat') ? qs.get('cat').split(',') : [], min: '', max: '', stock: false, sale: qs.get('sale') === '1', sort: 'pop', shown: PAGE_SIZE};
const CATS = [...new Set(PRODUCTS.map(p => p.cat))];

$('#fcats').innerHTML = CATS.map(c => `<label class="check"><input type="checkbox" name="cat" value="${c}"><span>${c}</span><small>${PRODUCTS.filter(p => p.cat === c).length}</small></label>`).join('');

function readForm(){
  state.q = $('#fq').value.trim(); state.cats = $$('[name=cat]:checked').map(x => x.value);
  state.min = $('#pmin').value; state.max = $('#pmax').value; state.stock = $('#fstock').checked; state.sale = $('#fsale').checked; state.sort = $('#sort').value;
}
function writeForm(){
  $('#fq').value = state.q; $$('[name=cat]').forEach(x => x.checked = state.cats.includes(x.value));
  $('#pmin').value = state.min; $('#pmax').value = state.max; $('#fstock').checked = state.stock; $('#fsale').checked = state.sale; $('#sort').value = state.sort;
}
const plural = (n, a) => a[n%10===1 && n%100!==11 ? 0 : (n%10>=2 && n%10<=4 && (n%100<10 || n%100>=20) ? 1 : 2)];
function filtered(){
  const q = state.q.toLowerCase(), min = +state.min || 0, max = +state.max || Infinity;
  let r = PRODUCTS.filter(p => (!q || (p.name + ' ' + p.cat + ' ' + p.comp.join(' ')).toLowerCase().includes(q)) && (!state.cats.length || state.cats.includes(p.cat)) && p.price >= min && p.price <= max && (!state.stock || p.stock) && (!state.sale || p.old));
  const s = {pop:(a,b) => b.n-a.n, asc:(a,b) => a.price-b.price, desc:(a,b) => b.price-a.price, new:(a,b) => b.id-a.id}[state.sort];
  return r.sort(s);
}
function render(){
  const r = filtered(), part = r.slice(0, state.shown);
  $('#found').innerHTML = `Найдено: <b>${r.length}</b> ${plural(r.length, ['букет','букета','букетов'])}`;
  if(r.length) renderCards($('#list'), part);
  else $('#list').innerHTML = `<li style="grid-column:1/-1"><div class="empty-big"><h3>Ничего не нашли</h3><p>Попробуйте изменить цену или снять часть фильтров.</p><button class="btn" id="emptyReset" type="button">Сбросить фильтры</button></div></li>`;
  $('#more').innerHTML = r.length > part.length ? `<button class="btn ghost" id="moreBtn" type="button">Показать ещё</button><small>Показано ${part.length} из ${r.length}</small>` : (r.length > PAGE_SIZE ? `<small>Показаны все ${r.length}</small>` : '');
  const chips = [];
  if(state.q) chips.push(['q', `«${esc(state.q)}»`]);
  state.cats.forEach(c => chips.push(['cat:'+c, c]));
  if(state.min || state.max) chips.push(['price', `Цена ${state.min || 0}–${state.max || '∞'} ₽`]);
  if(state.stock) chips.push(['stock','В наличии']); if(state.sale) chips.push(['sale','Со скидкой']);
  $('#active').innerHTML = chips.map(([k,t]) => `<button type="button" class="chip" data-chip="${k}">${t} <span aria-hidden="true">×</span><span class="sr" hidden>убрать</span></button>`).join('');
  const u = new URLSearchParams(); if(state.q) u.set('q', state.q); if(state.cats.length) u.set('cat', state.cats.join(',')); if(state.sale) u.set('sale','1');
  history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : ''));
  observe();
}
function reset(){ Object.assign(state, {q:'', cats:[], min:'', max:'', stock:false, sale:false, shown:PAGE_SIZE}); writeForm(); render(); }
$('#fform').addEventListener('input', () => { readForm(); state.shown = PAGE_SIZE; render(); });
$('#fform').addEventListener('submit', e => e.preventDefault());
$('#freset').onclick = e => { e.preventDefault(); reset(); };
$('#sort').onchange = () => { readForm(); render(); };
$('#ftoggle').onclick = () => { const f = $('#filters'); f.classList.toggle('open'); $('#ftoggle').setAttribute('aria-expanded', f.classList.contains('open')); };
document.addEventListener('click', e => {
  if(e.target.id === 'moreBtn'){ state.shown += PAGE_SIZE; render(); }
  if(e.target.id === 'emptyReset') reset();
  const c = e.target.closest('[data-chip]'); if(!c) return; const k = c.dataset.chip;
  if(k === 'q') state.q = ''; else if(k.startsWith('cat:')) state.cats = state.cats.filter(x => x !== k.slice(4));
  else if(k === 'price'){ state.min = state.max = ''; } else if(k === 'stock') state.stock = false; else if(k === 'sale') state.sale = false;
  writeForm(); render();
});
if(qs.get('q') === null && qs.has('search')) openSearch();
writeForm(); render();
