(function () {
  var root = document.documentElement;
  var btn = document.getElementById('lang');
  function apply(lang) {
    root.setAttribute('lang', lang);
    if (btn) btn.textContent = lang === 'ko' ? 'EN' : '한국어';
  }
  var saved = 'ko';
  try { saved = localStorage.getItem('gs-lang') || 'ko'; } catch (e) {}
  apply(saved === 'en' ? 'en' : 'ko');
  if (btn) btn.addEventListener('click', function () {
    var next = root.getAttribute('lang') === 'ko' ? 'en' : 'ko';
    apply(next);
    try { localStorage.setItem('gs-lang', next); } catch (e) {}
  });
})();
