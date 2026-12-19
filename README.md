# Portfólio — Adam J.

Site estático (HTML + CSS + JavaScript puro, sem frameworks e sem build), com todo o conteúdo dirigido por um único arquivo: `content.json`, e todo o visual em `styles.css`.

> ⚠️ **`admin.html` é uma ferramenta apenas LOCAL.** Ela **não deve ser publicada** no GitHub Pages, na Vercel nem na Netlify. Veja a seção [Aviso sobre o admin.html](#️-aviso-sobre-o-adminhtml).

## Estrutura final

```
portfolio/
├── index.html        # estrutura da página (seções com atributos data-c)
├── styles.css        # TODO o visual (layout "dossiê", tema claro/escuro)
├── content.json      # ÚNICA fonte de conteúdo (textos, competências, projetos, contato)
├── script.js         # script clássico: tema, preenche o HTML com o content.json
├── images/           # prints dos apps e pôsteres (ex.: images/mathix-screenshot.png)
├── Curriculum_BR.pdf # currículo (botão de download no Contato)
├── components.js     # LEGADO (estilo antigo) — não é mais usado
├── config.json       # LEGADO (estilo antigo) — não é mais lido pelo site
├── README.md
├── CHECKLIST.md      # checklist pré-commit
├── CONVENÇÕES.md     # nomes de imagens e pastas
├── .gitignore        # contém "admin.html"

```

## Como funciona

1. `index.html` carrega `styles.css` e `script.js` (script clássico, sem módulos) no `<head>`.
2. `script.js` aplica o tema salvo antes da primeira pintura, lê o `content.json` (`fetch`, ou `window.__CONTENT__` se embutido) e preenche os elementos com `data-c="caminho.no.json"` (`data-href` para links); monta também menu, competências, projetos e atuação na indústria.
3. O tema claro/escuro usa o atributo `data-theme` no `<html>` (cores em `styles.css`) e é salvo no `localStorage` (chave `theme`, valores `light`/`dark`). Sem escolha salva, vale a preferência do sistema.
4. Imagens: se `image` estiver vazio, o espaço de reserva (`placeholder`) aparece no lugar. Trechos entre `**asteriscos duplos**` nos parágrafos viram negrito.

## Testes locais

Como o site usa módulos ES6 e `fetch('content.json')`, **abrir o `index.html` com duplo-clique não funciona** (o navegador bloqueia em `file://`). Sirva a pasta:

```bash
# opção 1 — Python
python3 -m http.server 8000

# opção 2 — Node
npx serve .
```

Depois abra `http://localhost:8000`. No VS Code também serve a extensão *Live Server*.

Depois, siga o [`CHECKLIST.md`](CHECKLIST.md).

## Como adicionar conteúdo

1. Copie a imagem para `images/` (nomes em minúsculas e hífen, veja `CONVENÇÕES.md`).
2. Edite o `content.json` apontando para ela (`image`, com caminho relativo, ex.: `images/lap-capa.webp`).
3. Teste localmente (`python3 -m http.server 8000`), siga o `CHECKLIST.md` e faça o commit.

> O `admin.html` foi removido do repositório e editava apenas o `config.json` legado; hoje a edição é direta no `content.json`.

## Edição manual do `content.json`

| Chave | O que controla |
|---|---|
| `site` | título da aba, nome, idioma e descrição de SEO |
| `theme` | texto do botão de tema |
| `nav` | itens do menu do topo (`label` + `href`) |
| `labels` | rótulos fixos da interface (Documento, Titular, E-mail, Voltar ao topo...) |
| `hero` | `handle`, `tagline`, `headline`, `intro` e textos dos dois botões |
| `about` | rótulo, título, `lead` e `paragraphs` (use `**texto**` para negrito) |
| `skills` | `groups` (`title` + `items` com `name` e `level` opcional) |
| `apps` | projetos: `items` com `title`, `description`, `tags`, `url`, `image`, `imageAlt`, `placeholder` |
| `industry` | atuação na indústria: `items` com `title`, `stat` (opcional) e `description` |
| `creations` | rótulo, título e legendas dos trabalhos selecionados |
| `contact` | e-mail, GitHub, LinkedIn, currículo (`cvUrl`), telefone (oculto se vazio ou começando com `[`) e copyright |

Os pôsteres da seção **Artes** (GEN 4, PURE SPEED) e as ilustrações em SVG estão escritos direto no `index.html`; para trocar uma arte, edite o `<figure>` correspondente lá. Não deixe vírgula sobrando no fim de listas do JSON.

Para trocar cores, fontes e espaçamentos, edite o `styles.css` (variáveis no `:root`).

## Deploy

### GitHub Pages (`adamjeiel.github.io/portfolio`)
1. Crie o repositório `portfolio` na conta `adamjeiel` e envie os arquivos para a branch `main`:
   ```bash
   git init
   git add .
   git commit -m "feat: portfólio inicial"
   git branch -M main
   git remote add origin https://github.com/adamjeiel/portfolio.git
   git push -u origin main
   ```
2. No GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)` → **Save**.
3. Em ~1 minuto o site estará em **https://adamjeiel.github.io/portfolio/**.
4. Como o site fica em uma subpasta (`/portfolio/`), todos os caminhos precisam ser **relativos** (sem `/` no início). O projeto já segue isso.

### Vercel
1. **Add New → Project** e importe o repositório.
2. *Framework Preset*: **Other**. Deixe *Build Command* vazio e *Output Directory* como a raiz (`.`).
3. Deploy. Na Vercel o site fica na raiz do domínio; os caminhos relativos continuam funcionando.

### Netlify
1. **Add new site → Import an existing project** e escolha o repositório.
2. *Build command*: vazio. *Publish directory*: `.`
3. Deploy.

> Em Vercel/Netlify, o `admin.html` também seria publicado se estiver na pasta. Mantenha-o no `.gitignore`.

### Domínio customizado
**GitHub Pages**
1. Em **Settings → Pages → Custom domain**, informe seu domínio (ex.: `www.seudominio.com`) e salve (o GitHub cria um arquivo `CNAME`).
2. No provedor do domínio, configure o DNS:
   - Domínio raiz (apex): registros **A** para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`.
   - Subdomínio `www`: registro **CNAME** apontando para `adamjeiel.github.io`.
3. Aguarde a propagação e marque **Enforce HTTPS**.
4. Se o endereço mudar, confira os caminhos relativos e a descrição em `site` no `content.json`.

**Vercel / Netlify:** adicione o domínio no painel do projeto e siga as instruções de DNS exibidas.

## Problemas comuns

| Sintoma | Causa provável / solução |
|---|---|
| Página em branco ou "Não foi possível carregar o conteúdo" localmente | Você abriu por `file://`. Use `python3 -m http.server`. |
| Imagem não aparece só no GitHub Pages | Diferença de maiúsculas/minúsculas no nome, caminho começando com `/` ou arquivo não commitado. |
| Site não atualiza após o push | Aguarde ~1–2 min e force a atualização (Ctrl+Shift+R). Verifique a aba **Actions** do repositório. |
| `content.json` quebra o site | JSON inválido (vírgula sobrando, aspas faltando). Valide em jsonlint.com ou com `python3 -m json.tool content.json`. |
| Tema não muda ao editar o CSS | A escolha do visitante fica salva no `localStorage`; limpe-o (F12 → Application → Local Storage) ou teste em janela anônima. |

## ⚠️ Aviso sobre o `admin.html`

O `admin.html` é **apenas para uso local**. Publicá-lo expõe a estrutura do seu site e um painel de edição desnecessário a qualquer visitante (ele não grava nada no servidor, mas não há motivo para deixá-lo público).

Para não publicá-lo por engano, crie um `.gitignore` com:

```
admin.html
.DS_Store
```

Se já o commitou: `git rm --cached admin.html` e faça um novo commit. Alternativa: mantenha o `admin.html` em uma pasta fora do repositório.
