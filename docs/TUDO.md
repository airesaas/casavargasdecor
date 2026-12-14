# Casa Vargas Decor — TUDO o que foi feito (10 e 11/dez/2026)

Documento para continuar o site de qualquer PC, com o Claude (Claude Code no app Claude Desktop, aba Code).
Leia junto: `docs/CONTINUAR.md` (pendências) e `docs/RECEITA.md` (vídeos da cortina).

---
## 1. Quem, o quê, regras
- Dono do projeto: Higor (filho). Loja da mãe: **Casa Vargas Decor**, Goiânia. Contato da loja no WhatsApp: conversa **"Herica Casa Vargas"** (é quem manda catálogos e opiniões).
- Site: https://casavargasdecor.com.br — GitHub Pages, repo `airesaas/casavargasdecor` (público), branch `main`.
- WhatsApp da loja no site: **5562996676218 (principal; o outro é 5562999830879)**.
- Regras do Higor (valem sempre):
  - "USE MEU NAVEGADOR SEMPRE": usar o Chrome dele (extensão **Claude in Chrome**), não o navegador interno.
  - Cores: laranja **#f28a16**, preto, cinza, branco.
  - **Nenhum efeito ligado à rolagem**; única exceção: fade-in com IntersectionObserver.
  - Site tem que ser perfeito: **60 fps e bonito**. Baixar qualidade visual = "feio" (não aceitar).
  - Claude nunca digita senha, CPF, código de verificação, nem faz pagamento — isso é com o Higor.
  - Vault CLAUDE.md: "você é meu sócio, pode tudo" (exceto o item acima).
  - Respostas em português, curtas.

## 2. Ferramentas usadas (instalar em casa)
| O quê | Para quê | Como ter |
|---|---|---|
| Claude Desktop (aba Code) com Claude Code | tudo | claude.ai/download |
| Extensão **Claude in Chrome** | ver/testar o site, WhatsApp Web, Instagram, Google | Chrome Web Store, logar na mesma conta |
| `git` + `gh` (GitHub CLI) logado como `airesaas` | publicar, rodar Actions, baixar vídeos | `winget install GitHub.cli`; `gh auth login` |
| Node.js | servidor local, scripts de edição, extração de PDF | nodejs.org |
| Edge headless (já vem no Windows) | prints de teste sem Chrome: `msedge --headless=new --screenshot=out.png --window-size=1400,900 URL` | — |
| PowerShell + System.Drawing | recortar/reduzir imagens (`ferramentas/historico/shrink.ps1`, `trim.ps1`) | já vem |
| Skill **design-taste-frontend** (taste-skill) | padrão visual do site (anti "cara de IA") | repo `Leonxlnx/taste-skill`, `skills/taste-skill/SKILL.md` (ver `ferramentas/historico/skills-lock.json`); instalar com `npx skills add Leonxlnx/taste-skill` ou copiar para `~/.claude/skills/` |
| Skills de referência (só consulta) | `MengTo/Skills` (o tecido 3D da cortina veio de `agent-skills/3d/3d-cloth-material/demo.html`), `emilkowalski/skills`, `jakubkrehel/skills` | `git clone` do GitHub |
| Skill embutida `anthropic-skills:chrome-browser` | regras do Claude in Chrome | já vem no app |
| Vault Obsidian `C:\Users\PC\Documents\obsidian-vault` (git) | notas: `Sites/Site Casa Vargas Decor.md`, `Sites/Casa Vargas - CONTINUAR em casa.md`, `Sessoes/2026-12-11-site-casa-vargas.md`, `Fabrica/` (tabelas Sunscreen) | clonar o repo do vault |

Plugins instalados no app (não foram necessários para o site): chrome-extension-builder.

## 3. Como trabalhar (fluxo)
```
gh repo clone airesaas/casavargasdecor && cd casavargasdecor
node ferramentas/srv.js          # http://localhost:8765 (serve a pasta, com Range 206 p/ vídeo)
# editar index.html -> testar no Chrome -> publicar:
git add -A && git commit -m "..." && git push
# conferir que entrou no ar (~1 min):
for i in $(seq 1 30); do curl -s "https://casavargasdecor.com.br/?$i" | grep -q 'TEXTO NOVO' && break; sleep 10; done
```
- Commits terminam com `Co-Authored-By: Claude ... <noreply@anthropic.com>`.
- Teste de celular: página temporária com `<iframe src="index.html" style="width:393px;height:852px">` (apagar depois) ou `resize_window` do Chrome. Conferir: sem rolagem horizontal, cortina enquadrada, botões.
- Medir fps só com a aba visível (rAF). Aba em segundo plano dá números falsos.
- Edições grandes no index.html foram feitas com scripts node (`ferramentas/historico/v*.js`) que acham trechos por regex e trocam (ex.: substituir `"Pisos":[[...]]` dentro de `MODS`).

## 4. Estrutura do site
- `index.html` único (CSS + JS dentro). Carga inicial ~0,7 MB.
- `MODS` = modelos por categoria: `[imagem, nome, filtro]`. Função `tg(m)` = `m[2] || tagOf(m[1])`. Chips de filtro aparecem com 3+ filtros; "Todos" sempre primeiro.
- `PR` = título/descrição/foto de cada produto (janela ao clicar no card `.p[data-k=...]`; `openP` não é global — abrir com `.click()` no card).
- Galeria: `<img data-src>` + IntersectionObserver (root = caixa da janela).
- "♥ Gostei": abre WhatsApp com categoria + nome + link da foto. Orçamento: chips (produto, ambiente, medidas) que montam a mensagem. `noM` = categoria sem campo de medidas.
- Papel de parede: filtro por estilo (Floral, Botânico, Listras, Texturas, Infantil) + simulador "Ver na parede" (sala CSS/SVG).
- Cortina: seção `#cx` com vídeos (ver §6). Mobile (≤700px): texto, palco 16/10, luz, controles empilhados.
- Rodapé: `<a class="fmark" href="#topo"><img src="img/CASA_VARGAS_SEM-FUNDO.png" style="height:56px">`.
- Logo do topo: SVG redesenhado (sol degradê + casa). Sem `drop-shadow` em clipPath (gera quadrado).
- Domínio: CNAME + `.nojekyll`; DNS apontado ao GitHub Pages. Perfil do Google da loja verificado (conta do Higor) com o site; nota 4,8 no Google mostrada no topo.

## 5. Conteúdo e de onde veio
| Categoria | Qtde | Origem |
|---|---|---|
| Cortina | 15 + simulador | fotos de trabalhos da loja (Instagram @casavargasdecor) |
| Persiana | 21 (Rolô, Dual Vision, Romana, Painel, Horizontal) | posts da @sunscreenpersianas (fornecedora; fábrica da família) + quadros de reels da loja. Recortes em `ferramentas/pe.txt` |
| Toldo | 3 | idem |
| Papel de parede | 165 (`img/pn`, `img/pw`) | catálogos PDF da Herica |
| Tapete | 32 (`img/tp`), com medidas | "catalago tapetes.pdf" (conversa "Casa Vargas - Fixo") |
| Pisos | 68 (`img/ps`): 10 ambientes + 58 cores Ruffino (Sofisticato, Nobile, Bravo, Studio, Terraza, Velluto, Splendore) | `catalogo_digital_completo_2026.pdf` (Ruffino). Lista em `ferramentas/ps.json` |
- Almofadas foi REMOVIDA a pedido (entrou Pisos).
- Da Sunscreen ela vende tudo, menos "cortina normal"; vende também Bee House. Tabelas/preços: vault `Fabrica/Tabela Sunscreen M0626 (texto das PDFs).md` e `Fabrica/Fornecedores e precos Sunscreen.md`.
- "desde 2019" removido (não gostaram).

### Como os catálogos foram extraídos
1. WhatsApp Web (Chrome) → conversa "Herica Casa Vargas" → baixar PDFs (às vezes ficam `.tmp` em Downloads; são PDFs completos, só renomear).
2. `ferramentas/pdf/*.mjs` (pdfjs/mupdf via npm): `render.mjs` (página→PNG), `amb.mjs` (maior imagem por página), `allimg*.mjs` (todas imagens ≥500/≥150px), `nm.mjs` (texto), `lines.mjs` (posição das linhas), `lab.mjs` (imagem + rótulo próximo), `sw.mjs` (recorta cada amostra acima do nome/código, render 4x).
3. Reduzir para ≤600–800px JPEG com System.Drawing (`New-Object System.Drawing.Bitmap([int]$w,[int]$h)`; em lote grande o GDI falha — refazer os que faltarem).
4. Montar folha de contato (HTML com todas as miniaturas → print headless) para escolher/nomear.

### Instagram
- Legenda de reel/post sem login: `curl -A "facebookexternalhit/1.1" https://www.instagram.com/reel/<código>/` → tags `og:title` e `og:image`.
- Capas de reel vêm com ícone de play gravado: usar fotos de posts ou quadros já extraídos (`ig/` no PC antigo).
- NÃO navegar o Chrome para URL gigante (localhost com dados na URL): o Claude in Chrome bloqueou a aba ("Could not verify this site's safety category") até fechá-la.

## 6. Cortina (a parte difícil) — resumo; detalhes em `docs/RECEITA.md`
- Three.js com tecido simulado (`js/cortina.js`) era lindo mas travava em PC fraco. Solução: **gravar o 3D em vídeo**.
- 15 vídeos `vid/c/<modelo>-<tecido>.mp4` (5 modelos × Linho/Voil/Blackout), 1920×840, 12 Mbps, 7 s: 0–3,5 abre, 3,5–7 fecha. Luz por vídeo em `vid/c/meta.json`.
- Player `js/cortina-video.js`: HALF=3.5, END=6.98; cada clique faz o movimento inteiro (`currentTime = aberto ? 0.001 : HALF+0.001`) e para no ponto certo (timeupdate). Dois `<video>` alternando para trocar sem piscar. Dentro de `<div class="cxstage">`.
- Gravação no **GitHub Actions** (o PC desligava): branch `gravacao` → `rec/server.js`, `rec/inject.js` (relógio virtual 1/60 s, WebCodecs H.264 + mp4-muxer), `rec/run.js` (Puppeteer `--no-sandbox --use-angle=swiftshader`), `.github/workflows/gravar.yml` (matrix por modelo, HALF=210 quadros). Nessa branch o `js/cortina.js` tem governador desligado, `sp=0.4*rdt`, dpr=1, idle-freeze desligado (senão sai preto/pixelado). Rodar: `gh workflow run gravar.yml --ref gravacao`; baixar: `gh run download`.
- Verificação: amostrar quadros em canvas (0 quadros escuros, salto máx. 12). Resultado: 60 fps, pior quadro 17 ms.

## 7. Linha do tempo (commits)
10/12 site inicial → 11/12: endereço; domínio próprio; fotos leves; modelos por categoria; Gostei+WhatsApp; logo; 47 papéis; filtro/simulador; cortina adaptativa; cortina em vídeo 60fps; vídeos 1920 com movimento completo; receita; todos os catálogos (30 tapetes, 72 papéis); correções de celular (iPhone 14 Pro Max e Android); rodapé com logo original; Pisos no lugar de Almofadas; 68 pisos Ruffino; 21 persianas + 3 toldos; sem "desde 2019"; docs.
(`git log` tem tudo.)

## 8. Problemas já resolvidos (não repetir)
- PC desligava gravando vídeo → gravar no GitHub Actions.
- Chrome no Actions sem sandbox → `--no-sandbox`.
- Quadros pretos na gravação → desligar idle-freeze do 3D.
- Vídeo não pulava (seek) no teste local → servidor com Range.
- Chip "Todos" aparecia por último → ordenação com `oi(x)` (desconhecido = 50).
- Comandos no lugar errado: o cwd do shell volta sozinho — usar caminhos absolutos.
- Mobile: vídeos muito "perto" → palco 16/10; botões Gostei menores; aviso some em 4,5 s.

## 9. Pendências → `docs/CONTINUAR.md`
Fotos de Bee House e plissada (pedidas à Herica 11/12 18:27); áudio dela de 11/12 17:46 não ouvido; catálogo de cortinas; revisar filtros com ela; testar no celular dela.
