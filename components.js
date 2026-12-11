/**
 * components.js — Componentes compartilhados do portfólio.
 *
 * Exporta:
 *  - carregarHeader(config, destino?)  → monta o cabeçalho e o menu a partir de config.navegacao
 *  - carregarFooter(config, destino?)  → monta o rodapé a partir de config.footer / config.redes
 *  - aplicarTema(config, modo?)        → aplica as cores do config como variáveis CSS no :root
 *  - inicializar()                     → carrega o config e monta tudo; devolve o config
 *
 * Extras úteis: el(), carregarConfig(), alternarTema().
 * Todos os caminhos são RELATIVOS (compatível com GitHub Pages em subpasta).
 */

const CHAVE_TEMA = 'portfolio-tema'; // chave do localStorage
const MODOS = ['claro', 'escuro'];

/* ------------------------------------------------------------------ */
/* Utilitários                                                         */
/* ------------------------------------------------------------------ */

/** Cria elementos de forma segura (sem innerHTML). */
export function el(tag, atributos = {}, ...filhos) {
  const no = document.createElement(tag);
  for (const [chave, valor] of Object.entries(atributos)) {
    if (valor === false || valor == null) continue;
    if (chave === 'class') no.className = valor;
    else if (chave.startsWith('on') && typeof valor === 'function') {
      no.addEventListener(chave.slice(2), valor);
    } else no.setAttribute(chave, valor === true ? '' : valor);
  }
  for (const filho of filhos.flat()) {
    if (filho == null || filho === false) continue;
    no.append(filho.nodeType ? filho : document.createTextNode(String(filho)));
  }
  return no;
}

const ehExterno = (url) => /^https?:\/\//i.test(url);

/** Cria um link; links externos abrem em nova aba com rel seguro. */
export function link(texto, url, classe = '') {
  return el('a', {
    class: classe,
    href: url,
    target: ehExterno(url) ? '_blank' : null,
    rel: ehExterno(url) ? 'noopener noreferrer' : null,
  }, texto);
}

/** Cria ou atualiza uma <meta> no <head>. */
function definirMeta(atributo, nome, conteudo) {
  if (!conteudo) return;
  let meta = document.head.querySelector(`meta[${atributo}="${nome}"]`);
  if (!meta) {
    meta = el('meta', { [atributo]: nome });
    document.head.append(meta);
  }
  meta.setAttribute('content', conteudo);
}

/* ------------------------------------------------------------------ */
/* Configuração                                                        */
/* ------------------------------------------------------------------ */

/** Lê o config.json (caminho relativo ao HTML que importa este módulo). */
export async function carregarConfig(caminho = 'config.json') {
  const resposta = await fetch(caminho, { cache: 'no-cache' });
  if (!resposta.ok) {
    throw new Error(`Não foi possível carregar ${caminho} (HTTP ${resposta.status}).`);
  }
  return resposta.json();
}

/* ------------------------------------------------------------------ */
/* Tema claro/escuro                                                   */
/* ------------------------------------------------------------------ */

function lerTemaSalvo() {
  try {
    const valor = localStorage.getItem(CHAVE_TEMA);
    return MODOS.includes(valor) ? valor : null;
  } catch { return null; } // localStorage pode estar bloqueado
}

function salvarTema(modo) {
  try { localStorage.setItem(CHAVE_TEMA, modo); } catch { /* ignora */ }
}

/** Ordem de prioridade: escolha salva → padrão do config → preferência do sistema. */
function resolverModo(config) {
  const salvo = lerTemaSalvo();
  if (salvo) return salvo;
  const padrao = config.tema?.padrao;
  if (MODOS.includes(padrao)) return padrao;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro';
}

/**
 * Aplica as cores do tema como variáveis CSS no :root.
 * Ex.: "textoSuave" vira --texto-suave.
 * Se `modo` for informado, a escolha é persistida no localStorage.
 */
export function aplicarTema(config, modo) {
  const escolhido = modo ?? resolverModo(config);
  if (modo) salvarTema(modo);

  const cores = config.tema?.[escolhido] ?? {};
  const raiz = document.documentElement;
  for (const [chave, valor] of Object.entries(cores)) {
    raiz.style.setProperty('--' + chave.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()), valor);
  }
  raiz.dataset.tema = escolhido;
  raiz.style.colorScheme = escolhido === 'escuro' ? 'dark' : 'light';
  definirMeta('name', 'theme-color', cores.fundo);

  const botao = document.querySelector('.botao-tema');
  if (botao) botao.setAttribute('aria-pressed', String(escolhido === 'escuro'));
  return escolhido;
}

/** Alterna entre claro e escuro e persiste a escolha. */
export function alternarTema(config) {
  const atual = document.documentElement.dataset.tema;
  return aplicarTema(config, atual === 'escuro' ? 'claro' : 'escuro');
}

/* ------------------------------------------------------------------ */
/* SEO                                                                 */
/* ------------------------------------------------------------------ */

function aplicarSEO(config) {
  const { titulo, descricao, ogImage, url } = config.seo ?? {};
  if (titulo) document.title = titulo;
  definirMeta('name', 'description', descricao);
  definirMeta('property', 'og:title', titulo);
  definirMeta('property', 'og:description', descricao);
  definirMeta('property', 'og:type', 'website');
  if (url) {
    definirMeta('property', 'og:url', url);
    // og:image precisa ser URL absoluta
    if (ogImage) definirMeta('property', 'og:image', new URL(ogImage, url).href);
  }
  definirMeta('name', 'twitter:card', 'summary_large_image');
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

/** Monta o cabeçalho; o menu vem de config.navegacao. */
export function carregarHeader(config, destino = document.getElementById('site-header')) {
  if (!destino) return;

  const itens = (config.navegacao ?? []).map((item) =>
    el('li', {}, link(item.label, item.link, 'menu-link')));

  const menu = el('nav', { class: 'menu', id: 'menu-principal', 'aria-label': 'Navegação principal' },
    el('ul', {}, itens));

  const botaoMenu = el('button', {
    class: 'botao-menu',
    type: 'button',
    'aria-label': 'Abrir menu',
    'aria-expanded': 'false',
    'aria-controls': 'menu-principal',
    onclick: () => {
      const aberto = menu.classList.toggle('aberto');
      botaoMenu.setAttribute('aria-expanded', String(aberto));
      botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    },
  }, '☰');

  // Fecha o menu móvel ao clicar em um link
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      menu.classList.remove('aberto');
      botaoMenu.setAttribute('aria-expanded', 'false');
    }
  });

  const botaoTema = el('button', {
    class: 'botao-tema',
    type: 'button',
    'aria-label': 'Alternar entre tema claro e escuro',
    'aria-pressed': String(document.documentElement.dataset.tema === 'escuro'),
    onclick: () => alternarTema(config),
  }, '◐');

  destino.replaceChildren(
    el('div', { class: 'container barra' },
      el('a', { class: 'marca', href: '#topo', 'aria-label': `${config.identidade.nome} — início` },
        config.identidade.nome),
      menu,
      el('div', { class: 'ferramentas' }, botaoTema, botaoMenu)),
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

/** Monta o rodapé; "{ano}" no texto é substituído pelo ano atual. */
export function carregarFooter(config, destino = document.getElementById('site-footer')) {
  if (!destino) return;
  const texto = (config.footer?.texto ?? '').replace('{ano}', new Date().getFullYear());

  const redes = config.footer?.mostrarRedes
    ? el('ul', { class: 'redes', 'aria-label': 'Redes sociais' },
      (config.redes ?? []).map((r) => el('li', {}, link(r.nome, r.url))))
    : null;

  destino.replaceChildren(el('div', { class: 'container rodape' }, el('p', {}, texto), redes));
}

/* ------------------------------------------------------------------ */
/* Inicialização                                                       */
/* ------------------------------------------------------------------ */

/** Carrega o config e monta tema, SEO, header e footer. Devolve o config. */
export async function inicializar() {
  const config = await carregarConfig();
  aplicarTema(config);
  aplicarSEO(config);
  carregarHeader(config);
  carregarFooter(config);
  return config;
}
