(function(){
var d=document,$=function(s){return d.querySelector(s)};
var nm=$('.name');if(nm)nm.textContent='WULANLIAVIONA';
var sb=$('.sub');if(sb)sb.textContent='WORK IN PROGRESS';
var ch=$('.chips');if(ch)ch.innerHTML='<b>Sistem Informasi</b><b>Anime Art</b><b>Olahraga</b><b>Selalu Belajar</b>';
var tkd=$('.tick div');if(tkd)tkd.textContent='SISTEM INFORMASI \u2726 ANIME ART \u2726 OLAHRAGA \u2726 SELALU BELAJAR \u2726 WORK IN PROGRESS \u2726 '.repeat(6);
var r=$('#role'),r2=r.cloneNode(false);r.replaceWith(r2);
var W=['Work in Progress','Mahasiswa Sistem Informasi','Anime Sketcher','Eternal Learner'],wi=0,ci=0,dl=false;
(function tk(){var w=W[wi];ci+=dl?-1:1;r2.textContent=w.slice(0,ci);if(!dl&&ci===w.length){dl=true;return setTimeout(tk,1400)}if(dl&&ci===0){dl=false;wi=(wi+1)%W.length}setTimeout(tk,dl?40:90)})();
var co=$('#code'),c2=co.cloneNode(false);c2.style.minHeight='285px';co.replaceWith(c2);
var S='const wulan = {\n  kampus: "UM Bengkulu",\n  prodi: "Sistem Informasi",\n  status: "work in progress",\n  hobi: ["gambar anime", "olahraga"],\n  kebutuhan: "liat cowok sixpack",\n  fakta: "gambar banyak, selesainya nanti",\n  belajar: true\n};\n\nwulan.keepGoing(); // selalu belajar',n=0;
function hl(s){return s.replace(/("[^"]*"?)|(\/\/.*)|\b(const|true)\b|(\w+)(?=:)/g,function(m,a,b,c,e){return a?'<span class="s">'+a+'</span>':b?'<span class="c">'+b+'</span>':c?'<span class="k">'+c+'</span>':'<span class="p">'+e+'</span>'})}
(function ty(){n++;c2.innerHTML=hl(S.slice(0,n));if(n<S.length)setTimeout(ty,S[n-1]==='\n'?260:35+Math.random()*50);else setTimeout(function(){n=0;ty()},4000)})();
var ab=$('#about .cols');
if(ab){ab.textContent='Halo, aku Wulan, mahasiswa Sistem Informasi (Teknik) di Universitas Muhammadiyah Bengkulu. Aku suka menggambar anime, berolahraga, dan liat cowok sixpack (kebutuhan \u{1F604}). Aku juga masih terus belajar membangun hal-hal keren di dunia web.';
var q=d.createElement('div');q.className='cols';q.style.cssText='margin-top:18px;padding:14px 18px;border-left:3px solid #2f7bff;background:rgba(47,123,255,.1)';
q.innerHTML='<b>Work in Progress</b> artinya aku belum selesai. Seperti gambar anime-ku yang selalu setengah jadi, aku terus belajar dan berkembang sedikit demi sedikit. Yang penting bukan selesainya, tapi <i>berkembangnya</i>.';
ab.after(q)}
var U='https://github.com/wulanliaviona-blip/';
var cards=[['Portofolio Pribadi','Website yang sedang kamu lihat: kartu ID interaktif, kode yang diketik, dan efek partikel.',U+'wulanliaviona-blip.github.io'],['Riwayat Hidup','Repo berisi deskripsi kehidupan dan riwayat hidupku, project pertamaku di GitHub.',U+'wulanliaviona'],['Catatan','Tempatku mencatat dan bereksperimen sambil belajar.',U+'wulanliaviona1']];
d.querySelectorAll('#project .pc').forEach(function(el,i){var c=cards[i];if(!c)return;el.innerHTML='<h3>'+c[0]+'</h3><p>'+c[1]+'</p><p style="margin-top:10px;color:#9fd0ff">Lihat di GitHub \u2192</p>';el.style.cursor='pointer';el.onclick=function(){window.open(c[2],'_blank')}});
})();
