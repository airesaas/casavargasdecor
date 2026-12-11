/* ===== revolução: movimentos ===== */
(function(){
 var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 requestAnimationFrame(function(){setTimeout(function(){document.documentElement.classList.add('loaded')},80)});
 var q=function(s){return document.querySelector(s)};
 /* frase que acende */
 var sp=q('.say p');
 if(sp){var html=sp.innerHTML.replace(/<em>(.*?)<\/em>/g,function(_,w){return w.split(' ').map(function(x){return '\u0001'+x}).join(' ')});
  sp.innerHTML=html.split(' ').map(function(w){var g=w.charAt(0)==='\u0001';return '<span'+(g?' class="gold"':'')+'>'+w.replace('\u0001','')+'</span>'}).join(' ')}
 var words=sp?sp.querySelectorAll('span'):[];
 var chap=q('.chap'),cts=chap?chap.querySelectorAll('.ct'):[],imgs=chap?chap.querySelectorAll('.frames img'):[],numEl=chap?chap.querySelector('.num'):null,barI=chap?chap.querySelector('.bar i'):null,cur=-1;
 var tr=q('#trabalhos'),rail=q('#rail'),hp=q('#trabalhos .hp'),bgph=q('.hero .bgph'),hstage=q('.hstage');
 function sizeTr(){if(!tr||!rail)return;if(innerWidth>920){var extra=rail.scrollWidth-innerWidth+innerWidth*.14;tr.style.height=(innerHeight+Math.max(0,extra))+'px'}else{tr.style.height='';rail.style.transform=''}}
 addEventListener('resize',sizeTr);addEventListener('load',sizeTr);setTimeout(sizeTr,600);
 function tick(){
  var vh=innerHeight,y=scrollY;
  if(!RM&&bgph){bgph.style.transform='scale(1.1) translateY('+(y*.25)+'px)';if(hstage)hstage.style.marginTop=(-y*.12)+'px'}
  if(chap){var r=chap.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-vh))),n=cts.length,i=Math.min(n-1,Math.floor(p*n*.999));
   if(barI)barI.style.width=(p*100)+'%';
   if(i!==cur){cur=i;[].forEach.call(cts,function(c,k){c.classList.toggle('on',k===i)});[].forEach.call(imgs,function(m,k){m.classList.toggle('on',k<=i)});if(numEl)numEl.textContent='0'+(i+1)}}
  if(words.length){var b=sp.getBoundingClientRect(),pp=Math.min(1,Math.max(0,(vh*.85-b.top)/(b.height+vh*.35))),lit=Math.round(pp*words.length);[].forEach.call(words,function(w,k){w.classList.toggle('lit',k<lit)})}
  if(tr&&rail&&innerWidth>920){var t=tr.getBoundingClientRect(),q2=Math.min(1,Math.max(0,-t.top/(t.height-vh))),max=rail.scrollWidth-innerWidth+innerWidth*.14;rail.style.transform='translateX('+(-q2*Math.max(0,max))+'px)'}
 }
 var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){tk=false;tick()})}},{passive:true});tick();
 /* títulos e cartões entram */
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.2});
 setTimeout(function(){[].forEach.call(document.querySelectorAll('.head,.pcard'),function(el){io.observe(el)})},50);
})();
