# Continuar o site Casa Vargas em casa (com a Herica junto)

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
