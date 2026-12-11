const fs=require('fs');process.chdir(__dirname+'/..');let h=fs.readFileSync('index.html','utf8');
const a=h.indexOf('<script>(function(){var c=document.getElementById("cx")');const b=h.indexOf('</script>',a)+9;
if(a<0)throw 'loader miss';
const meta=fs.readFileSync('vid/c/meta.json','utf8');
h=h.slice(0,a)+'<script>window.CX_LIGHT='+meta+'</script><script src="js/cortina-video.js" defer></script>'+h.slice(b);
const css='#cx .cxv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s;cursor:pointer;background:#050505}#cx .cxv.on{opacity:1}\n';
const i=h.lastIndexOf('</style>');h=h.slice(0,i)+css+h.slice(i);
fs.writeFileSync('index.html',h);console.log('ok');
