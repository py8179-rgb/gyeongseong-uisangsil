(function () {
  var root = document.documentElement;
  var btn = document.getElementById('lang');
  var ORDER = ['ko', 'en', 'zh'];
  var LABEL = { ko: 'EN', en: '中文', zh: '한국어' };   /* 누르면 넘어갈 언어 */
  function apply(lang) {
    root.setAttribute('lang', lang === 'zh' ? 'zh' : lang);
    if (btn) btn.textContent = LABEL[lang];
  }
  var saved = 'ko';
  try { saved = localStorage.getItem('gs-lang') || 'ko'; } catch (e) {}
  if (ORDER.indexOf(saved) < 0) saved = 'ko';
  apply(saved);
  if (btn) btn.addEventListener('click', function () {
    var cur = root.getAttribute('lang');
    var next = ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length];
    apply(next);
    try { localStorage.setItem('gs-lang', next); } catch (e) {}
  });
})();
