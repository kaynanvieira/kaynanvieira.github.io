(function () {
    var rain = document.getElementById('rain');
    if (!rain) return;
    var chars = ['0','1','{','}','<','>','/',';','=','$'];
    var count = window.innerWidth < 620 ? 10 : 18;
    for (var i = 0; i < count; i++) {
      var d = document.createElement('span');
      d.className = 'drop';
      d.textContent = chars[Math.floor(Math.random() * chars.length)];
      d.style.left = Math.random() * 100 + '%';
      d.style.animationDuration = (6 + Math.random() * 6) + 's';
      d.style.animationDelay = (Math.random() * 8) + 's';
      rain.appendChild(d);
    }
  })();

// Se a imagem de um projeto ainda não existir, mostra o placeholder do CSS
document.querySelectorAll('.thumb img').forEach(function (img) {
  function hide() { img.style.display = 'none'; }
  img.addEventListener('error', hide);
  if (img.complete && img.naturalWidth === 0) hide();
});

// Menu mobile (hambúrguer)
(function () {
  var toggle = document.getElementById('menuToggle');
  var menu = document.getElementById('navLinks');
  if (!toggle || !menu) return;

  function setOpen(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // fecha ao escolher um link
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });

  // fecha com Esc
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });

  // fecha ao tocar fora do menu
  document.addEventListener('click', function (e) {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
  });

  // se a tela voltar a ser larga, deixa o menu fechado
  window.addEventListener('resize', function () {
    if (window.innerWidth > 700) setOpen(false);
  });
})();