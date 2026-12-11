---
title: "Elektrická páteř 2026: změna dopravce v Ústeckém kraji"
date: "2026-12-11T12:00:00.000Z"
categories: ["Z mého okolí"]
lines: ["U1", "U3", "U32", "U51", "U54"]
author: "mxnticek"
lead: "Od neděle 13. prosince 2026 přebírá pět páteřních železničních linek v Ústeckém kraji RegioJet. České dráhy v kraji jezdí dál na dalších linkách."
description: "Od 13. 12. 2026 jezdí na linkách U1, U3, U32, U51 a U54 RegioJet místo Českých drah. Linky, vlaky, pokladny, jízdenky a další změny v Ústeckém kraji."
permalink: "/elektricka-pater/"
templateEngineOverride: njk
---
{#- facts live in src/_data/pater.json; each one names its source -#}
{%- macro srcs(ids) -%}
{%- for id in ids %}{% set s = pater.sources[id] %}<a class="src" href="#src-{{ id }}" title="{{ s.title }}">({{ s.n }})</a>{% endfor -%}
{%- endmacro -%}
{%- macro badge(st) -%}
{%- if st == "ok" %}<span class="st st-ok">OVĚŘENO</span>{% elif st == "plan" %}<span class="st st-plan">STARŠÍ PLÁN</span>{% else %}<span class="st st-wait">ČEKÁME NA ODPOVĚĎ</span>{% endif -%}
{%- endmacro -%}
<p class="countdown" data-start="{{ pater.start }}" aria-live="polite">Nový jízdní řád platí od 13. 12. 2026.</p>

<p class="note">Nezávislý informační přehled odjezdy.online, nikoliv oficiální stránka dopravce ani Ústeckého kraje. Údaje ověřeny {{ pater.checked }}. U každého údaje je odkaz na zdroj. Neověřené věci jsou označené.</p>

<h2>Linky, které přebírá RegioJet</h2>
<p>Elektrická páteř: smlouva s Ústeckým krajem na 15 let {{ srcs(["kraj-dec"]) }}. Dosavadní dopravce: České dráhy.</p>
<table class="pater-table lines">
  <thead><tr><th>Linka</th><th>Trasa</th><th>Co se mění</th></tr></thead>
  <tbody>
  {%- for l in pater.lines %}
    <tr><td>{% linka l.line %}</td><td>{{ l.route or "Trasu doplníme." }}</td><td>{{ l.change or "Kraj neuvádí." }} {{ srcs(l.src) }}</td></tr>
  {%- endfor %}
  </tbody>
</table>

<h2>Nové vlaky</h2>
<p>{{ pater.faq[3].a }} {{ srcs(["kraj-dec"]) }} Kraj v listopadu uvedl, že RegioJet převzal všech osm třívozových jednotek a že poslední dvouvozové převezme 19. listopadu {{ srcs(["kraj-rj"]) }}.</p>

<h2>Pokladny</h2>
<ul class="pater-list">
{%- for o in pater.offices %}
  <li>{{ badge(o.status) }} {{ o.text }} {{ srcs(o.src) }}</li>
{%- endfor %}
</ul>

<table class="pater-table offices">
  <caption class="sr-only">Pokladny RegioJetu a otevírací doba</caption>
  <thead><tr><th>Stanice</th><th>Přepážek ve špičce</th><th>Po–Pá</th><th>So</th><th>Ne</th></tr></thead>
  <tbody>
  {%- for o in pater.officeTable %}
    <tr><td>{{ o.station }}</td><td data-l="Přepážek ve špičce: ">{{ o.counters }}</td><td data-l="Po–Pá ">{{ o.wd }}</td><td data-l="So ">{{ o.sa }}</td><td data-l="Ne ">{{ o.su }}</td></tr>
  {%- endfor %}
  </tbody>
</table>
<p>Zdroj: {{ srcs(pater.officeTableSrc) }}</p>

<h2>Jízdenky a tarif</h2>
<ul class="pater-list">
{%- for t in pater.tickets %}
  <li>{{ badge(t.status) }} {{ t.text }} {{ srcs(t.src) }}</li>
{%- endfor %}
</ul>

<h2>Změny na železnici v Ústeckém kraji</h2>
<p>{{ pater.network.intro.text }} {{ srcs(pater.network.intro.src) }}</p>
{%- for g in pater.network.groups %}
<h3>{{ g.title }}</h3>
<table class="pater-table">
  <thead><tr><th>Linka</th><th>Změna</th></tr></thead>
  <tbody>
  {%- for o in g.items %}
    <tr><td>{{ o.what }}</td><td>{{ o.change }} {{ srcs(o.src) }}</td></tr>
  {%- endfor %}
  </tbody>
</table>
{%- endfor %}

<h2>Co říkají smlouvy</h2>
<ul class="pater-list">
{%- for c in pater.contracts %}
  <li>{{ c.text }} {{ srcs(c.src) }}</li>
{%- endfor %}
</ul>

<h2>Časté otázky</h2>
{%- for f in pater.faq %}
<details class="faq"><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details>
{%- endfor %}

<h2>Zdroje</h2>
<p>Všechny ověřeny {{ pater.checked }}.</p>
<ul class="pater-src">
{%- for id, s in pater.sources %}
  <li id="src-{{ id }}"><span class="src">({{ s.n }})</span> <a href="{{ s.url }}" rel="noopener">{{ s.title }}</a></li>
{%- endfor %}
</ul>
<p>Víte o něčem, co tu chybí nebo nesedí? Napište na <a href="mailto:info@odjezdy.online">info@odjezdy.online</a>.</p>

<script>
(function () {
  var el = document.querySelector('.countdown'); if (!el) return;
  var t = Date.parse(el.dataset.start);
  function n(v, one, few, many) { return v + ' ' + (v === 1 ? one : v >= 2 && v <= 4 ? few : many); }
  function upd() {
    var ms = t - Date.now();
    if (ms <= 0) { el.textContent = 'Nový jízdní řád platí od neděle 13. 12. 2026.'; return; }
    var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    el.textContent = 'Do změny zbývá ' + n(d, 'den', 'dny', 'dní') + ', ' + n(h, 'hodina', 'hodiny', 'hodin') + ' a ' + n(m, 'minuta', 'minuty', 'minut') + '.';
    setTimeout(upd, 30000);
  }
  upd();
})();
</script>
