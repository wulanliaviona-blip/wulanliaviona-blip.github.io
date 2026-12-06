(function(){
var CAP={'dm slayer':'Demon Slayer','denji':'Denji (Chainsaw Man)','haikyuu':'Haikyuu!!','aot':'Attack on Titan','spyx':'Spy x Family'};
var EX=['pp github.1.jpeg','pp github.3.jpeg','banner.jpeg'];
var FALL=['dm slayer.jpeg','denji.jpeg','haikyuu.jpeg','aot.jpeg','spyx.jpeg'];
var d=document,st=d.createElement('style');
st.textContent='.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:18px}.gal figure{margin:0;border:1px solid #5d7292;background:rgba(47,123,255,.1);padding:10px;cursor:zoom-in;transition:transform .3s,box-shadow .3s}.gal figure:hover{transform:translateY(-6px) rotate(-1deg);box-shadow:0 0 30px rgba(47,123,255,.5)}.gal img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block;background:#06102e}.gal figcaption{padding:8px 2px 0;font:600 13px "JetBrains Mono",monospace;color:#9fd0ff}#lb{position:fixed;inset:0;z-index:50;background:rgba(5,13,36,.92);display:none;place-items:center;cursor:zoom-out}#lb.on{display:grid}#lb img{max-width:92vw;max-height:88vh;box-shadow:0 0 60px rgba(47,123,255,.5)}';
d.head.appendChild(st);
var sec=d.createElement('section');sec.id='galeri';
sec.innerHTML='<h2>Galeri</h2><p class="cols">Anime favoritku yang sering jadi referensi gambarku. Karakternya cakep-cakep!</p><div class="gal" id="gal"></div>';
(d.getElementById('game')||d.getElementById('contact')).before(sec);
var nv=d.querySelector('nav a[href="#game"]')||d.querySelector('nav a[href="#contact"]');
if(nv){var a=d.createElement('a');a.href='#galeri';a.textContent='Galeri';nv.before(a)}
var lb=d.createElement('div');lb.id='lb';lb.innerHTML='<img alt="">';d.body.appendChild(lb);
var big=lb.firstChild;
lb.onclick=function(){lb.classList.remove('on')};
addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
var g=d.getElementById('gal');
function add(fn){
var base=fn.replace(/\.[^.]+$/,''),cap=CAP[base.toLowerCase()]||base,u=encodeURI(fn);
var f=d.createElement('figure'),im=new Image();
im.loading='lazy';im.alt=cap;im.src=u;im.onerror=function(){f.remove()};
f.appendChild(im);var cp=d.createElement('figcaption');cp.textContent=cap;f.appendChild(cp);
f.onclick=function(){big.src=u;lb.classList.add('on')};
g.appendChild(f)}
fetch('https://api.github.com/repos/wulanliaviona-blip/wulanliaviona-blip.github.io/contents/')
.then(function(r){if(!r.ok)throw 0;return r.json()})
.then(function(l){var n=0;l.forEach(function(it){if(it.type==='file'&&/\.(jpe?g|png|webp|gif)$/i.test(it.name)&&EX.indexOf(it.name)<0){add(it.name);n++}});if(!n)throw 0})
.catch(function(){g.innerHTML='';FALL.forEach(add)});
setTimeout(function(){if(!g.children.length){var p=d.createElement('p');p.className='cols';p.textContent='Segera hadir \u2728';g.after(p)}},3500);
})();
