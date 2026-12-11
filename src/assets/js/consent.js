// Ads (Adcash) load only after the visitor accepts them. The choice is kept in localStorage.
(function () {
  var KEY = 'odjezdy-ads';
  var tag = document.querySelector('script[data-adcash]');
  if (!tag) return;
  var zone = tag.dataset.adcash;
  var loaded = false;
  var box = null;

  function get() { try { return localStorage.getItem(KEY); } catch (_) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (_) {} }

  function loadAds() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.id = 'aclib';
    s.src = 'https://acscdn.com/script/aclib.js';
    s.onload = function () { try { window.aclib.runAutoTag({ zoneId: zone }); } catch (_) {} };
    document.head.appendChild(s);
  }

  function close() { if (box) { box.remove(); box = null; } }

  function choose(v) {
    var was = get();
    set(v);
    close();
    if (v === 'yes') loadAds();
    else if (was === 'yes' || loaded) location.reload(); // stops the ad script already running on this page
  }

  function open() {
    if (box) return;
    var cur = get();
    box = document.createElement('section');
    box.className = 'consent';
    box.setAttribute('aria-label', 'Reklamy a cookies');
    box.innerHTML =
      '<p>Web zobrazuje reklamy sítě Adcash. Ta může ukládat cookies a sledovat, co si prohlížíte. ' +
      'Bez vašeho souhlasu se reklamy nenačtou. Samotný web cookies nepoužívá. ' +
      '<a href="/zasady-ochrany-osobnich-udaju-odjezdyonline/">Zásady ochrany osobních údajů</a></p>' +
      '<div class="consent-btns">' +
      '<button type="button" data-ads="yes"' + (cur === 'yes' ? ' aria-pressed="true"' : '') + '>Přijmout reklamy</button>' +
      '<button type="button" data-ads="no"' + (cur === 'no' ? ' aria-pressed="true"' : '') + '>Odmítnout</button>' +
      '</div>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ads]');
      if (b) choose(b.dataset.ads);
    });
    document.body.appendChild(box);
    var first = box.querySelector('button');
    if (first && cur) first.focus();
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-consent-open]')) open();
  });

  var v = get();
  if (v === 'yes') loadAds();
  else if (v !== 'no') open();
})();
