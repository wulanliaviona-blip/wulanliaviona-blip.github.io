(function(){
var LIST=[['dm slayer.jpeg','Fan art: Demon Slayer'],['denji.jpeg','Fan art: Denji (Chainsaw Man)'],['haikyuu.jpeg','Fan art: Haikyuu!!'],['aot.jpeg','Fan art: Attack on Titan'],['spyx.jpeg','Fan art: Spy x Family']];
var d=document,st=d.createElement('style');
st.textContent='.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:18px}.gal figure{margin:0;border:1px solid #5d7292;background:rgba(47,123,255,.1);padding:10px;cursor:zoom-in;transition:transform .3s,box-shadow .3s}.gal figure:hover{transform:translateY(-6px) rotate(-1deg);box-shadow:0 0 30px rgba(47,123,255,.5)}.gal img,.gal video{width:100%;aspect-ratio:4/5;object-fit:cover;display:block;background:#06102e}.gal figcaption{padding:8px 2px 0;font:600 13px "JetBrains Mono",monospace;color:#9fd0ff}#lb{position:fixed;inset:0;z-index:50;background:rgba(5,13,36,.92);display:none;place-items:center;cursor:zoom-out}#lb.on{display:grid}#lb img,#lb video{max-width:92vw;max-height:88vh;box-shadow:0 0 60px rgba(47,123,255,.5)}#lb video{display:none}#lb.v video{display:block}#lb.v img{display:none}';
d.head.appendChild(st);
var sec=d.createElement('section');sec.id='galeri';
sec.innerHTML='<h2>Galeri</h2><p class="cols">Gambar anime buatanku. Banyak yang belum selesai, dan itu bagian dari prosesnya.</p><div class="gal" id="gal"></div>';
(d.getElementById('game')||d.getElementById('contact')).before(sec);
var nv=d.querySelector('nav a[href="#game"]')||d.querySelector('nav a[href="#contact"]');
if(nv){var a=d.createElement('a');a.href='#galeri';a.textContent='Galeri';nv.before(a)}
var lb=d.createElement('div');lb.id='lb';lb.innerHTML='<img alt=""><video playsinline controls></video>';d.body.appendChild(lb);
var big=lb.children[0],bv=lb.children[1];
function cl(){lb.classList.remove('on','v');bv.pause();bv.removeAttribute('src');bv.load()}
lb.onclick=function(e){if(e.target!==bv)cl()};
addEventListener('keydown',function(e){if(e.key==='Escape')cl()});
var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting)v.play().catch(function(){});else v.pause()})},{threshold:.5});
var g=d.getElementById('gal');
LIST.forEach(function(it){
var f=d.createElement('figure'),vid=/\.(mp4|webm)$/i.test(it[0]),m,u=encodeURI(it[0]);
if(vid){m=d.createElement('video');m.muted=true;m.setAttribute('muted','');m.loop=true;m.playsInline=true;m.preload='metadata';m.src=u;io.observe(m)}
else{m=new Image();m.loading='lazy';m.alt=it[1];m.src=u}
m.onerror=function(){f.remove()};
f.appendChild(m);var cp=d.createElement('figcaption');cp.textContent=(vid?'\u25B6 ':'')+it[1];f.appendChild(cp);
f.onclick=function(){if(vid){bv.src=u;bv.muted=false;bv.currentTime=0;bv.play().catch(function(){});lb.classList.add('on','v')}else{big.src=u;lb.classList.remove('v');lb.classList.add('on')}};
g.appendChild(f)});
setTimeout(function(){if(!g.children.length){var p=d.createElement('p');p.className='cols';p.textContent='Segera hadir. Gambarnya sedang dalam proses \u2728';g.after(p)}},2500);
})();
