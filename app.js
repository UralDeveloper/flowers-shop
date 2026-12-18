/* Главная: наполнение секций. Общие данные — data.js, шапка/корзина — shared.js */
renderCards($('#rail1'), PRODUCTS.slice(0,6), true);
renderCards($('#rail2'), PRODUCTS.slice(6,10));
renderCards($('#deal'), [0,2,4,6,8,1,10,9].map(i => PRODUCTS[i]));
$('#occ').innerHTML = OCC.map(([t,i,n,u]) => `<a class="o" href="${u}"><i data-ico="${i}"></i><b>${t}</b><small>${n} букетов</small></a>`).join('');
$('#reviews').innerHTML = REVIEWS.map(([h,t,w]) => `<article class="rev"><div class="stars" aria-label="Оценка 5 из 5">★★★★★</div><h4>${h}</h4><p>${t}</p><div class="who"><i></i><div><b>${w}</b><small>Клиент</small></div></div></article>`).join('');
$('#posts').innerHTML = POSTS.slice(0,3).map(p => `<article class="post"><a class="pimg" href="post.html?id=${p.id}"><img src="img/${p.img}.jpg" alt="" loading="lazy"><span>${p.cat}</span></a><small>${p.date} · ${p.min} мин чтения</small><h3><a href="post.html?id=${p.id}">${p.title}</a></h3></article>`).join('');
$('#insta').innerHTML = Array.from({length:6},(_,i) => `<a href="https://vk.ru/linnik_flowers" target="_blank" rel="noopener" aria-label="Фото во ВКонтакте">${imgOf(PRODUCTS[(i*5+1)%12])}</a>`).join('');
$$('[data-art]').forEach(el => { el.innerHTML = imgOf(byId(+el.dataset.art)); });
const words = ['День рождения','Свадьба','Годовщина','Спасибо','Выпускной','Новоселье'];
const mq = words.map(w => `<span>${w}</span><span><i>✿</i></span>`).join('');
['mq1','mq2','mq3'].forEach(id => $('#'+id).innerHTML = mq.repeat(4));
fillIcons(); observe();

$('#customForm').onsubmit = e => { e.preventDefault(); $('#formNote').textContent = 'Спасибо! Мы перезвоним в ближайшее время.'; e.target.reset(); };
$('#sub').onsubmit = e => { e.preventDefault(); toast('Спасибо за подписку!'); e.target.reset(); };

/* таймеры: до 8 марта */
const now = new Date(), target = new Date(now.getMonth() > 2 || (now.getMonth()===2 && now.getDate()>8) ? now.getFullYear()+1 : now.getFullYear(), 2, 8).getTime();
const pad = n => String(n).padStart(2,'0');
function tick(){
  const s = Math.max(0, Math.floor((target - Date.now())/1000));
  const v = {d:Math.floor(s/86400), h:Math.floor(s%86400/3600), m:Math.floor(s%3600/60), s:s%60};
  const c = $$('#count b'); [v.d,v.h,v.m,v.s].forEach((x,i) => c[i].textContent = pad(x));
  $$('.timer span').forEach(el => { el.firstChild.textContent = pad(v[el.dataset.t]); });
}
tick(); setInterval(tick, 1000);
