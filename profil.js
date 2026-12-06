(function(){
var d=document,$=function(s){return d.querySelector(s)};
var nm=$('.name');if(nm)nm.textContent='WULANLIAVIONA';
var sb=$('.sub');if(sb)sb.textContent='WORK IN PROGRESS';
var ch=$('.chips');if(ch)ch.innerHTML='<b>Sistem Informasi</b><b>Anime Art</b><b>Olahraga</b><b>Selalu Belajar</b>';
var tkd=$('.tick div');if(tkd)tkd.textContent='SISTEM INFORMASI \u2726 ANIME ART \u2726 OLAHRAGA \u2726 SELALU BELAJAR \u2726 WORK IN PROGRESS \u2726 '.repeat(6);
var r=$('#role'),r2=r.cloneNode(false);r.replaceWith(r2);
var W=['Work in Progress','Mahasiswa Sistem Informasi','Anime Sketcher','Eternal Learner'],wi=0,ci=0,dl=false;
(function tk(){var w=W[wi];ci+=dl?-1:1;r2.textContent=w.slice(0,ci);if(!dl&&ci===w.length){dl=true;return setTimeout(tk,1400)}if(dl&&ci===0){dl=false;wi=(wi+1)%W.length}setTimeout(tk,dl?40:90)})();
var co=$('#code'),c2=co.cloneNode(false);c2.style.minHeight='350px';co.replaceWith(c2);
var S='const wulan = {\n  kampus: "UM Bengkulu",\n  prodi: "Sistem Informasi",\n  hobi: [\n    "ngetreal", "olahraga",\n    "gambar anime", "baca komik",\n    "liat cowok sixpack"\n  ],\n  fakta: "hidupnya terlalu sekedar",\n  belajar: true\n};\n\nwulan.keepGoing(); // selalu belajar',n=0;
function hl(s){return s.replace(/("[^"]*"?)|(\/\/.*)|\b(const|true)\b|(\w+)(?=:)/g,function(m,a,b,c,e){return a?'<span class="s">'+a+'</span>':b?'<span class="c">'+b+'</span>':c?'<span class="k">'+c+'</span>':'<span class="p">'+e+'</span>'})}
(function ty(){n++;c2.innerHTML=hl(S.slice(0,n));if(n<S.length)setTimeout(ty,S[n-1]==='\n'?260:35+Math.random()*50);else setTimeout(function(){n=0;ty()},4000)})();
var ab=$('#about .cols');
if(ab){ab.textContent='Halo, aku Wulan, mahasiswa Sistem Informasi (Teknik) di Universitas Muhammadiyah Bengkulu. Aku suka menggambar anime, berolahraga, baca komik, dan liat cowok sixpack (kebutuhan \u{1F604}). Aku juga masih terus belajar membangun hal-hal keren di dunia web.';
var q=d.createElement('div');q.className='cols';q.style.cssText='margin-top:18px;padding:14px 18px;border-left:3px solid #2f7bff;background:rgba(47,123,255,.1)';
q.innerHTML='<b>Work in Progress</b> artinya aku belum selesai. Seperti gambar anime-ku yang selalu setengah jadi, aku terus belajar dan berkembang sedikit demi sedikit. Yang penting bukan selesainya, tapi <i>berkembangnya</i>.';
ab.after(q)}
var U='https://github.com/wulanliaviona-blip/';
var cards=[['Portofolio Pribadi','Website yang sedang kamu lihat: kartu ID interaktif, kode yang diketik, dan efek partikel.',U+'wulanliaviona-blip.github.io'],['Riwayat Hidup','Repo berisi deskripsi kehidupan dan riwayat hidupku, project pertamaku di GitHub.',U+'wulanliaviona'],['Catatan','Tempatku mencatat dan bereksperimen sambil belajar.',U+'wulanliaviona1']];
d.querySelectorAll('#project .pc').forEach(function(el,i){var c=cards[i];if(!c)return;el.innerHTML='<h3>'+c[0]+'</h3><p>'+c[1]+'</p><p style="margin-top:10px;color:#9fd0ff">Lihat di GitHub \u2192</p>';el.style.cursor='pointer';el.onclick=function(){window.open(c[2],'_blank')}});
var TT='https://www.tiktok.com/@cucu_warrenbuffett';
var so=$('.soc');if(so){var tt=d.createElement('a');tt.href=TT;tt.target='_blank';tt.setAttribute('aria-label','TikTok');tt.innerHTML='<svg viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>';so.appendChild(tt)}
var cb=$('#contact .btn');if(cb){var b2=d.createElement('a');b2.className='btn';b2.href=TT;b2.target='_blank';b2.textContent='Lihat TikTok';b2.style.marginLeft='10px';cb.after(b2)}
var cc=$('#contact .cols');if(cc)cc.textContent='Mau kerja bareng atau sekadar ngobrol? Kirim pesan lewat Instagram, TikTok, atau GitHub.';
})();
