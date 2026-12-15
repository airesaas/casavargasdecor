// 15/12/2026 15:19: Herica: nomes dos modelos com inicial maiúscula; "motorizadas e automatizadas".
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const r=(a,b)=>{if(!h.includes(a))throw 'faltou: '+a;h=h.split(a).join(b)};
r('Wave, prega macho, prega americana e movimento novo, em tecido','Wave, Prega Macho, Prega Americana e Movimento Novo, em tecido');
r('Rolô (tela solar, blackout e translúcido), Dual Vision, romana, painel, horizontal de alumínio e de madeira, plissada e Bee House (colmeia). Todas podem ser motorizadas.',
  'Rolô (Tela Solar, Blackout e Translúcido), Dual Vision, Romana, Painel, Horizontal de Alumínio e de Madeira, Plissada e Bee House (colmeia). Todas podem ser motorizadas e automatizadas.');
r('Toldo vertical e de fachada em tela solar, para','Toldo Ipanema Vertical e Copacabana Pivotante, em tela solar, para');
r('Piso vinílico, painéis ripados e rodapés, com instalação.','Piso Vinílico (Sofisticato, Nobile e Bravo), Painel Ripado e Rodapé, com instalação.');
r('<small>Wave, prega macho e outros modelos</small>','<small>Wave, Prega Macho e outros modelos</small>');
r('<small>Rolô, Dual Vision, romana, horizontal, madeira, plissada, Bee House</small>','<small>Rolô, Dual Vision, Romana, Horizontal, Madeira, Plissada, Bee House</small>');
r('<small>Vinílico, painel ripado e rodapé</small>','<small>Vinílico, Painel Ripado e Rodapé</small>');
fs.writeFileSync(f,h);console.log('ok');
