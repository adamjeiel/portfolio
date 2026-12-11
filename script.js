/**
 * script.js — Preenche a homepage a partir do config.json.
 * As seções são renderizadas na ordem definida em config.secoes.
 */
import { inicializar, el, link } from './components.js';

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** <img> com lazy-loading e fallback visual caso o arquivo não exista. */
function imagem(src, alt, classe = '', prioridade = false) {
  return el('img', {
    class: classe,
    src,
    alt,
    loading: prioridade ? 'eager' : 'lazy',
    decoding: 'async',
    onerror: (e) => e.target.classList.add('img-falhou'),
  });
}

/** Estrutura padrão de uma seção com título acessível. */
function secao(id, titulo, ...conteudo) {
  const idTitulo = `titulo-${id}`;
  return el('section', { id, class: 'secao', 'aria-labelledby': idTitulo },
    el('h2', { id: idTitulo }, titulo),
    ...conteudo);
}

/* ------------------------------------------------------------------ */
/* Renderizadores de seção (um por id em config.secoes)                */
/* ------------------------------------------------------------------ */

const renderizadores = {
  hero(config) {
    const { nome, frase } = config.identidade;
    return el('section', { id: 'topo', class: 'hero', 'aria-labelledby': 'titulo-hero' },
      el('h1', { id: 'titulo-hero' }, nome),
      el('p', { class: 'frase' }, frase),
      el('ul', { class: 'redes', 'aria-label': 'Redes sociais' },
        (config.redes ?? []).map((r) => el('li', {}, link(r.nome, r.url)))));
  },

  sobre(config, s) {
    const { resumo, foto, fotoAlt, nome } = config.identidade;
    return secao('sobre', s.titulo,
      el('div', { class: 'sobre' },
        foto ? imagem(foto, fotoAlt || `Foto de ${nome}`, 'retrato') : null,
        el('p', {}, resumo)));
  },

  apps(config, s) {
    const cartoes = (config.apps ?? []).map((app) =>
      el('article', { class: 'cartao' },
        imagem(app.imagem, `Captura de tela do app ${app.nome}`, 'cartao-img'),
        el('div', { class: 'cartao-corpo' },
          el('h3', {}, app.nome),
          el('p', {}, app.descricao),
          el('ul', { class: 'stack', 'aria-label': 'Tecnologias usadas' },
            (app.stack ?? []).map((t) => el('li', {}, t))),
          app.github
            ? link('Ver no GitHub', app.github, 'botao')
            : null)));
    return secao('apps', s.titulo, el('div', { class: 'grade' }, cartoes));
  },

  design(config, s) {
    const figuras = (config.design ?? []).map((item) => {
      const img = imagem(item.imagem, item.legenda, 'figura-img');
      return el('figure', { class: 'figura' },
        item.link ? link(img, item.link, 'figura-link') : img,
        el('figcaption', {}, item.legenda));
    });
    return secao('design', s.titulo, el('div', { class: 'grade' }, figuras));
  },

  escrita(config, s) {
    const itens = (config.escrita ?? []).map((t) =>
      el('li', { class: 'texto' },
        el('h3', {}, t.link ? link(t.titulo, t.link) : t.titulo),
        el('p', {}, t.legenda)));
    return secao('escrita', s.titulo, el('ul', { class: 'lista-textos' }, itens));
  },
};

/* ------------------------------------------------------------------ */
/* Início                                                              */
/* ------------------------------------------------------------------ */

async function iniciar() {
  const principal = document.getElementById('conteudo');
  try {
    const config = await inicializar();

    const blocos = (config.secoes ?? []).map((s) => {
      const render = renderizadores[s.id];
      if (!render) {
        console.warn(`Seção desconhecida no config.json: "${s.id}"`);
        return null;
      }
      return render(config, s);
    });

    principal.replaceChildren(...blocos.filter(Boolean));
  } catch (erro) {
    console.error(erro);
    principal.replaceChildren(
      el('p', { class: 'erro', role: 'alert' },
        'Não foi possível carregar o conteúdo. Se estiver testando localmente, ' +
        'sirva a pasta com um servidor (ex.: python3 -m http.server).'));
  }
}

iniciar();
