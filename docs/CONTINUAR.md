# Continuar o site Casa Vargas (para qualquer IA ou pessoa)

**Estado em 15/12/2026, 16:30.** Site: https://casavargasdecor.com.br. Repositório `airesaas/casavargasdecor`:
- branch `main` = site (GitHub Pages; publica ~1 min depois do push);
- branch `gravacao` = gravador dos vídeos do simulador de cortina (roda no GitHub Actions ao dar push).

## Como trabalhar
```
gh repo clone airesaas/casavargasdecor && cd casavargasdecor
node ferramentas/srv.js          # http://localhost:8765
node ferramentas/paginas.js      # SEMPRE depois de mexer em MODS/PR: refaz as 6 páginas por produto, sitemap e robots
git add -A && git commit -m "..." && git push   # publica
```
Para confirmar que publicou: `curl -s "https://casavargasdecor.com.br/?x$RANDOM" | grep "texto novo"`.

## Onde fica cada coisa (quase tudo em `index.html`)
- `var MODS={Produto:[[imagem, legenda, filtro],...]}`: as fotos de cada produto. A legenda é "Modelo · Ambiente/Cor". O 3º item é o botão de filtro.
- `PR={"Toldo":["Título","descrição","imagem principal"],...}`: a janela que abre ao clicar no card.
- `function chips(k,ms)`: monta os botões de filtro. `ord` = ordem dos botões. Lá dentro também:
  - Pisos sempre mostra os botões de grupo "Piso Vinílico" e "Painel Ripado".
  - Cortina sempre mostra "Movimento Novo" (ainda sem fotos; aparece a mensagem "Fotos deste modelo em breve").
  - Persiana sempre mostra "Sun Sheer".
  - Toldo mostra fixo: Toldo Copacabana Braço Articulado, Toldo Copacabana Pivotante, Toldo Ipanema Vertical.
- No clique do filtro, a variável `G` define os grupos: Piso Vinílico = Sofisticato, Nobile, Bravo e Studio; Painel Ripado = Terraza, Velluto e Splendore.
- Vídeos "Veja instalado" (`<div class="vids">`): `vid/nv/v1..v10` (v2 e v7 removidos a pedido). Botão de play laranja próprio.
- Scripts de cada mudança já feita: `ferramentas/historico/*.js` (servem de exemplo de como editar MODS com segurança: acha `var MODS=`, faz JSON.parse, altera e grava).

## Regras da Herica e do Higor (NÃO desfazer)
- Cores do site: laranja #f28a16, preto, cinza e branco. Sem efeito ao rolar, só fade-in. Precisa rodar liso (60fps) e ficar bonito.
- **Não pode aparecer "Ruffino"** em lugar nenhum (texto nem foto com logo). Os pisos são do catálogo Ruffino (`catalogo_digital_completo_2026.pdf`, que está no WhatsApp da Herica), mas o site não cita a marca.
- Os nomes devem seguir **exatamente o catálogo**. Não inventar categoria (ex.: "Sofisticato Studio" NÃO existe; é só "Studio").
- Fotos feias ou de baixa qualidade não entram. Fotos de catálogo vão recortadas, sem borda e sem logo.
- Persiana rolô = "Tela solar / Blackout". Dizer "luminosidade". Não diminuir o logo do topo.
- Romana Roof é **persiana Romana**, NÃO é toldo.
- Herica manda áudios confusos; na dúvida, seguir o catálogo.

## Como está cada produto agora (atualizado 15/12 17:45)
- **Pisos** (botões curtos; legenda com nome completo, ex. "Piso Vinílico Sofisticato · Carambola"):
  - Grupos: **Piso Vinílico** = Sofisticato (12 cores + ambiente Carambola), Nobile (12 + Curupixá), Bravo (6 + Embaúba), Studio (12: Sofisticato Lunar/Chumbo; Nobile Calacata/Marmogris/Crema/Concreto/Cimento Queimado/Griggio; Bravo Grafite/Titânio/Areia/Neblina, + ambiente Neblina). Studio é UMA pasta só; a legenda diz de qual piso é ("Piso Vinílico Studio Nobile · Calacata").
  - **Painel Ripado** = Terraza (área externa), Velluto e Splendore (área interna).
  - **Rodapé**: 33 fotos = 2 ambientes + 31 perfis do catálogo (Rodapé 15 mm, Slim 10 mm, Light 13 mm; branco/preto, liso/frisado, cada um com a altura em cm). Arquivos img/rd/rdN.jpg; lista de nomes em ferramentas/rodapes.txt.
  - **ESPECIFICAÇÕES** no fim das fotos, sempre visível (Todos = todas; filtro = só aquela linha/grupo). Só dados da ficha do catálogo (régua/placa, espessura 2 ou 3 mm, uso, garantia; ripados: área, comprimento, largura, espessura; rodapé: 15/10/13 mm, barra 2,4 m, garantia 3 anos). Objeto SP no clique dos filtros.
  - Fonte de tudo: catalogo_digital_completo_2026.pdf (WhatsApp da Herica, 11/12). Nunca escrever o nome da fábrica.
- **Cortina:** 52 fotos. Wave 21, Prega Americana 29, Prega Macho 2; Movimento Novo sem foto (mostra "em breve"). Auditório = Teatro.
- **Persiana:** Painel, Romana (inclui Romana Roof), Dual Vision, Rolô (h51 e h52 na frente), Horizontal, Bee House, Sun Sheer (sem foto).
- **Toldo:** 10 fotos. Botões fixos: Toldo Copacabana Braço Articulado (0), Toldo Copacabana Pivotante (2), Toldo Ipanema Vertical (8), Toldo Camboriú (0). Os que não têm foto mostram "em breve".
- **Tapete:** 32. **Papel de parede:** 119.
- **Vídeos "Veja instalado":** v1, v3, v4, v5, v6, v8, v9 (Sun Sheer), v10 (Dual Vision). Foram removidos o v2 (mão com controle) e o v7 (Romana Roof na loja).
- **Simulador de cortina:** blackout bege.

## PENDENTE (em ordem)
1. **Toldos:** fotos de Braço Articulado e Camboriú (botões já existem). a Herica vai mandar fotos de cada um (principalmente Braço Articulado). Quando chegarem, colocar em `MODS.Toldo` com o filtro exato: "Toldo Copacabana Braço Articulado", "Toldo Copacabana Pivotante" ou "Toldo Ipanema Vertical". Ela citou um "Camboriú", mas ainda não mandou.
2. **Fotos de hoje (15/12) ainda não usadas:** pôr cada uma no produto certo. Se for Romana, vai em Romana; se for Painel, em Painel; se for Toldo, em Toldo. Estão em `Downloads` do PC do Higor. O vídeo da pasta "Herica 14h20" com o rapaz na loja abrindo o teto é Romana Roof (já está como v7).
3. **Rodapé:** ela quer mais fotos. As da página 15/16 do catálogo (perfis brancos e pretos) podem ser recortadas.
4. **Papel de parede:** ela mandou catálogos no WhatsApp (Book digital Avalon 2, Essencial, Tramas, Texture III; Bobinex Revoada e Sonhos; Coleção Mundo; Coleção Texturas II). Ela quer o site igual ao catálogo, com o nome de cada modelo e cor.
5. **Cortinas:** ela pode revisar os modelos (Wave, Prega Americana ou Prega Macho) foto por foto. Faltam fotos de Movimento Novo.
6. **Persiana:** faltam fotos de Sun Sheer e Plissada.

## Ferramentas no PC do Higor (não estão no git)
- ffmpeg: `npm i ffmpeg-static` (para recortar e comprimir vídeo: 540x960, crf 27, sem áudio, `+faststart`).
- Ler o PDF do catálogo: `npm i mupdf`, depois rodar os scripts de `ferramentas/pdf/*.mjs` (`nm.mjs` = texto das páginas; `lines.mjs` = nomes e códigos com posição; para extrair as imagens, rodar `page.run` com um Device `fillImage`).

---
# Histórico anterior (11/12)

Estado em 2026-12-11, 18:30. Site no ar: https://casavargasdecor.com.br
Repositório: https://github.com/airesaas/casavargasdecor (branch `main` = site; branch `gravacao` = gravador dos vídeos da cortina).

## Como começar em outro PC
```
gh repo clone airesaas/casavargasdecor
cd casavargasdecor
node ferramentas/srv.js      # abre http://localhost:8765 (serve a pasta atual, com Range p/ vídeos)
```
Edite `index.html`, depois `git add -A; git commit; git push`. Publica em ~1 min.
Receita dos vídeos da cortina: `docs/RECEITA.md`.

## O que existe hoje (tudo dentro de `index.html`)
- Objeto `MODS` = modelos por produto: `[imagem, nome, filtro]`. O 3º item vira o filtro (chips aparecem com 3+ filtros; "Todos" sempre primeiro).
- Objeto `PR` = título/descrição de cada produto (janela que abre ao clicar no card).
- Cards de produto: `<a class="p" data-k="...">`.
- WhatsApp da loja: 5562996676218 (principal; o outro é 5562999830879). "♥ Gostei" manda o nome do modelo no WhatsApp.

| Produto | Modelos | Imagens |
|---|---|---|
| Cortina | 15 (Wave, Linho, Voil, Blackout, Ambientes) + simulador em vídeo | `img/`, `vid/c/` |
| Persiana | 21 (Rolô, Dual Vision, Romana, Painel, Horizontal) | `img/pe/`, `img/p*.jpg` |
| Toldo | 3 | `img/Slider-2.jpg`, `img/to01.jpg`, `img/to03.jpg` |
| Papel de parede | 165 | `img/pn/`, `img/pw/` |
| Tapete | 32 (mantém medidas) | `img/tp/` |
| Pisos (Ruffino) | 68 (vinílico, painel ripado, rodapé) | `img/ps/` |

## Decisões já tomadas (não desfazer)
- Cores: laranja #f28a16, preto, cinza, branco. Nada de efeito ao rolar a página (só o fade-in).
- Almofadas saiu; entrou Pisos (pedido da Herica).
- Da Sunscreen ela vende TUDO menos "cortina normal" — e também Bee House.
- "desde 2019" foi removido (não gostaram).

## PENDENTE — fazer com ela presente
1. Bee House: FEITO em 14/12 (2 fotos dos vídeos da Herica). **Plissada** ainda sem foto.
2. **Áudio da Herica de 11/12 17:46 (0:14)** no WhatsApp — ninguém ouviu ainda; pode ser ajuste no site.
3. **Catálogo de cortinas**: os PDFs dela não têm modelos de cortina; pedir fotos/catálogo.
4. Mostrar a ela, um por um, os filtros de Persiana, Pisos, Tapete e Papel e perguntar o que tirar/renomear.
5. Rodapé (Pisos): só 1 foto; o catálogo Ruffino mostra rodapés branco/preto quase iguais.
6. Testar no celular dela (iPhone e Android) as janelas novas de Persiana e Pisos.

## Ferramentas (pasta `ferramentas/`)
- `srv.js` servidor local com Range. `pe.txt` = recortes das fotos de persiana (arquivo|x0|y0|x1|y1 em fração).
- `ps.json` = lista dos 58 pisos Ruffino. `pdf/*.mjs` = scripts que extraíram imagens/nomes dos catálogos PDF (precisam de `npm i pdfjs-dist canvas`/similar; ver o topo de cada arquivo).
- Catálogos originais: no WhatsApp, conversa "Herica Casa Vargas" (15 PDFs) e "Casa Vargas - Fixo" (tapetes).
- Fotos do Instagram: legenda de reel lida com `curl -A "facebookexternalhit/1.1" https://www.instagram.com/reel/<código>/` (tag og:image). Capas de reel vêm com ícone de play — preferir posts.

## Áudios da Herica de 14/12 (11:17–11:20), transcritos
Ela quer revisar tudo junto, "detalhe por detalhe, do começo".
- Simulador de cortina: as fotos estão feias e os nomes não batem com elas.
  - Nomes certos: Wave, **Prega Macho** (não é só "Prega"), Ilhós, e há mais modelos.
  - "Linho/Voil" não é o jeito certo; precisa mudar.
  - Rolô e Romana não ficam ali: é cortina de tecido (a principal).
- Incluir a opção motorizada.
- Papel de parede: trocar algumas fotos e acrescentar outras.
- Pisos: colocar fotos de piso vinílico.
- Toldo: colocar a foto do toldo que eles fizeram.
- FEITO em 14/12: tirei a marca Ruffino dos pisos (tapete já estava sem marca).
- Falta transcrever um áudio de 0:34 (11:18), que não baixou.
- Áudio de 0:34 transcrito: no simulador, cada modelo (Wave, Prega macho, Rolô, Romana, Horizontal) precisa da FOTO real; a "Romana" atual está errada. Tecidos: só "Tecido com forro" e "Tecido com blackout" (FEITO 14/12, Voil escondido).
- Áudios 11:30–11:31: trocar a foto da fachada (está antiga e feia); colocar os vídeos; o tio tem fotos melhores e o Instagram também.
- Áudios 11:39–11:44: ela vai rever um por um, sentada junto. Faltam FOTOS de: Romana (só tem 1), Horizontal, Bee House, Horizontal de MADEIRA (nem nome tinha; adicionei no texto 14/12), Plissada (adicionei no texto). Persianas que não estão no site: ela vai listar. Faltam 2 nomes de cortinas. O tio tem fotos melhores (pedir). No simulador, ela quer uma foto melhor da cortina (print 11:44).
- Simulador: botões "Prega americana" e "Movimento novo" ESCONDIDOS (hidden) até termos foto/vídeo próprio de cada um. Plano: trocar o 3D por foto real de cada modelo (Wave, Prega macho, Prega americana, Movimento novo, Rolô tela solar, Rolô blackout).

## SESSÃO 14/12/2026 (tarde) — tudo que foi feito (handoff para outro assistente)

### Como trabalhar (resumo)
- Site estático: repo `airesaas/casavargasdecor` (GitHub Pages, branch main) → https://casavargasdecor.com.br. Editar `index.html` / `js/cortina-video.js`, commit + push na main, conferir com `curl -s "https://casavargasdecor.com.br/?x1" | grep 'TRECHO'` (demora ~1 min).
- Pedidos da Herica chegam no WhatsApp Web (conversa "Herica Casa Vargas"); o Higor também encaminha pela conversa "Higor Aires - Filho".
- Áudios: baixar (menu da mensagem → Baixar, vai pra Downloads como "WhatsApp Ptt ....ogg") e transcrever com Whisper local (transformers.js whisper-small, script `t.mjs` + ogg-opus-decoder). Vídeo mp4: extrair áudio com `ffmpeg-static` (npm) → `-vn -c:a libopus`.
- Cache: se ela vir versão velha, mandar abrir `https://casavargasdecor.com.br/?v=NN`.
- Regras: cores #f28a16/preto/cinza/branco; nada de efeito ao rolar (só fade-in); 60fps e bonito; respostas curtas em PT; nunca digitar senha/CPF/código. O Higor quer tudo feito de forma PROFISSIONAL ("ela pede básico, você faz maestral").

### Feito hoje (tudo no ar)
1. **Topo (hero) refeito**: tela cheia com 6 painéis verticais de fotos reais (`.hpan`), na ordem Cortinas (img/p07) · Persianas (p21) · Tapetes (tp/t007) · Papel de parede (pp/m06) · Toldos (Slider-2) · Pisos (ps/p04). Painel abre no hover (flex-grow), foto clareia, nome embaixo com traço laranja. Logo/nome menor no centro com sombra radial (`.hshade`). Celular: as 6 fotos se revezam em fade (animação `sl` 30s). Entrada: painéis sobem em sequência (clip-path). Inspiração: sites Vivara e Persiflex que ela mostrou. Tamanho do logo: `clamp(96px,9vw,140px)` / nome `clamp(32px,4.4vw,70px)` — ela aprovou, NÃO diminuir mais.
   - Primeira tentativa (foto solta à direita) foi rejeitada pelo Higor como amadora.
2. **Simulador (#cx) refeito**: layout 2 colunas (texto+controles à esquerda, cena 3D em quadro 16:9 arredondado à direita; no celular: título → cena → botões via `display:contents`).
   - Título: "Abra a cortina e veja a luz entrar." / nota: "Feche a cortina ou a persiana e veja quanta luz entra, com e sem blackout."
   - Botões: **Cortina**: Sem blackout (wave-voil) · Com blackout (wave-black). **Persiana rolô**: Sem blackout (rolo-voil) · Com blackout (rolo-black). Botão laranja Abrir/Fechar + "Luz na sala %".
   - Prega macho / prega americana / movimento novo REMOVIDOS do simulador (pedido dela: só cortina com/sem blackout).
   - Começa com a cortina ABERTA (o vídeo 3D da wave fechada tem um defeito em "V" no meio).
   - "Sem blackout" usa tecido voil (claro, deixa passar luz) — pedido dela no áudio 14:51.
   - JS `js/cortina-video.js`: st inicial `{model:'wave',fab:'voil',open:true}`; stage inserido em `tx.parentNode`.
3. **Frases**: produtos (O que fazemos) = "Tudo que você precisa, com a qualidade que você merece!". Trabalhos: kick "Nosso portfólio", h2 "Trabalhos reais.".
4. **Persianas**: incluído "horizontal" no texto do card.
5. **Seção Vídeos ("Veja de perto") removida** inteira (Pure Style/Pure Union eles não têm mais).
6. **FAQ automação**: "Sim. Temos todos os modelos de cortinas e persianas automatizadas. Chame no WhatsApp para saber mais."
7. Antes (manhã): Prega americana/Movimento novo escondidos; lightbox com setas/contador/voltar do celular; endereço Rua 86 nº 302; Instagram/Facebook no rodapé; botões "Gostei" removidos.

### PENDENTE
- **Trilho varão suíço** no simulador: exige re-gravar os vídeos 3D (ver `docs/RECEITA.md`, branch `gravacao`) com trilho suíço no lugar do varão com suportes. Pedir foto do trilho instalado.
- Defeito em "V" na wave fechada nos vídeos 3D (corrigir se re-gravar).
- Testar no celular real o hero (slideshow) e o simulador novo.
- Lista de materiais pedida à Herica (aguardando):
  1. Persianas: Romana (só 1), Horizontal alumínio, Horizontal madeira, Plissada, Bee House (mais), lista das que faltam no site.
  2. Cortinas: Prega americana, Movimento novo, Prega macho (foto própria), cortina com e sem blackout instaladas, 2 nomes de modelos que faltam, foto do trilho varão suíço.
  3. Toldo feito por eles; piso vinílico instalado; rodapé; papel de parede em ambiente; fachada nova.
  4. Fotos do tio (melhores); automatizadas (foto/vídeo); vídeos de trabalhos se quiser reativar a seção de vídeos.
- Quando chegarem fotos: trocar imagens dos painéis do topo e dos cards por fotos de AMBIENTE (preferência dela).

## 14/12 noite — fotos novas da Herica (43 fotos + 14 vídeos + par com/sem blackout)
- Fotos reduzidas em `img/nv/nNN.jpg` (numeração da prancha). Originais/vídeos ficaram no computador do Higor (Downloads, 14/12 17:02–17:40).
- **Simulador 3D substituído** por comparador de FOTOS REAIS (#cx): Cortina sem/com blackout (`img/nv/cx-sem.jpg`, `cx-com.jpg` — mesma sala, ela mandou) e Persiana rolô sem/com (n23 sacada tela solar / n20 área gourmet blackout). Script inline troca a foto com fade. `js/cortina-video.js` não é mais carregado (vídeos 3D em vid/c ficaram sem uso). Trilho suíço deixa de ser problema.
- Botão do topo: "Ver com e sem blackout".
- Topo: Cortinas=n35, Persianas=n05, Toldos=n40. Cards: Cortinas=n25, Persianas=n15 (romana), Toldos=n18.
- Trabalhos reais (4 fotos): n35, n41, n27, n26.
- Pop-ups (MODS): +15 cortinas, +11 persianas (romana, horizontal alumínio/madeira, rolô), +8 toldos.
- 14 vídeos novos (17:04–17:06) NÃO usados ainda — podem voltar como seção de vídeos.

## 14/12 noite (2) — sugestões aplicadas (Higor aprovou tudo menos WebP e botão "Quero essa")
- Topo: painel Persianas = n23 (sacada clara). Menu "Tecidos" → "Blackout". Card Cortinas: "Wave, prega macho e outros modelos".
- Faixa laranja abaixo do topo (`.trust`): 10x sem juros · Medição na sua casa · Sob medida com instalação · ★ 4,8 no Google.
- Seção Vídeos "Veja instalado." voltou com 4 vídeos novos sem marca d'água (`vid/nv/v1-4.mp4`, 960p, sem som, poster jpg).
- SEO: title "Cortinas e Persianas em Goiânia | Casa Vargas Decor", meta description, og:image, canonical, JSON-LD HomeAndConstructionBusiness (endereço, telefone, nota 4.8, Instagram/Facebook).
- Removidos do repo: `vid/c/` (vídeos 3D) e `js/cortina-video.js`.
- Avaliações do Google já existiam (#avaliacoes).
- Falta: foto nova da fachada; fotos antes/depois; cadastrar o site na Ficha do Google (Higor faz no Google Business).

## 14/12/2026 NOITE (fim) — HANDOFF COMPLETO para seguir em casa

### Estado do site NO AR (branch main, último commit "Topo: foto de tapete mais bonita")
- Topo: 6 painéis (Cortinas n35, Persianas n23, Tapetes **tp/t019** (trocado: Higor achou o t007 feio), Papel pp/m06, Toldos n40, Pisos ps/p04). Logo/título no tamanho que a Herica aprovou (NÃO diminuir).
- Faixa laranja `.trust` abaixo do topo: 10x sem juros · Medição na sua casa · Sob medida com instalação · ★ 4,8 no Google.
- Menu: Produtos · Blackout(#cx) · Trabalhos · Avaliações · Contato.
- #cx NO AR = comparador de FOTOS reais (cx-sem.jpg / cx-com.jpg / n23 / n20), botões "Sem blackout/Com blackout" para cortina e rolô. ⚠ A Herica corrigiu: rolô NÃO é com/sem blackout, é **Tela solar / Blackout** (corrigido só na branch wip-simulacao, ainda não no ar).
- Seção Vídeos "Veja instalado." com 4 vídeos novos `vid/nv/v1-4.mp4` (+ poster .jpg), sem som, preload none. Escolhidos entre os 14 que ela mandou, sem marca TikTok: v1 persiana horizontal madeira sala TV, v2 wave motorizada (aparece controle), v3 horizontal madeira escritório, v4 rolô escritório. Originais em scratchpad `novas/*.mp4` (lista `vl.txt`), também no WhatsApp.
- SEO: title "Cortinas e Persianas em Goiânia | Casa Vargas Decor", meta description, canonical, og:*, JSON-LD HomeAndConstructionBusiness (endereço Rua 86 Setor Sul, tel 62 99667-6218, nota 4.8, Insta/Face).
- Removidos do main: `vid/c/` (vídeos 3D antigos) e `js/cortina-video.js` (estão no histórico git, commit 5efc803).
- Avaliações Google reais já existiam em #avaliacoes.

### Em andamento: REFAZER A SIMULAÇÃO 3D (pedido do Higor: "refaça a simulação com as cortinas apresentadas e aquele negócio que ela falou em cima" = trilho varão suíço)
1. Cena 3D editada na branch **`gravacao`** (`js/cortina.js`), já com push:
   - Varão de madeira trocado por **trilho suíço branco no teto** (BoxGeometry 3.6×0.03×0.045, rodMat alumínio branco) + **sanca de gesso com fita LED** (ceil, cove, lip, led, PointLight ledGlow).
   - Wave: dobras uniformes do topo à barra (`av = c.amax*full`), painel direito com `drapeR.position.z = 0.045` → acabou o "V" no meio quando fechada.
   - Blackout: cor de cinza escuro → **bege** (dye0 0x9c8670) como as fotos dela.
   - Testado ao vivo no Chrome (porta 8790 servindo a pasta `gv`): fechada e aberta, bonito, sem erro.
2. Push na `gravacao` disparou o GitHub Actions "Gravar cortinas", run **49390757987** (5 jobs: wave, prega, rolo, romana, horiz; ~35 min). Baixar:
   `gh run download 49390757987 -R airesaas/casavargasdecor -D rv` → copiar `rv/videos-*/vid/c/*.mp4` para `vid/c/` do site.
   CONFERIR os vídeos antes (amostrar quadros: trilho aparece? sem tela preta? sem V?).
3. Site preparado na branch **`wip-simulacao`** (push feito, NÃO está no ar):
   - #cx volta a ser o simulador em vídeo (markup do commit 5efc803) + `js/cortina-video.js?v=2` + `window.CX_LIGHT`.
   - Texto: "Cortina wave no trilho suíço, com e sem blackout. Persiana rolô em tela solar ou blackout. Feche e veja a luminosidade."
   - Botões rolô: "Tela solar" / "Blackout". Cortina: "Sem blackout" / "Com blackout".
   - Abaixo do simulador: bloco "Fotos reais de clientes" (`.cxreal/.cxr2`) com cx-sem.jpg e cx-com.jpg lado a lado; legendas "Luminosidade suave no ambiente" / "Bloqueia a luminosidade".
   - Para publicar: `git checkout main && git merge wip-simulacao`, adicionar `vid/c/*.mp4` novos, testar local (node _parts/srv.js, porta 8765), push, conferir com curl.

### Áudios da Herica 14/12 17:57 e 17:58 (transcritos)
- O print que ela mandou era só modelo do chat para eu fazer igual.
- **Persiana rolô = tela solar e blackout** (não "com/sem blackout"). Cortina de tecido = com e sem blackout.
- NÃO escrever "a luz atravessa o tecido" — o certo é luminosidade ("atravessa a luminosidade"), não o fio.
- Ela vai mandar (via pai do Higor) as **fichas de tela solar e blackout de persiana**: ler o verso e usar as especificações reais (bloqueia raios UV, reduz o calor, absorve calor, mantém visibilidade etc.). Ainda NÃO recebidas. Quando chegar: atualizar textos do simulador, PR["Persiana"] e card Persianas.

### Pendências
- [ ] Baixar/conferir vídeos do run 49390757987, mesclar wip-simulacao no main, publicar.
- [ ] Fichas tela solar/blackout → textos.
- [ ] Foto nova da fachada; fotos antes/depois (Herica).
- [ ] Higor: colocar link do site na Ficha do Google.
- [ ] Mobile ainda não testado (resize_window não funcionou no Chrome dele).
- Não feitos por decisão do Higor: #4 WebP/otimizar imagens, #7 botão "Quero essa" nas fotos.
- Sobra no CSS: regra `#cx .cxph` do comparador antigo (inofensiva).

- 15/12 16:40: Studio continua UMA pasta, mas a legenda diz de qual piso é: "Piso Studio Sofisticato/Nobile/Bravo · Cor". Sem destaque nos botões Piso Vinílico/Painel Ripado. Vídeo do Romana Roof abrindo no teto (v7) removido.
- 15/12 16:50: nomes completos nos botões e legendas: "Piso Vinílico Sofisticato/Nobile/Bravo/Studio", "Painel Ripado Terraza/Velluto/Splendore". Studio: "Piso Vinílico Studio Nobile · Calacata".
- 15/12 17:00: botões curtos (Sofisticato, Nobile, Bravo, Studio, Terraza, Velluto, Splendore); nome completo só na legenda.
- 15/12 17:10: ao escolher uma linha de piso aparece a especificação do catálogo (tamanho, espessura 2 ou 3 mm, ambiente, uso, garantia; rodapé 15 mm, Slim 10 mm, Light 13 mm). Texto no objeto SP dentro do clique dos filtros (script ferramentas/historico/pisos-spec.js).
- 15/12 17:15: especificação só com os dados da ficha do catálogo (sem texto extra). Herica não quer nada inventado.
- 15/12 17:20: ficha "ESPECIFICAÇÕES" fica no FIM das fotos de Pisos, sempre à vista (Todos = todas as linhas; filtro = só a linha/grupo).
- 15/12 17:35: Rodapé com 33 fotos: 31 perfis recortados das págs. 15 e 16 do catálogo (img/rd/rdN.jpg; nomes em ferramentas/rodapes.txt), mais 2 ambientes.
- 15/12 17:40: Toldo Camboriú adicionado nos filtros e no texto (sem foto ainda; Herica vai mandar).

## 15/12 — fotos encontradas adicionadas (Codex)
- Persianas: 2 fotos Sun Sheer (material Sunscreen e quadro do vídeo sem marca), 3 fotos Plissada do catálogo Persol p.24. Filtro Plissada agora tem fotos.
- Toldos: 5 fotos do catálogo Persol p.39–40, em filtro próprio Toldo Braço Articulado, com nomes A1 Smart, A1 Premium, M1 Premium, Ares Max e Ares Mini. Não confundir com Copacabana/Camboriú. Origem Persol explícita nas legendas.
- Arquivos em img/catalogo/, reduzidos a no máximo 1000 px. Páginas de produto regeneradas com ferramentas/paginas.js.
- Validados no Chrome: filtros Sun Sheer/Plissada e Articulado, fotos carregadas, Camboriú continua vazio. Scripts e referências locais válidos.
