/* Вход и регистрация без бэкенда: данные хранятся только в браузере */
const aroot = $('#accRoot');
function drawAcc(tab='in'){
  const u = store.get('user', null);
  if(u){
    aroot.innerHTML = `<div class="auth cabinet"><h2>Здравствуйте, ${esc(u.name || 'гость')}!</h2><p class="sub">${esc(u.email)}</p>
      <p class="muted">Здесь будут появляться ваши заказы и сохранённые адреса. Пока можно перейти к избранному или в каталог.</p>
      <a class="btn" href="favorites.html">Избранное</a><br><button class="btn ghost" id="out" style="margin-top:12px">Выйти</button></div>`;
    $('#out').onclick = () => { store.set('user', null); toast('Вы вышли из аккаунта'); drawAcc(); };
    return;
  }
  aroot.innerHTML = `<div class="auth"><div class="tablist" role="tablist"><button role="tab" data-t="in" id="ti" aria-controls="ap" aria-selected="${tab==='in'}">Вход</button><button role="tab" data-t="up" id="tu" aria-controls="ap" aria-selected="${tab==='up'}">Регистрация</button></div>
    <div id="ap" role="tabpanel" aria-labelledby="${tab==='in'?'ti':'tu'}">${tab === 'in' ? `
      <h2>С возвращением</h2><p class="sub">Войдите, чтобы видеть историю заказов и быстрее оформлять новые.</p>
      <form class="form" id="fin" novalidate><label>E-mail<input type="email" name="email" required autocomplete="email" placeholder="name@mail.ru"></label>
      <label>Пароль<input type="password" name="pass" required minlength="6" autocomplete="current-password"></label>
      <div class="links"><label class="check" style="margin:0"><input type="checkbox"> Запомнить меня</label><a href="contacts.html">Забыли пароль?</a></div>
      <button class="btn full" type="submit">Войти</button><p class="err-note" id="aerr" role="alert"></p></form>` : `
      <h2>Создать аккаунт</h2><p class="sub">Скидка 5% на первый заказ после регистрации.</p>
      <form class="form" id="fup" novalidate><label>Имя<input name="name" required autocomplete="name" placeholder="Анна"></label>
      <label>E-mail<input type="email" name="email" required autocomplete="email" placeholder="name@mail.ru"></label>
      <label>Пароль (не короче 6 символов)<input type="password" name="pass" required minlength="6" autocomplete="new-password"></label>
      <label class="check"><input type="checkbox" required> Согласен с обработкой персональных данных</label>
      <button class="btn full" type="submit">Зарегистрироваться</button><p class="err-note" id="aerr" role="alert"></p></form>`}</div></div>`;
  $$('[data-t]').forEach(b => b.onclick = () => drawAcc(b.dataset.t));
  const f = $('form'); f.onsubmit = e => {
    e.preventDefault();
    if(!f.checkValidity()){ $('#aerr').textContent = 'Проверьте поля: нужен корректный e-mail и пароль от 6 символов.'; return; }
    store.set('user', {name: f.elements.name ? f.elements.name.value : 'гость', email: f.elements.email.value});
    toast(tab === 'in' ? 'Вы вошли в аккаунт' : 'Аккаунт создан'); drawAcc();
  };
}
drawAcc(); observe();
