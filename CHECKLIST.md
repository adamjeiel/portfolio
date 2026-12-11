# ✅ Checklist pré-commit

Marque cada item antes de fazer `git commit` / `git push`.

## 1. Testes locais
- [ ] Servi a pasta com um servidor local (`python3 -m http.server 8000`) e abri `http://localhost:8000`
- [ ] A página carrega sem mensagem de erro e sem erros vermelhos no console (F12 → Console)
- [ ] `config.json` é JSON válido (o `admin.html` → **Validar** não aponta erros)
- [ ] As seções aparecem na ordem definida em `secoes`
- [ ] O menu leva a cada seção (âncoras funcionam)
- [ ] O `index.html` não tem header/footer escritos à mão (vêm de `components.js`)

## 2. Links
- [ ] Todos os links de GitHub abrem o repositório correto
- [ ] Links de redes sociais abrem o perfil certo
- [ ] Links de design e escrita funcionam (nenhum 404)
- [ ] Links externos abrem em nova aba
- [ ] Nenhum link começa com `/` (use caminhos relativos: `assets/...`, não `/assets/...`)

## 3. Imagens
- [ ] Todas as imagens do `config.json` existem na pasta e carregam
- [ ] Nomes seguem o `CONVENÇÕES.md` (minúsculas, sem espaços nem acentos)
- [ ] Maiúsculas/minúsculas do nome do arquivo batem com o `config.json` (GitHub Pages diferencia)
- [ ] Imagens otimizadas (idealmente < 300 KB cada; `.webp` ou `.jpg`)
- [ ] Todas têm texto alternativo (legenda / nome do app / `fotoAlt`)
- [ ] `og-image` existe e tem 1200×630 px

## 4. Mobile
- [ ] Testei em largura ~375 px (DevTools → modo dispositivo) ou em um celular real
- [ ] O menu hambúrguer abre, fecha e leva às seções
- [ ] Sem rolagem horizontal
- [ ] Botões e links são fáceis de tocar

## 5. Temas claro e escuro
- [ ] O botão ◐ alterna os temas
- [ ] A escolha continua após recarregar a página
- [ ] Texto legível nos dois temas (contraste)
- [ ] Imagens e cartões ficam bons nos dois temas

## 6. Limpeza de placeholders
- [ ] Nenhum "exemplo.com", "seu@email", "Novo item", "Lorem ipsum" ou texto de teste
- [ ] Resumo, frase e descrições revisados (ortografia)
- [ ] Título e descrição de SEO preenchidos (descrição ≤ 160 caracteres)
- [ ] `seo.url` aponta para o endereço real do site
- [ ] Ano e texto do rodapé corretos

## 7. Segurança e publicação
- [ ] **`admin.html` NÃO será commitado** (está no `.gitignore` ou fora da pasta do repositório)
- [ ] Nenhum dado pessoal sensível (telefone, endereço, e-mail privado) no `config.json`
- [ ] `git status` mostra apenas os arquivos esperados
- [ ] Após o push: abri a URL publicada e conferi tudo novamente (aguarde ~1 min pelo deploy)
