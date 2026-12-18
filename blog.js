/* Список записей с фильтром по рубрике */
const RUBS = ['Все', ...new Set(POSTS.map(p => p.cat))];
let rub = new URLSearchParams(location.search).get('cat') || 'Все';
if(!RUBS.includes(rub)) rub = 'Все';
function drawPosts(){
  $('#cats').innerHTML = RUBS.map(r => `<button type="button" class="chip btnlike${r === rub ? ' on' : ''}" data-r="${r}" aria-pressed="${r === rub}">${r}</button>`).join('');
  $('#plist').innerHTML = POSTS.filter(p => rub === 'Все' || p.cat === rub).map(p => `<article class="post"><a class="pimg" href="post.html?id=${p.id}"><img src="img/${p.img}.jpg" alt="" loading="lazy"><span>${p.cat}</span></a><small>${p.date} · ${p.min} мин чтения</small><h3><a href="post.html?id=${p.id}">${p.title}</a></h3><p class="muted" style="font-size:.92rem">${p.lead}</p></article>`).join('');
}
$('#cats').onclick = e => { const b = e.target.closest('[data-r]'); if(b){ rub = b.dataset.r; drawPosts(); $(`[data-r="${rub}"]`).focus(); } };
drawPosts();
