# 📐 Convenções do projeto

## Regras gerais de nomes de arquivos
- Somente **minúsculas**, **números** e **hífen** (`-`). Sem espaços, acentos ou `_`.
- Extensões em minúsculas: `.webp` (preferido), `.jpg`, `.png`, `.svg`.
- O nome do arquivo precisa ser **idêntico** ao caminho escrito no `config.json` (o GitHub Pages diferencia maiúsculas de minúsculas).
- Use sempre caminhos **relativos**: `assets/img/apps/...` — nunca `/assets/...`.

## Padrão de nome das imagens

```
assets/img/<secao>/<projeto>-<descricao>[-<nn>].<ext>
```

| Parte | Significado | Exemplo |
|---|---|---|
| `<secao>` | pasta da seção do site | `apps`, `design`, `escrita`, `sobre`, `seo` |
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
├── config.json
├── components.js
├── script.js
├── admin.html              ← SOMENTE LOCAL (não publicar)
├── README.md
├── CHECKLIST.md
├── CONVENÇÕES.md
├── .gitignore              ← contém "admin.html"
└── assets/
    └── img/
        ├── sobre/
        │   └── adam-retrato.webp
        ├── apps/
        │   ├── lista-tarefas-capa.webp
        │   └── conversor-unidades-capa.webp
        ├── design/
        │   ├── identidade-visual-01.webp
        │   └── cartaz-02.webp
        ├── escrita/
        │   └── sites-simples-capa.webp
        └── seo/
            └── og-image.png
```

## Exemplos práticos

### Novo app: "Meu Clima"
1. Salve a capa em `assets/img/apps/meu-clima-capa.webp`.
2. No `admin.html` → aba **Apps** → **Adicionar app**, ou direto no `config.json`:

```json
{
  "nome": "Meu Clima",
  "imagem": "assets/img/apps/meu-clima-capa.webp",
  "descricao": "Previsão do tempo simples e rápida.",
  "stack": ["JavaScript", "API REST"],
  "github": "https://github.com/adamjeiel/meu-clima"
}
```

### Novo trabalho de design
Arquivo: `assets/img/design/embalagem-chocolate-03.webp`

```json
{
  "imagem": "assets/img/design/embalagem-chocolate-03.webp",
  "legenda": "Embalagem para uma linha de chocolates artesanais",
  "link": "assets/img/design/embalagem-chocolate-03.webp"
}
```

### Nomes: certo × errado
| ❌ Evite | ✅ Use |
|---|---|
| `Foto Capa FINAL (2).JPG` | `meu-clima-capa.webp` |
| `Logotipo_Versão_Nova.png` | `identidade-visual-01.png` |
| `/assets/img/apps/x.webp` | `assets/img/apps/x.webp` |

## Outras convenções
- **Legendas e `fotoAlt`** descrevem a imagem (viram texto alternativo para leitores de tela).
- **Ids de seção** válidos: `hero`, `sobre`, `apps`, `design`, `escrita`.
- **Cores** sempre em hexadecimal de 6 dígitos (`#rrggbb`).
- **Commits** curtos e claros, ex.: `feat: adiciona app Meu Clima`, `fix: corrige link do GitHub`.
