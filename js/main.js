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
