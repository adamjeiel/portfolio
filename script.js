/* Adam J. — script.js
   Carregado no <head>: aplica a classe "js" e o tema salvo antes da primeira pintura.
   Todo o texto vem do content.json (ou de window.__CONTENT__, se embutido). */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch (e) { /* storage indisponível: segue o tema do sistema */ }

  function get(o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); }
  function safeUrl(u) { return /^(https?:|mailto:|#|\/|\.)/i.test(u) ? u : '#'; }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  /* **trecho** vira <strong>; todo o resto continua texto puro */
  function rich(tag, text) {
    var n = el(tag);
    String(text).split('**').forEach(function (part, i) {
      if (!part) return;
      if (i % 2) n.appendChild(el('strong', null, part)); else n.appendChild(document.createTextNode(part));
    });
    return n;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fill(id, items) { var n = document.getElementById(id); if (n) n.replaceChildren.apply(n, items); }

  var C = {};
  function hydrate(c) {
    C = c;
    document.querySelectorAll('[data-c]').forEach(function (n) {
      var v = get(c, n.dataset.c);
      if (typeof v === 'string') n.textContent = v;
    });
    document.querySelectorAll('[data-href]').forEach(function (n) {
      var v = get(c, n.dataset.href);
      if (typeof v === 'string') n.setAttribute('href', safeUrl(v));
    });
    document.querySelectorAll('[data-mail]').forEach(function (n) {
      if (c.contact && /@/.test(c.contact.email)) n.href = 'mailto:' + c.contact.email;
    });
    if (c.site && c.site.title) document.title = c.site.title;
    if (c.site && c.site.description) {
      var md = document.querySelector('meta[name="description"]'); if (md) md.content = c.site.description;
      var og = document.querySelector('meta[property="og:description"]'); if (og) og.content = c.site.description;
    }
    var ph = document.getElementById('row-phone');
    if (ph) ph.hidden = !c.contact || !c.contact.phone || /^\[/.test(c.contact.phone);

    if (c.nav) fill('nav', c.nav.map(function (x) {
      var a = el('a', null, x.label); a.href = safeUrl(x.href); return a;
    }));
    if (c.skills && c.skills.groups) fill('skills', c.skills.groups.map(function (g) {
      var box = el('div', 'skgrp'), ul = el('ul');
      box.appendChild(el('h3', null, g.title));
      g.items.forEach(function (x) {
        var li = el('li'); li.appendChild(el('span', 'nm', x.name));
        if (x.level) { li.appendChild(el('span', 'ld')); li.appendChild(el('span', 'lv', x.level)); }
        ul.appendChild(li);
      });
      box.appendChild(ul); return box;
    }));
    if (c.about && c.about.paragraphs) fill('paras', c.about.paragraphs.map(function (t) { return rich('p', t); }));
    if (c.apps && c.apps.items) {
      var total = c.apps.items.length;
      fill('projs', c.apps.items.map(function (a, i) {
        var art = el('article', 'proj');
        var slot = el('div', 'slot');
        if (a.image) {
          slot.classList.add('has-img');
          var img = el('img'); img.src = a.image; img.alt = a.imageAlt || a.title; img.loading = 'lazy';
          slot.appendChild(img);
        } else { slot.textContent = a.placeholder || ''; }
        var f = el('div', 'pf'), b = el('div', 'pb'), dl = el('dl', 'dl');
        f.appendChild(el('p', 'num', pad(i + 1) + ' / ' + pad(total)));
        var pt = el('div', 'pt'); pt.appendChild(el('h3', null, a.title)); pt.appendChild(el('p', null, a.description)); b.appendChild(pt);
        function row(k, v) { var r = el('div', 'r'); r.appendChild(el('dt', null, k)); var dd = el('dd'); dd.appendChild(v); r.appendChild(dd); dl.appendChild(r); }
        row((c.labels && c.labels.stack) || 'Stack', document.createTextNode((a.tags || []).join(' / ')));
        var link = el('a', null, a.linkLabel || 'Abrir →'); link.href = safeUrl(a.url || '#');
        row((c.labels && c.labels.link) || 'Link', link);
        b.appendChild(dl); f.appendChild(b);
        art.appendChild(slot); art.appendChild(f);
        return art;
      }));
    }
    if (c.industry && c.industry.items) fill('ind', c.industry.items.map(function (x, i) {
      var d = el('article');
      d.appendChild(el('p', 'num', pad(i + 1)));
      d.appendChild(el('h3', null, x.title));
      if (x.stat) d.appendChild(el('p', 'stat', x.stat));
      d.appendChild(el('p', null, x.description));
      return d;
    }));
    var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  }

  /* celular: o menu rola na horizontal; mantém o link atual à vista e esconde o degradê no fim */
  function centerLink(a) {
    var nav = document.getElementById('nav');
    if (!nav || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({ left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
  }
  function navEdge() {
    var nav = document.getElementById('nav');
    if (nav) nav.toggleAttribute('data-end', nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 2);
  }
  /* cor da barra do navegador no celular acompanha o tema */
  function themeColor() {
    var m = document.querySelector('meta[name="theme-color"]');
    var bg = getComputedStyle(root).getPropertyValue('--bg').trim();
    if (m && bg) m.setAttribute('content', bg);
  }

  /* marca no menu a seção visível */
  function watchSections() {
    var links = [].slice.call(document.querySelectorAll('#nav a'));
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        if (e.target.id === 'topo') { /* no topo nenhum link fica ativo; menu volta ao início */
          links.forEach(function (a) { a.removeAttribute('aria-current'); });
          var nv = document.getElementById('nav'); if (nv) nv.scrollTo({ left: 0, behavior: 'smooth' });
          return;
        }
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + e.target.id) { a.setAttribute('aria-current', 'true'); centerLink(a); }
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    links.forEach(function (a) {
      var s = document.querySelector(a.getAttribute('href'));
      if (s) io.observe(s);
    });
    var topo = document.getElementById('topo'); if (topo) io.observe(topo);
  }

  function go(c) {
    hydrate(c); watchSections();
    var nav = document.getElementById('nav');
    if (nav) { nav.addEventListener('scroll', navEdge, { passive: true }); addEventListener('resize', navEdge); navEdge(); }
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('tgl').addEventListener('click', function () {
      var dark = root.dataset.theme ? root.dataset.theme === 'dark'
                                    : matchMedia('(prefers-color-scheme:dark)').matches;
      root.dataset.theme = dark ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
      themeColor();
    });
    themeColor();

    var copy = document.getElementById('copy');
    copy.addEventListener('click', function () {
      var mail = C.contact && C.contact.email; if (!mail) return;
      var done = function () {
        copy.textContent = C.contact.copiedLabel || 'Copiado';
        setTimeout(function () { copy.textContent = C.contact.copyLabel || 'Copiar'; }, 2000);
      };
      try { navigator.clipboard.writeText(mail).then(done, function () {}); } catch (e) {}
    });

    if (window.__CONTENT__) go(window.__CONTENT__);
    else fetch('content.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (c) { if (c) go(c); })
      .catch(function () { /* sem conteúdo: mantém só a estrutura */ });
  });
})();
