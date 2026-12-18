/* Избранное */
function drawFav(){
  const list = favs.map(byId).filter(Boolean);
  if(list.length){ renderCards($('#favList'), list); $('#favEmpty').innerHTML = ''; }
  else { $('#favList').innerHTML = ''; $('#favEmpty').innerHTML = `<div class="empty-big"><h3>Пока ничего не выбрано</h3><p>Нажмите на сердечко у понравившегося букета, и он появится здесь.</p><a class="btn" href="catalog.html">Перейти в каталог</a></div>`; }
}
window.addEventListener('fav:change', drawFav);
drawFav();
