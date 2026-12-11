# Portfólio — Adam J.

Site estático (HTML + CSS + JavaScript puro, sem frameworks e sem build), com todo o conteúdo dirigido por um único arquivo: `config.json`.

> ⚠️ **`admin.html` é uma ferramenta apenas LOCAL.** Ela **não deve ser publicada** no GitHub Pages, na Vercel nem na Netlify. Veja a seção [Aviso sobre o admin.html](#️-aviso-sobre-o-adminhtml).

## Estrutura final

```
portfolio/
├── index.html        # página principal (sem header/footer escritos à mão)
├── config.json       # ÚNICA fonte de conteúdo, tema, menu, SEO...
├── components.js     # módulo ES6: header, footer, tema, inicialização
├── script.js         # monta a homepage a partir do config.json
├── admin.html        # painel visual LOCAL (não publicar)
├── README.md
├── CHECKLIST.md      # checklist pré-commit
├── CONVENÇÕES.md     # nomes de imagens e pastas
├── .gitignore        # contém "admin.html"
└── assets/img/{sobre,apps,design,escrita,seo}/
```

## Como funciona

1. `index.html` carrega `script.js` (`type="module"`).
2. `script.js` chama `inicializar()` de `components.js`, que lê o `config.json`, aplica o tema (variáveis CSS no `:root`), o SEO, o header e o footer.
3. `script.js` renderiza as seções na ordem de `config.secoes`.
4. O tema claro/escuro é salvo no `localStorage` (chave `portfolio-tema`).

## Testes locais

Como o site usa módulos ES6 e `fetch('config.json')`, **abrir o `index.html` com duplo-clique não funciona** (o navegador bloqueia em `file://`). Sirva a pasta:

```bash
# opção 1 — Python
python3 -m http.server 8000

# opção 2 — Node
npx serve .
```

Depois abra `http://localhost:8000`. No VS Code também serve a extensão *Live Server*.

Depois, siga o [`CHECKLIST.md`](CHECKLIST.md).

## Fluxo de uso do `admin.html`

O `admin.html` é um arquivo único (CSS + JS inline) e **funciona com duplo-clique**, sem servidor.

1. Abra `admin.html` no navegador (duplo-clique).
2. Clique em **Importar config.json** e escolha o `config.json` atual do projeto.
   *(Se abrir via servidor local, ele carrega o `config.json` sozinho.)*
3. Edite nas abas: Identidade, Tema, Navegação, Apps, Design/Escrita, Redes, SEO, Footer (e JSON bruto). O **preview ao vivo** fica ao lado.
4. Clique em **Validar** para ver erros e avisos.
5. Clique em **Exportar config.json** (baixa o arquivo).
6. Substitua o `config.json` da pasta do projeto pelo arquivo baixado.
7. Teste localmente, siga o `CHECKLIST.md` e faça o commit.

Detalhes úteis:
- As edições são salvas automaticamente como **rascunho** no `localStorage` do navegador.
- O navegador avisa se você tentar fechar a aba com **alterações não exportadas**.
- **Resetar** descarta o rascunho (pede confirmação).
- O admin só edita o `config.json`; **as imagens você copia manualmente** para `assets/img/...` (veja `CONVENÇÕES.md`).

## Edição manual do `config.json`

| Chave | O que controla |
|---|---|
| `identidade` | nome, usuário, frase, resumo, foto e `fotoAlt` |
| `tema` | `padrao` (`claro`, `escuro` ou `sistema`) e cores hex de `claro` / `escuro` |
| `navegacao` | itens do menu (`label` + `link`) |
| `redes` | redes sociais (`nome` + `url`) |
| `secoes` | **ordem** da homepage: `hero`, `sobre`, `apps`, `design`, `escrita` |
| `apps` | nome, imagem, descrição, `stack` (lista), link do GitHub |
| `design` | imagem, legenda e link |
| `escrita` | título, legenda e link |
| `footer` | texto (`{ano}` vira o ano atual) e `mostrarRedes` |
| `seo` | título, descrição, `ogImage`, `url` do site |

Para **reordenar** seções, troque a ordem dos itens em `secoes`. Para **ocultar** uma, remova o item. Não deixe vírgula sobrando no fim de listas (JSON não aceita).

Cores do tema usam as chaves `fundo`, `superficie`, `texto`, `textoSuave`, `destaque`, `destaqueTexto` e `borda`; viram as variáveis CSS `--fundo`, `--superficie`, `--texto`, `--texto-suave`, etc.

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
4. **Atualize `seo.url`** no `config.json` para o novo endereço.

**Vercel / Netlify:** adicione o domínio no painel do projeto e siga as instruções de DNS exibidas.

## Problemas comuns

| Sintoma | Causa provável / solução |
|---|---|
| Página em branco ou "Não foi possível carregar o conteúdo" localmente | Você abriu por `file://`. Use `python3 -m http.server`. |
| Imagem não aparece só no GitHub Pages | Diferença de maiúsculas/minúsculas no nome, caminho começando com `/` ou arquivo não commitado. |
| Site não atualiza após o push | Aguarde ~1–2 min e force a atualização (Ctrl+Shift+R). Verifique a aba **Actions** do repositório. |
| `config.json` quebra o site | JSON inválido (vírgula sobrando, aspas faltando). Valide no `admin.html`. |
| Tema não muda ao editar `tema.padrao` | A escolha do visitante fica salva no `localStorage`; limpe-o (F12 → Application → Local Storage) ou teste em janela anônima. |
| Link de compartilhamento sem imagem | `seo.ogImage` ausente ou `seo.url` incorreto. As redes sociais também guardam cache. |
| Admin não carrega o `config.json` sozinho | Normal com duplo-clique (`file://`). Use **Importar config.json**. |

## ⚠️ Aviso sobre o `admin.html`

O `admin.html` é **apenas para uso local**. Publicá-lo expõe a estrutura do seu site e um painel de edição desnecessário a qualquer visitante (ele não grava nada no servidor, mas não há motivo para deixá-lo público).

Para não publicá-lo por engano, crie um `.gitignore` com:

```
admin.html
.DS_Store
```

Se já o commitou: `git rm --cached admin.html` e faça um novo commit. Alternativa: mantenha o `admin.html` em uma pasta fora do repositório.
