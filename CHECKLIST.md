# ✅ Checklist pré-commit

Marque cada item antes de fazer `git commit` / `git push`.

## 1. Testes locais
- [ ] Servi a pasta com um servidor local (`python3 -m http.server 8000`) e abri `http://localhost:8000`
- [ ] A página carrega sem mensagem de erro e sem erros vermelhos no console (F12 → Console)
- [ ] `content.json` é JSON válido (`python3 -m json.tool content.json`)
- [ ] As seções aparecem: perfil, competências, projetos, indústria, artes e contato
- [ ] O menu do topo leva a cada seção e marca a seção atual
- [ ] O botão Copiar e-mail funciona
- [ ] O `index.html` carrega `styles.css` e não tem conteúdo escrito à mão (vem do `content.json`)

## 2. Links
- [ ] Todos os links de GitHub abrem o repositório correto
- [ ] Links de redes sociais abrem o perfil certo
- [ ] Links de design e escrita funcionam (nenhum 404)
- [ ] Links externos abrem em nova aba
- [ ] Nenhum link começa com `/` (use caminhos relativos: `images/...`, não `/images/...`)

## 3. Imagens
- [ ] Todas as imagens do `content.json` existem em `images/` e carregam (senão aparece o placeholder)
- [ ] Nomes seguem o `CONVENÇÕES.md` (minúsculas, sem espaços nem acentos)
- [ ] Maiúsculas/minúsculas do nome do arquivo batem com o `content.json` (GitHub Pages diferencia)
- [ ] Imagens otimizadas (idealmente < 300 KB cada; `.webp` ou `.jpg`)
- [ ] Todas têm texto alternativo (legenda / nome do app / `fotoAlt`)

## 4. Mobile
- [ ] Testei em largura ~375 px (DevTools → modo dispositivo) ou em um celular real
- [ ] O topo mostra nome + tema e, abaixo, o menu rolável; o link da seção atual fica destacado e à vista
- [ ] Ao tocar num link do menu, o título da seção não fica escondido atrás da barra
- [ ] Botões e links têm pelo menos 44 px de altura (toque fácil) e nada "gruda" em hover depois do toque
- [ ] Sem rolagem horizontal
- [ ] Botões e links são fáceis de tocar

## 5. Temas claro e escuro
- [ ] O botão ◐ alterna os temas
- [ ] A escolha continua após recarregar a página
- [ ] Texto legível nos dois temas (contraste)
- [ ] Imagens e cartões ficam bons nos dois temas

## 6. Limpeza de placeholders
- [ ] Nenhum "exemplo.com", "[App 3]", "[legenda]", "[STACK]", "Lorem ipsum" ou texto de teste (campos `[...]` do `content.json` são placeholders)
- [ ] Textos e descrições revisados (ortografia)
- [ ] `site.title` e `site.description` preenchidos (descrição ≤ 160 caracteres)
- [ ] Copyright do contato correto

## 7. Segurança e publicação
- [ ] **`admin.html` NÃO será commitado** (está no `.gitignore` ou fora da pasta do repositório)
- [ ] Nenhum dado pessoal sensível além do que você quer público (e-mail, telefone) no `content.json`
- [ ] `git status` mostra apenas os arquivos esperados
- [ ] Após o push: abri a URL publicada e conferi tudo novamente (aguarde ~1 min pelo deploy)
