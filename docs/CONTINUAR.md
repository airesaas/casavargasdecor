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
