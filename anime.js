(function(){
var CAP={'dm slayer':'Demon Slayer','denji':'Denji (Chainsaw Man)','haikyuu':'Haikyuu!!','aot':'Attack on Titan','spyx':'Spy x Family'};
var EX=['pp github.1.jpeg','pp github.3.jpeg','banner.jpeg'];
var FALL=['dm slayer.jpeg','denji.jpeg','haikyuu.jpeg','aot.jpeg','spyx.jpeg'];
var MINE=/^sma\d+/i;
var d=document,st=d.createElement('style');
st.textContent='.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:18px;margin-bottom:40px}.gal figure{margin:0;border:1px solid #5d7292;background:rgba(47,123,255,.1);padding:10px;cursor:zoom-in;transition:transform .3s,box-shadow .3s}.gal figure:hover{transform:translateY(-6px) rotate(-1deg);box-shadow:0 0 30px rgba(47,123,255,.5)}.gal img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block;background:#06102e}.gal figcaption{padding:8px 2px 0;font:600 13px "JetBrains Mono",monospace;color:#9fd0ff}.sub{margin:30px 0 14px}#lb{position:fixed;inset:0;z-index:50;background:rgba(5,13,36,.92);display:none;place-items:center;cursor:zoom-out}#lb.on{display:grid}#lb img{max-width:92vw;max-height:88vh;box-shadow:0 0 60px rgba(47,123,255,.5)}';
d.head.appendChild(st);
var sec=d.createElement('section');sec.id='galeri';
sec.innerHTML='<h2>Galeri</h2>'+
'<h3 class="sub">Anime dengan karakter cakep-cakep.</h3><p class="cols">ini dia anime dengan karakter cakep-cakep! menurut saya, walaupun gitu aku bukan wibu,aku cuma obses sama karakter-karakternya. jangan tanya soal episode ga pernah tamat soalnya,keburu husbuin doang.</p><div class="gal" id="gal-fav"></div>'+
'<h3 class="sub">Riwayat gambar</h3><p class="cols">ini gambaran tangan sendiri, terinspirasi dari karakter anime yang ku tonton,sekilas emang biasa aja,tapi pas masih di gambar,yaudah biasa juga.tapi dari hobi yang satu ini aku jadi punya pengalaman,bisa bantu orang-orang yang butuh di gambarkan,sederhananya si joki ya,percaya atau engga gambar tu rasanya aasikk banget.tapi dah setahun ini gapernah gambar lagi gatau kenapa,mungkin aku dah dewasa.</p><div class="gal" id="gal-mine"></div>';
(d.getElementById('game')||d.getElementById('contact')).before(sec);
var nv=d.querySelector('nav a[href="#game"]')||d.querySelector('nav a[href="#contact"]');
if(nv){var a=d.createElement('a');a.href='#galeri';a.textContent='Galeri';nv.before(a)}
var lb=d.createElement('div');lb.id='lb';lb.innerHTML='<img alt="">';d.body.appendChild(lb);
var big=lb.firstChild;
lb.onclick=function(){lb.classList.remove('on')};
addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
var gFav=d.getElementById('gal-fav'),gMine=d.getElementById('gal-mine');
function add(fn,g){
var base=fn.replace(/\.[^.]+$/,''),cap=CAP[base.toLowerCase()]||base,u=encodeURI(fn);
var f=d.createElement('figure'),im=new Image();
im.loading='lazy';im.alt=cap;im.src=u;im.onerror=function(){f.remove()};
f.appendChild(im);var cp=d.createElement('figcaption');cp.textContent=cap;f.appendChild(cp);
f.onclick=function(){big.src=u;lb.classList.add('on')};
g.appendChild(f)}
function num(s){return parseInt(s.replace(/\D/g,''),10)||0}
fetch('https://api.github.com/repos/wulanliaviona-blip/wulanliaviona-blip.github.io/contents/')
.then(function(r){if(!r.ok)throw 0;return r.json()})
.then(function(l){
var files=l.filter(function(it){return it.type==='file'&&/\.(jpe?g|png|webp|gif)$/i.test(it.name)&&EX.indexOf(it.name)<0}).map(function(it){return it.name});
var mine=files.filter(function(n){return MINE.test(n)}).sort(function(x,y){return num(x)-num(y)});
var fav=files.filter(function(n){return !MINE.test(n)});
if(!files.length)throw 0;
fav.forEach(function(n){add(n,gFav)});
mine.forEach(function(n){add(n,gMine)});
})
.catch(function(){FALL.forEach(function(n){add(n,gFav)})});
})();
