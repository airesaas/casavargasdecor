 /* ---------- sala de exemplo ---------- */
 var cv=$('cv'),ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
 var S={prod:'voil',close:.55,wall:'lin',rug:'list',rugSize:1,cush:'list',cushSize:2,qty:3};
 var WALLS=[['liso','Liso areia'],['list','Listrado'],['geo','Geométrico 3D'],['flor','Floral'],['lin','Linho texturizado'],['rip','Madeira ripada']];
 var RUGS=[['list','Listrado'],['persa','Clássico'],['geo','Geométrico'],['liso','Liso com borda'],['xad','Xadrez']];
 var RSIZE=[['1,50 × 2,00 m',.8],['2,00 × 2,50 m',1],['2,50 × 3,00 m',1.22]];
 var CUSH=[['lin','Linho liso'],['list','Listrado'],['geo','Geométrico'],['vel','Veludo mostarda'],['flor','Floral'],['bou','Bouclé branco']];
 var CSIZE=[[30,50,'Lombar 30 × 50 cm'],[40,40,'40 × 40 cm'],[45,45,'45 × 45 cm'],[50,50,'50 × 50 cm'],[60,60,'60 × 60 cm']];
 var PRODS=[['none','Sem proteção','janela nua'],['voil','Cortina voil','filtra a luz'],['black','Cortina blackout','escuro total'],['rolo','Persiana rolô tela solar','1% de abertura'],['hor','Persiana horizontal','lâminas']];
 var TIMES=[['Manhã',9],['Tarde',14],['Entardecer',18.5],['Noite',22]];
 var OPENS=[['Aberta',.12],['Pela metade',.55],['Fechada',1]];

 function pw(c,t,x,y,w,h){
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();var i,j,k;
  if(t==='liso'){c.fillStyle='#d8c7ac';c.fillRect(x,y,w,h)}
  else if(t==='list'){c.fillStyle='#eadfcb';c.fillRect(x,y,w,h);c.fillStyle='#c9b48f';for(i=0;i<w;i+=48)c.fillRect(x+i,y,22,h)}
  else if(t==='geo'){var s=44;for(j=0;j<h/s+1;j++)for(i=0;i<w/s+1;i++){var X=x+i*s,Y=y+j*s;c.fillStyle='#e2cdb4';c.fillRect(X,Y,s,s);c.fillStyle='#c9ab8c';c.beginPath();c.moveTo(X,Y);c.lineTo(X+s,Y);c.lineTo(X+s/2,Y+s/2);c.fill();c.fillStyle='#f1e2cf';c.beginPath();c.moveTo(X,Y);c.lineTo(X,Y+s);c.lineTo(X+s/2,Y+s/2);c.fill();c.fillStyle='#b99877';c.beginPath();c.moveTo(X+s,Y+s);c.lineTo(X,Y+s);c.lineTo(X+s/2,Y+s/2);c.fill()}}
  else if(t==='flor'){c.fillStyle='#ecdad4';c.fillRect(x,y,w,h);for(j=0;j<h/70+1;j++)for(i=0;i<w/70+1;i++){var cx=x+i*70+(j%2?35:0),cy=y+j*70;c.fillStyle='#8fa683';c.beginPath();c.ellipse(cx+14,cy+10,14,6,.6,0,7);c.fill();c.beginPath();c.ellipse(cx-14,cy+12,14,6,-.6,0,7);c.fill();c.fillStyle='#c98b86';for(k=0;k<5;k++){c.beginPath();c.arc(cx+Math.cos(k*1.256)*9,cy+Math.sin(k*1.256)*9,8,0,7);c.fill()}c.fillStyle='#f0c36a';c.beginPath();c.arc(cx,cy,5,0,7);c.fill()}}
  else if(t==='lin'){c.fillStyle='#d9d2c4';c.fillRect(x,y,w,h);c.fillStyle='rgba(60,50,35,.08)';for(i=0;i<h;i+=3)c.fillRect(x,y+i,w,1);for(i=0;i<w;i+=5)c.fillRect(x+i,y,1,h)}
  else{c.fillStyle='#2f2118';c.fillRect(x,y,w,h);for(i=0;i<w;i+=30){c.fillStyle=(i/30)%2?'#a97b4c':'#b88a5a';c.fillRect(x+i+2,y,26,h)}}
  c.restore();
 }
 function pr(c,t,x,y,w,h){
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();var i,j,k;
  if(t==='list'){for(i=0,k=0;i<h;i+=h/10,k++){c.fillStyle=k%2?'#ece2c8':'#17161a';c.fillRect(x,y+i,w,h/10+1)}}
  else if(t==='persa'){c.fillStyle='#7a2f2a';c.fillRect(x,y,w,h);c.strokeStyle='#e8d9b5';c.lineWidth=h*.05;c.strokeRect(x+h*.07,y+h*.07,w-h*.14,h*.86);c.strokeStyle='#d9b36a';c.lineWidth=3;c.strokeRect(x+h*.16,y+h*.16,w-h*.32,h*.68);
   var mx=x+w/2,my=y+h/2;c.fillStyle='#d9b36a';c.beginPath();c.moveTo(mx,my-h*.3);c.lineTo(mx+w*.22,my);c.lineTo(mx,my+h*.3);c.lineTo(mx-w*.22,my);c.fill();c.fillStyle='#7a2f2a';c.beginPath();c.moveTo(mx,my-h*.2);c.lineTo(mx+w*.13,my);c.lineTo(mx,my+h*.2);c.lineTo(mx-w*.13,my);c.fill();c.fillStyle='#e8d9b5';c.beginPath();c.arc(mx,my,h*.05,0,7);c.fill()}
  else if(t==='geo'){c.fillStyle='#d7cab5';c.fillRect(x,y,w,h);c.strokeStyle='#4b4036';c.lineWidth=4;for(k=1;k<=6;k++){var f=k/6;c.beginPath();c.moveTo(x+w/2,y+h/2-h*.5*f);c.lineTo(x+w/2+w*.5*f,y+h/2);c.lineTo(x+w/2,y+h/2+h*.5*f);c.lineTo(x+w/2-w*.5*f,y+h/2);c.closePath();c.stroke()}}
  else if(t==='liso'){c.fillStyle='#bcae9a';c.fillRect(x,y,w,h);c.strokeStyle='#9c8e7a';c.lineWidth=h*.05;c.strokeRect(x+h*.08,y+h*.08,w-h*.16,h*.84)}
  else{var s=h/6;for(j=0;j<7;j++)for(i=0;i<w/s+1;i++){c.fillStyle=(i+j)%2?'#d8d2c6':'#3c3a40';c.fillRect(x+i*s,y+j*s,s+1,s+1)}}
  c.restore();
 }
 function pc(c,t,x,y,w,h){
  var r=Math.min(w,h)*.16,i,k;
  c.save();c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.clip();
  if(t==='lin'){c.fillStyle='#cdb99a';c.fillRect(x,y,w,h);c.fillStyle='rgba(80,60,30,.1)';for(i=0;i<h;i+=4)c.fillRect(x,y+i,w,1)}
  else if(t==='list'){c.fillStyle='#efe6d4';c.fillRect(x,y,w,h);c.fillStyle='#2f4058';for(i=w*.06;i<w;i+=w*.2)c.fillRect(x+i,y,w*.08,h)}
  else if(t==='geo'){c.fillStyle='#d9c4a0';c.fillRect(x,y,w,h);c.fillStyle='#5a6b5d';var s=w/5;for(var j=0;j<6;j++)for(i=0;i<6;i++){c.beginPath();c.moveTo(x+i*s,y+(j+1)*s);c.lineTo(x+i*s+s/2,y+j*s);c.lineTo(x+(i+1)*s,y+(j+1)*s);c.fill()}}
  else if(t==='vel'){var g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#dca83c');g.addColorStop(1,'#a8721a');c.fillStyle=g;c.fillRect(x,y,w,h)}
  else if(t==='flor'){c.fillStyle='#e8d3cf';c.fillRect(x,y,w,h);for(k=0;k<9;k++){var cx=x+((k*37)%100)/100*w,cy=y+((k*61)%100)/100*h;c.fillStyle='#c98b86';c.beginPath();c.arc(cx,cy,w*.07,0,7);c.fill();c.fillStyle='#8fa683';c.beginPath();c.ellipse(cx+w*.09,cy+w*.03,w*.06,w*.025,.5,0,7);c.fill()}}
  else{c.fillStyle='#f3efe6';c.fillRect(x,y,w,h);c.strokeStyle='rgba(60,50,35,.2)';c.lineWidth=2;for(k=0;k<70;k++){c.beginPath();c.arc(x+((k*53)%100)/100*w,y+((k*29)%100)/100*h,w*.04,0,6);c.stroke()}}
  var rg=c.createRadialGradient(x+w*.4,y+h*.35,w*.05,x+w*.5,y+h*.5,w*.75);rg.addColorStop(0,'rgba(255,255,255,.22)');rg.addColorStop(1,'rgba(0,0,0,.28)');c.fillStyle=rg;c.fillRect(x,y,w,h);
  c.restore();
  c.save();c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=2;c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.stroke();c.restore();
 }
 function thumb(kind,id){
  var cn=document.createElement('canvas');cn.width=120;cn.height=120;var c=cn.getContext('2d');c.fillStyle='#2a2630';c.fillRect(0,0,120,120);c.save();c.scale(120/280,120/280);
  if(kind==='wall')pw(c,id,0,0,280,280);else if(kind==='rug')pr(c,id,20,40,240,200);else pc(c,id,40,40,200,200);
  c.restore();return cn;
 }

 var tw=null;
 function animClose(to){
  if(tw)cancelAnimationFrame(tw);var from=S.close,t0=null;
  function st(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/900),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;S.close=from+(to-from)*e;draw();if(k<1)tw=requestAnimationFrame(st);else{tw=null;refreshTap()}}
  tw=requestAnimationFrame(st);
 }
 function refreshTap(){var b=$('tapBtn');b.textContent=S.close>.6?'Toque para abrir a cortina':'Toque para ver o efeito da cortina na sala';[].forEach.call($('simOpen').children,function(c,i){c.setAttribute('aria-pressed',Math.abs(OPENS[i][1]-S.close)<.03)})}
 $('tapBtn').addEventListener('click',function(){
  if(S.prod==='none'){S.prod='voil';[].forEach.call($('simProd').children,function(c,i){c.setAttribute('aria-pressed',PRODS[i][0]==='voil')})}
  animClose(S.close>.6?.12:1);
 });

 function group(host,list,pressedFn,onPick){
  list.forEach(function(it,i){
   var b=document.createElement('button');b.type='button';b.className='seg';
   b.innerHTML=it.html;b.setAttribute('aria-pressed',pressedFn(i));
   b.addEventListener('click',function(){onPick(i);[].forEach.call(host.children,function(c,k){c.setAttribute('aria-pressed',pressedFn(k))});draw();refreshTap()});
   host.appendChild(b);
  });
 }
 group($('simTime'),TIMES.map(function(t){return{html:t[0]}}),function(i){return Math.abs(TIMES[i][1]-hour)<.01},function(i){applyHour(TIMES[i][1])});
 group($('simProd'),PRODS.map(function(p){return{html:'<span>'+p[1]+'</span><small>'+p[2]+'</small>'}}),function(i){return PRODS[i][0]===S.prod},function(i){S.prod=PRODS[i][0]});
 group($('simOpen'),OPENS.map(function(o){return{html:o[0]}}),function(i){return Math.abs(OPENS[i][1]-S.close)<.03},function(i){animClose(OPENS[i][1])});
 function thumbs(host,kind,list,key){
  list.forEach(function(it){
   var b=document.createElement('button');b.type='button';b.className='th';b.setAttribute('aria-pressed',S[key]===it[0]);
   b.appendChild(thumb(kind,it[0]));var s=document.createElement('span');s.textContent=it[1];b.appendChild(s);
   b.addEventListener('click',function(){S[key]=it[0];[].forEach.call(host.children,function(c,k){c.setAttribute('aria-pressed',list[k][0]===S[key])});draw()});
   host.appendChild(b);
  });
 }
 thumbs($('wallOpts'),'wall',WALLS,'wall');thumbs($('rugOpts'),'rug',RUGS,'rug');thumbs($('cushOpts'),'cush',CUSH,'cush');
 group($('rugSize'),RSIZE.map(function(r){return{html:r[0]}}),function(i){return i===S.rugSize},function(i){S.rugSize=i});
 group($('cushSize'),CSIZE.map(function(c){return{html:c[2]}}),function(i){return i===S.cushSize},function(i){S.cushSize=i});
 group($('cushQty'),[1,2,3,4].map(function(n){return{html:String(n)}}),function(i){return i+1===S.qty},function(i){S.qty=i+1});

 var tabs=['Janela','Parede','Tapete','Almofadas'],tb=$('tabs');
 tabs.forEach(function(n,i){
  var b=document.createElement('button');b.type='button';b.className='tab';b.textContent=n;b.setAttribute('role','tab');
  b.addEventListener('click',function(){showTab(i)});tb.appendChild(b);
 });
 function showTab(i){[].forEach.call(tb.children,function(c,k){c.setAttribute('aria-selected',k===i)});for(var k=0;k<4;k++)$('pane-'+k).style.display=k===i?'grid':'none'}
 showTab(0);

 function lerp(a,b,t){return a+(b-a)*t}
 function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();ctx.fill()}
 function draw(){
  var t=((hour-6+24)%24)/12,day=t<1,el=day?Math.sin(Math.PI*t):0,p=day?t:t-1;
  var c=S.close,cur=S.prod,T=1,V=1,cov=0,f=0;
  if(cur==='voil'){cov=2*(.12+.38*c);T=1-cov*.5;V=1-cov*.3}
  if(cur==='black'){cov=2*(.12+.38*c);T=1-cov;V=1-cov}
  if(cur==='rolo'){T=1-.9*c;V=1-.55*c}
  if(cur==='hor'){f=.15+.85*c;T=1-.9*f;V=1-.8*f}
  var amb=.34+.66*Math.sqrt(el*T);
  ctx.clearRect(0,0,W,H);
  /* parede e piso */
  pw(ctx,S.wall,0,0,W,H*.72);
  ctx.fillStyle='#efe6d8';ctx.fillRect(0,H*.72-10,W,10);
  var g=ctx.createLinearGradient(0,H*.72,0,H);g.addColorStop(0,'#a8794c');g.addColorStop(1,'#7d5634');ctx.fillStyle=g;ctx.fillRect(0,H*.72,W,H*.28);
  ctx.strokeStyle='rgba(0,0,0,.12)';ctx.lineWidth=2;for(var q=1;q<6;q++){ctx.beginPath();ctx.moveTo(0,H*.72+q*q*5.2);ctx.lineTo(W,H*.72+q*q*5.2);ctx.stroke()}
  /* quadro */
  ctx.fillStyle='#3a2c20';ctx.fillRect(W*.8,H*.1,120,160);ctx.fillStyle='#f3ece0';ctx.fillRect(W*.8+8,H*.1+8,104,144);ctx.fillStyle='#c98b5b';ctx.fillRect(W*.8+24,H*.1+30,72,50);ctx.fillStyle='#6f8f7b';ctx.fillRect(W*.8+24,H*.1+86,72,36);
  /* tapete */
  var rs=RSIZE[S.rugSize][1],tw0=W*.5*rs,bw0=W*.78*rs,ty=H*.79,by=H*.985;
  ctx.save();ctx.beginPath();ctx.moveTo(W/2-tw0/2,ty);ctx.lineTo(W/2+tw0/2,ty);ctx.lineTo(W/2+bw0/2,by);ctx.lineTo(W/2-bw0/2,by);ctx.closePath();ctx.clip();
  pr(ctx,S.rug,W/2-bw0/2,ty,bw0,by-ty);ctx.restore();
  /* sofá */
  var sx=W*.22,sw=W*.56;
  ctx.fillStyle='#4a3a30';ctx.fillRect(sx+30,H*.78,16,H*.04);ctx.fillRect(sx+sw-46,H*.78,16,H*.04);
  ctx.fillStyle='#6f5d52';rr(sx,H*.5,sw,H*.2,30);
  ctx.fillStyle='#85705f';rr(sx-12,H*.63,sw+24,H*.16,24);
  ctx.fillStyle='#7a6657';rr(sx-34,H*.56,64,H*.24,26);rr(sx+sw-30,H*.56,64,H*.24,26);
  /* almofadas */
  var cs=CSIZE[S.cushSize],cw=Math.min(190,cs[0]*3.2),ch=Math.min(190,cs[1]*3.2),n=S.qty;
  for(var i=0;i<n;i++){
   var span=sw-100-cw,cx=sx+50+(n===1?span/2:i*span/(n-1)),cy=H*.63-ch+22;
   ctx.save();ctx.translate(cx+cw/2,cy+ch/2);ctx.rotate((i%2?.05:-.05));pc(ctx,S.cush,-cw/2,-ch/2,cw,ch);ctx.restore();
  }
  /* abajur */
  ctx.fillStyle='#3a2c20';ctx.fillRect(W*.115,H*.47,6,H*.3);ctx.fillStyle='rgba(255,214,140,'+(.5+.5*(1-amb))+')';ctx.beginPath();ctx.moveTo(W*.095,H*.4);ctx.lineTo(W*.14,H*.4);ctx.lineTo(W*.155,H*.48);ctx.lineTo(W*.08,H*.48);ctx.fill();
  /* escurece o ambiente, menos a janela */
  var wx=W*.3,wy=H*.07,ww=W*.4,wh=H*.38;
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);ctx.rect(wx,wy,ww,wh);ctx.clip('evenodd');ctx.fillStyle='rgba(8,10,26,'+((1-amb)*.8)+')';ctx.fillRect(0,0,W,H);ctx.restore();
  /* janela */
  ctx.save();ctx.beginPath();ctx.rect(wx,wy,ww,wh);ctx.clip();
  var sg=ctx.createLinearGradient(0,wy,0,wy+wh);
  if(el>.3){sg.addColorStop(0,'#5aa7ec');sg.addColorStop(1,'#d3ebff')}
  else if(el>0){var k=el/.3;sg.addColorStop(0,'rgb('+Math.round(lerp(40,90,k))+','+Math.round(lerp(50,167,k))+','+Math.round(lerp(110,236,k))+')');sg.addColorStop(1,'rgb(255,'+Math.round(lerp(150,235,k))+','+Math.round(lerp(90,255,k))+')')}
  else{sg.addColorStop(0,'#060a1e');sg.addColorStop(1,'#1a2352')}
  ctx.fillStyle=sg;ctx.fillRect(wx,wy,ww,wh);
  if(el<=.05){ctx.fillStyle='rgba(255,255,255,.8)';for(var s=0;s<34;s++){ctx.fillRect(wx+((s*97)%100)/100*ww,wy+((s*53)%70)/100*wh,2,2)}}
  var bx=wx+ww*(.1+.8*p),by2=wy+wh*(.85-.7*Math.sin(Math.PI*p));
  if(day){var sr=ctx.createRadialGradient(bx,by2,4,bx,by2,90);sr.addColorStop(0,'#fff8dc');sr.addColorStop(.25,'#ffd45e');sr.addColorStop(1,'rgba(255,200,80,0)');ctx.fillStyle=sr;ctx.fillRect(wx,wy,ww,wh)}
  else{ctx.fillStyle='#eef2ff';ctx.beginPath();ctx.arc(bx,by2,20,0,7);ctx.fill();ctx.fillStyle='#0b1030';ctx.beginPath();ctx.arc(bx+9,by2-4,17,0,7);ctx.fill()}
  ctx.fillStyle=el>0?'#3f7d4a':'#0c1a14';ctx.beginPath();ctx.moveTo(wx,wy+wh);ctx.lineTo(wx,wy+wh*.78);ctx.quadraticCurveTo(wx+ww*.3,wy+wh*.64,wx+ww*.6,wy+wh*.8);ctx.quadraticCurveTo(wx+ww*.85,wy+wh*.72,wx+ww,wy+wh*.76);ctx.lineTo(wx+ww,wy+wh);ctx.fill();
  if(cur==='voil'||cur==='black'){
   var pwd=ww*(.12+.38*c);
   [wx,wx+ww-pwd].forEach(function(X){
    ctx.fillStyle=cur==='voil'?'rgba(250,246,238,.66)':'#2a2832';ctx.fillRect(X,wy,pwd,wh);
    for(var i=0;i<pwd;i+=16){ctx.fillStyle=cur==='voil'?'rgba(255,255,255,.38)':'rgba(255,255,255,.08)';ctx.fillRect(X+i,wy,7,wh)}
   });
  }
  if(cur==='rolo'){var rh=wh*c;ctx.fillStyle='rgba(78,76,80,.94)';ctx.fillRect(wx,wy,ww,rh);ctx.fillStyle='#d9d4cb';ctx.fillRect(wx,wy+rh-4,ww,6)}
  if(cur==='hor'){var nn=14,chh=wh/nn,th=chh*f;for(var j=0;j<nn;j++){var y0=wy+j*chh;ctx.fillStyle='#e9e3d8';ctx.fillRect(wx,y0,ww,th);ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(wx,y0+th-2,ww,2)}}
  ctx.restore();
  ctx.lineWidth=12;ctx.strokeStyle='#4a3626';ctx.strokeRect(wx,wy,ww,wh);
  ctx.fillStyle='#4a3626';ctx.fillRect(wx-22,wy-24,ww+44,10);ctx.fillRect(wx-10,wy+wh+6,ww+20,10);
  /* luz no chão */
  var shift=-(p-.5)*W*.45,a=.5*el*T;
  if(a>.01){var lg=ctx.createLinearGradient(0,H*.72,0,H);lg.addColorStop(0,'rgba(255,226,150,'+a+')');lg.addColorStop(1,'rgba(255,214,120,'+(a*.4)+')');ctx.fillStyle=lg;ctx.beginPath();ctx.moveTo(wx+ww*.1,H*.72);ctx.lineTo(wx+ww*.9,H*.72);ctx.lineTo(wx+ww+shift+ww*.2,H);ctx.lineTo(wx+shift-ww*.1,H);ctx.closePath();ctx.fill()}
  var lamp=1-Math.min(1,amb*2.6);
  if(lamp>.05){var lgx=ctx.createRadialGradient(W*.118,H*.46,6,W*.118,H*.46,W*.28);lgx.addColorStop(0,'rgba(255,200,110,'+(.45*lamp)+')');lgx.addColorStop(1,'rgba(255,200,110,0)');ctx.fillStyle=lgx;ctx.fillRect(0,0,W,H)}
  $('mLight').textContent=Math.round(el*T*100)+'%';
  $('mView').textContent=Math.round(V*100)+'%';
  var wn=WALLS.filter(function(x){return x[0]===S.wall})[0][1],rn=RUGS.filter(function(x){return x[0]===S.rug})[0][1],cn=CUSH.filter(function(x){return x[0]===S.cush})[0][1],pn=PRODS.filter(function(x){return x[0]===S.prod})[0][1];
  var msg='Olá, Casa Vargas Decor! Montei uma sala no site e gostei de: '+(S.prod==='none'?'':'janela com '+pn.toLowerCase()+'; ')+'papel de parede '+wn.toLowerCase()+'; tapete '+rn.toLowerCase()+' de '+RSIZE[S.rugSize][0]+'; '+S.qty+' almofada(s) '+cn.toLowerCase()+' de '+CSIZE[S.cushSize][2]+'. Podem me passar um orçamento?';
  $('roomSend').href='https://api.whatsapp.com/send?phone=5562999830879&text='+encodeURIComponent(msg);
 }
 /* almofadas no cartão de produtos */
 var cc=document.getElementById('cardCush');
 if(cc){var c2=cc.getContext('2d'),gg=c2.createLinearGradient(0,0,0,cc.height);gg.addColorStop(0,'#3a2a12');gg.addColorStop(1,'#121014');c2.fillStyle=gg;c2.fillRect(0,0,cc.width,cc.height);
  [['lin',40,150,170,170],['list',190,110,200,200],['vel',360,170,150,150],['geo',120,260,150,150],['bou',300,300,170,170]].forEach(function(m){pc(c2,m[0],m[1],m[2]+20,m[3],m[4])});}
