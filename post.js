/* Статья: post.html?id=N */
const post = POSTS.find(p => p.id === +new URLSearchParams(location.search).get('id'));
const proot = $('#postRoot');
if(!post){
  proot.innerHTML = `<section class="sec"><div class="wrap"><div class="empty-big"><h3>Статья не найдена</h3><p>Возможно, ссылка устарела.</p><a class="btn" href="blog.html">Ко всем записям</a></div></div></section>`;
} else {
  const i = POSTS.indexOf(post), prev = POSTS[i-1], next = POSTS[i+1];
  document.title = post.title + ' — Цветочная мастерская';
  const rel = POSTS.filter(p => p !== post).slice(0,3);
  proot.innerHTML = `
  <section class="page-head"><div class="wrap"><nav class="crumbs" aria-label="Хлебные крошки"><a href="index.html">Главная</a><a href="blog.html">Журнал</a><span aria-current="page">${post.cat}</span></nav><h1>${post.title}</h1></div></section>
  <section class="sec" style="padding-top:40px"><div class="wrap"><article class="article">
    <div class="article-meta"><a href="blog.html?cat=${encodeURIComponent(post.cat)}" class="btn-link">${post.cat}</a><span>${post.date}</span><span>${post.min} мин чтения</span><span>Игорь Линник</span></div>
    <div class="cover"><img src="img/${post.img}.jpg" alt=""></div>
    <p class="lead-p">${post.lead}</p>
    <nav class="toc" aria-label="Содержание"><h4>Содержание</h4><ol>${post.body.map((s,k) => `<li><a href="#s${k+1}">${s.h}</a></li>`).join('')}</ol></nav>
    ${post.body.map((s,k) => `<h2 id="s${k+1}">${s.h}</h2>${s.p.map(t => `<p>${t}</p>`).join('')}`).join('')}
    <div class="share"><span>Поделиться:</span><button type="button" id="copyLink">Скопировать ссылку</button><a class="btn-link" href="https://vk.ru/linnik_flowers" target="_blank" rel="noopener">Мы во ВКонтакте</a></div>
    <div class="pn">${prev ? `<a href="post.html?id=${prev.id}"><small>← Предыдущая</small><b>${prev.title}</b></a>` : '<span></span>'}${next ? `<a href="post.html?id=${next.id}" style="text-align:right"><small>Следующая →</small><b>${next.title}</b></a>` : ''}</div>
  </article></div></section>
  <section class="sec soft"><div class="wrap"><div class="head split reveal"><div><p class="eyebrow">Читайте также</p><h2>Другие записи</h2></div><a class="btn-link" href="blog.html">Все записи →</a></div>
    <div class="posts">${rel.map(p => `<article class="post"><a class="pimg" href="post.html?id=${p.id}"><img src="img/${p.img}.jpg" alt="" loading="lazy"><span>${p.cat}</span></a><small>${p.date}</small><h3><a href="post.html?id=${p.id}">${p.title}</a></h3></article>`).join('')}</div></div></section>`;
  $('#copyLink').onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(() => toast('Ссылка скопирована'), () => toast('Скопируйте адрес из строки браузера')); };
  observe();
}
