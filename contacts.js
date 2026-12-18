$('#contactForm').onsubmit = e => {
  e.preventDefault(); const f = e.target;
  if(!f.checkValidity()){ f.reportValidity(); return; }
  $('#cNote').textContent = 'Спасибо! Сообщение отправлено, мы свяжемся с вами в ближайшее время.'; $('#cNote').className = 'note ok'; f.reset();
};
