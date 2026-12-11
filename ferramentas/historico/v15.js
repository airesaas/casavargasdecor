const fs=require('fs');process.chdir(__dirname+'/..');let h=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!h.includes(a))throw new Error('MISS '+a.slice(0,60));h=h.split(a).join(b)};
R(`<figcaption>'+m[1]+'</figcaption></figure>'`,
  `<figcaption>'+m[1]+'</figcaption><button class=\\"like\\" data-cat=\\"'+p[0]+'\\" data-name=\\"'+m[1]+'\\" data-src=\\"'+m[0]+'\\">♥ Gostei</button></figure>'`);
R(`alt="Papel de parede do catálogo" loading="lazy">'`,
  `alt="Papel de parede do catálogo" loading="lazy"><button class="like" data-cat="Papel de parede" data-name="Modelo '+(+n)+'" data-src="img/pp/m'+n+'.jpg">♥ Gostei</button>'`);
R("var lb=$('lb');","document.addEventListener('click',function(e){var b=e.target.closest('.like');if(!b)return;e.preventDefault();e.stopPropagation();b.classList.add('on');var url=location.origin+location.pathname.replace(/index\\.html$/,'')+b.dataset.src;var t='Olá, Casa Vargas Decor! Gostei deste modelo de '+b.dataset.cat.toLowerCase()+' ('+b.dataset.name+') que vi no site: '+url+' Pode me passar um orçamento?';setTimeout(function(){window.open('https://api.whatsapp.com/send?phone=5562999830879&text='+encodeURIComponent(t),'_blank')},250)},true);\n var lb=$('lb');");
const css=`
.word{font-size:clamp(30px,min(5.6vw,9.5vh),92px)!important}
.mark{width:clamp(80px,min(13vw,15vh),170px)!important}
#topo{height:auto!important;min-height:100svh;padding:84px 0 32px!important}
.toast{left:auto!important;right:18px;transform:translateY(140%)!important}.toast.on{transform:none!important}
@media(max-width:640px){.toast{right:12px;left:12px!important}}
.like{position:absolute;top:8px;right:8px;z-index:3;border:0;border-radius:999px;padding:7px 12px;font:700 12.5px/1 inherit;background:rgba(255,255,255,.92);color:#111;cursor:pointer;transition:transform .35s var(--e),background .3s,color .3s}
.like:hover{transform:scale(1.08)}.like.on{background:var(--o);color:#000;animation:beat .5s var(--e)}
@keyframes beat{40%{transform:scale(1.25)}}
.ppi{position:relative}
`;
const i=h.lastIndexOf('</style>');h=h.slice(0,i)+css+h.slice(i);
fs.writeFileSync('index.html',h);console.log('ok');
