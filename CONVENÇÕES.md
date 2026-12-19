# 📐 Convenções do projeto

## Regras gerais de nomes de arquivos
- Somente **minúsculas**, **números** e **hífen** (`-`). Sem espaços, acentos ou `_`.
- Extensões em minúsculas: `.webp` (preferido), `.jpg`, `.png`, `.svg`.
- O nome do arquivo precisa ser **idêntico** ao caminho escrito no `content.json` (o GitHub Pages diferencia maiúsculas de minúsculas).
- Use sempre caminhos **relativos**: `images/...` — nunca `/assets/...`.

## Padrão de nome das imagens

```
images/<projeto>-<descricao>[-<nn>].<ext>
```

> O site agora lê as imagens da pasta `images/` (ex.: `images/mathix-screenshot.png`). A estrutura antiga `assets/img/<secao>/` era do `config.json` legado e não é mais usada.

| Parte | Significado | Exemplo |
|---|---|---|
| `<projeto>` | nome curto do projeto/trabalho | `lista-tarefas` |
| `<descricao>` | o que a imagem mostra | `capa`, `tela-inicial`, `logo` |
| `-<nn>` | número sequencial (opcional) | `-01`, `-02` |

### Por seção
- **Apps:** `<app>-capa.webp` (imagem usada no cartão) e `<app>-tela-<n>.webp` (extras).
- **Design:** `<trabalho>-<nn>.webp`, ex.: `identidade-visual-01.webp`.
- **Escrita:** `<texto>-capa.webp`, ex.: `sites-simples-capa.webp`.
- **Sobre:** `<usuario>-retrato.webp`.
- **SEO:** `og-image.png` (1200×630 px).

## Estrutura de pastas recomendada

```
portfolio/
├── index.html
├── styles.css
├── content.json            ← ÚNICA fonte de conteúdo
├── script.js
├── images/
│   ├── mathix-screenshot.png
│   ├── bitepoint-screenshot.png
│   ├── gen4.png
│   ├── pure-speed.png
│   ├── cant-stop.webp
│   └── <projeto>-<descricao>.webp
├── components.js           ← legado, não é usado
├── config.json             ← legado, não é lido pelo site
├── README.md
├── CHECKLIST.md
├── CONVENÇÕES.md
└── .gitignore
```

## Exemplos práticos

### Novo app: "Meu Clima"
1. Salve a capa em `images/meu-clima-capa.webp`.
2. Adicione um item em `apps.items` do `content.json`:

```json
{
  "title": "Meu Clima",
  "description": "Previsão do tempo simples e rápida.",
  "tags": ["JAVASCRIPT", "API REST"],
  "url": "https://github.com/adamjeiel/meu-clima",
  "linkLabel": "Ver no GitHub ↗",
  "image": "images/meu-clima-capa.webp",
  "imageAlt": "Print do app Meu Clima",
  "placeholder": "Print do app Meu Clima"
}
```

### Nova arte (seção "Trabalhos selecionados")
Arquivo: `images/embalagem-chocolate.png`. Adicione um `<figure>` em `index.html`, dentro de `.gal`, seguindo o modelo dos pôsteres existentes (`<img src="images/..." alt="..." loading="lazy">` dentro de `.dslot`). Use `class="tall"` na figura e no `.dslot` para arte vertical. O `alt` descreve a imagem.

### Nomes: certo × errado
| ❌ Evite | ✅ Use |
|---|---|
| `Foto Capa FINAL (2).JPG` | `meu-clima-capa.webp` |
| `Logotipo_Versão_Nova.png` | `identidade-visual-01.png` |
| `/images/x.webp` | `images/x.webp` |

## Outras convenções
- **Legendas e `imageAlt`** descrevem a imagem (viram texto alternativo para leitores de tela).
- **Seções** (ordem fixa, definida em `index.html`): topo, perfil, competências, projetos, indústria, artes e contato.
- **Cores** do tema ficam em variáveis CSS no `styles.css`, em hexadecimal de 6 dígitos (`#rrggbb`).
- **Commits** curtos e claros, ex.: `feat: adiciona app Meu Clima`, `fix: corrige link do GitHub`.
