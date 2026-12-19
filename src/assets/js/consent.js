// Third-party scripts load only after the visitor allows them, separately for
// ads (Adcash) and visit measurement (Google Analytics). Choices are kept in localStorage.
(function () {
  var tag = document.querySelector('script[data-adcash],script[data-ga]');
  if (!tag) return;
  var zone = tag.dataset.adcash || '';
  var gaId = tag.dataset.ga || '';
  var K_ADS = 'odjezdy-ads', K_GA = 'odjezdy-stats';
  var adsLoaded = false, gaLoaded = false, box = null;

  function get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }

  function loadAds() {
    if (adsLoaded || !zone) return;
    adsLoaded = true;
    var s = document.createElement('script');
    s.id = 'aclib';
    s.src = 'https://acscdn.com/script/aclib.js';
    s.onload = function () { try { window.aclib.runAutoTag({ zoneId: zone }); } catch (_) {} };
    document.head.appendChild(s);
  }

  function loadGa() {
    if (gaLoaded || !gaId) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', gaId);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
    document.head.appendChild(s);
  }

  function dropGaCookies() {
    var host = location.hostname.split('.');
    var domains = ['', location.hostname];
    if (host.length > 2) domains.push('.' + host.slice(-2).join('.'));
    else domains.push('.' + location.hostname);
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n === '_ga' || n.indexOf('_ga_') === 0 || n === '_gid' || n === '_gat') {
        domains.forEach(function (d) {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }

  function close() { if (box) { box.remove(); box = null; } }

  function save(ads, stats) {
    var wasAds = get(K_ADS) === 'yes' || adsLoaded, wasGa = get(K_GA) === 'yes' || gaLoaded;
    if (zone) set(K_ADS, ads ? 'yes' : 'no');
    if (gaId) set(K_GA, stats ? 'yes' : 'no');
    close();
    if ((zone && !ads && wasAds) || (gaId && !stats && wasGa)) {
      if (gaId && !stats) dropGaCookies();
      location.reload(); // stops scripts already running on this page
      return;
    }
    if (ads) loadAds();
    if (stats) loadGa();
  }

  function row(id, title, text, on) {
    return '<label class="consent-opt"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '> ' +
      '<span><b>' + title + '</b> ' + text + '</span></label>';
  }

  function open() {
    if (box) return;
    var curAds = get(K_ADS), curGa = get(K_GA);
    box = document.createElement('section');
    box.className = 'consent';
    box.setAttribute('aria-label', 'Reklamy, měření návštěvnosti a cookies');
    box.innerHTML =
      '<p>Samotný web cookies nepoužívá. Bez vašeho souhlasu se nenačte nic od třetích stran. Můžete povolit:</p>' +
      (zone ? row('c-ads', 'Reklamy', '(Adcash): síť může ukládat cookies a sledovat, co si prohlížíte.', curAds === 'yes') : '') +
      (gaId ? row('c-ga', 'Měření návštěvnosti', '(Google Analytics): počítá návštěvy a čtené stránky, Google k tomu ukládá cookies.', curGa === 'yes') : '') +
      '<p><a href="/zasady-ochrany-osobnich-udaju-odjezdyonline/">Zásady ochrany osobních údajů</a></p>' +
      '<div class="consent-btns">' +
      '<button type="button" data-act="all">Přijmout vše</button>' +
      '<button type="button" data-act="sel">Uložit výběr</button>' +
      '<button type="button" data-act="none">Odmítnout vše</button>' +
      '</div>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b) return;
      var a = box.querySelector('#c-ads'), g = box.querySelector('#c-ga');
      if (b.dataset.act === 'all') save(true, true);
      else if (b.dataset.act === 'none') save(false, false);
      else save(!!(a && a.checked), !!(g && g.checked));
    });
    document.body.appendChild(box);
    if (curAds || curGa) { var first = box.querySelector('button'); if (first) first.focus(); }
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-consent-open]')) open();
  });

  if (get(K_ADS) === 'yes') loadAds();
  if (get(K_GA) === 'yes') loadGa();
  if ((zone && get(K_ADS) === null) || (gaId && get(K_GA) === null)) open();
})();
