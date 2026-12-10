/* Adam J. — script.js
   Carregado no <head>: a classe "js" e o tema salvo são aplicados antes da
   primeira pintura, evitando "flash". O resto roda após o DOM estar pronto. */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch (e) { /* storage indisponível: segue o tema do sistema */ }

  var COLORS = ['blue', 'orange', 'green', 'yellow', 'purple'];

  function get(obj, path) {
    return path.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, obj);
  }
  function safeUrl(u) { return /^(https?:|mailto:|#|\/|\.)/i.test(u) ? u : '#'; }
  function color(c) { return COLORS.indexOf(c) > -1 ? c : 'blue'; }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* Preenche o HTML a partir do content.json (o HTML já traz o mesmo conteúdo
     como padrão, então o site funciona mesmo sem JS ou se o fetch falhar). */
  function hydrate(c) {
    document.querySelectorAll('[data-c]').forEach(function (n) {
      var v = get(c, n.dataset.c);
      if (typeof v === 'string') n.textContent = v;
    });
    document.querySelectorAll('[data-href]').forEach(function (n) {
      var v = get(c, n.dataset.href);
      if (typeof v === 'string') n.setAttribute('href', safeUrl(v));
    });
    var mail = document.querySelector('[data-mail]');
    if (mail && c.contact && /@/.test(c.contact.email)) mail.href = 'mailto:' + c.contact.email;
    if (c.site && c.site.title) document.title = c.site.title;

    var chips = document.getElementById('chips');
    if (chips && c.about && c.about.chips) {
      chips.replaceChildren.apply(chips, c.about.chips.map(function (x) {
        return el('span', 'chip bg-' + color(x.color), x.label);
      }));
    }
    var paras = document.getElementById('paras');
    if (paras && c.about && c.about.paragraphs) {
      paras.replaceChildren.apply(paras, c.about.paragraphs.map(function (t) { return el('p', null, t); }));
    }
    var track = document.getElementById('track');
    if (track && c.apps && c.apps.items) {
      track.replaceChildren.apply(track, c.apps.items.map(function (a) {
        var art = el('article', 'app');
        var slot = el('div', 'slot bg-' + color(a.color));
        if (a.image) {
          slot.classList.add('has-img');
          var img = el('img');
          img.src = a.image; img.alt = a.imageAlt || a.title; img.loading = 'lazy';
          slot.appendChild(img);
        } else {
          slot.textContent = a.placeholder || '';
        }
        var info = el('div', 'app-info'), txt = el('div');
        txt.appendChild(el('h3', null, a.title));
        txt.appendChild(el('p', null, a.description));
        (a.tags || []).forEach(function (t) { txt.appendChild(el('span', 'tag', t)); });
        var link = el('a', 'btn', a.linkLabel || 'Ver mais ↗');
        link.href = safeUrl(a.url || '#');
        info.appendChild(txt); info.appendChild(link);
        art.appendChild(slot); art.appendChild(info);
        return art;
      }));
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* Tema claro/escuro (salvo no navegador) */
    var btn = document.getElementById('tgl');
    btn.addEventListener('click', function () {
      var dark = root.dataset.theme ? root.dataset.theme === 'dark'
                                    : matchMedia('(prefers-color-scheme:dark)').matches;
      root.dataset.theme = dark ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    });

    /* Carrossel de aplicativos */
    var tr = document.getElementById('track'),
        p = document.getElementById('prev'),
        n = document.getElementById('next');
    function step() { var a = tr.querySelector('.app'); return a ? a.offsetWidth + 40 : 0; }
    function upd() {
      p.disabled = tr.scrollLeft < 4;
      n.disabled = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4;
    }
    p.addEventListener('click', function () { tr.scrollBy({ left: -step(), behavior: 'smooth' }); });
    n.addEventListener('click', function () { tr.scrollBy({ left: step(), behavior: 'smooth' }); });
    tr.addEventListener('scroll', upd, { passive: true });
    addEventListener('resize', upd);
    tr.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') n.click();
      if (e.key === 'ArrowLeft') p.click();
    });
    upd();

    /* Revelar elementos ao rolar */
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach(function (x) { io.observe(x); });

    /* Conteúdo vindo do content.json */
    fetch('content.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (c) { if (c) { hydrate(c); upd(); } })
      .catch(function () { /* mantém o conteúdo padrão do HTML */ });
  });
})();
