(function(){
var C={hair:'#1b2b6b',skin:'#ffe0cf',top:'#e4ecf7',skirt:'#2f7bff'};
var LV=['Semester 1','Praktikum','Skripsi','Revisi','Sidang','Wisuda'];
var BG=['#0a1c4a','#0b2a63','#13317a','#1b2b6b','#26246e','#3a2a7a'];
var d=document,R=Math.random;
var st=d.createElement('style');
st.textContent='#gw{max-width:720px;border:1.5px solid #5d7292;background:#06102e;box-shadow:0 0 40px rgba(47,123,255,.3)}#gc{display:block;width:100%;height:auto;cursor:pointer;touch-action:manipulation;image-rendering:pixelated}';
d.head.appendChild(st);
var sec=d.createElement('section');sec.id='game';
sec.innerHTML='<h2>Mini Game</h2><p class="cols">Bantu Wulan lulus dari Semester 1 sampai Wisuda. Lompati bug, kumpulkan bintang, ambil perisai. <b>Spasi</b> atau ketuk layar untuk lompat, dan bisa lompat dua kali!</p><div id="gw"><canvas id="gc" width="640" height="220"></canvas></div>';
d.getElementById('contact').before(sec);
var lk=d.querySelector('nav a[href="#contact"]');if(lk){var a=d.createElement('a');a.href='#game';a.textContent='Game';lk.before(a)}
var c=d.getElementById('gc'),x=c.getContext('2d'),G=180,H=34,best=0,started=false,vis=false,s;
try{best=+localStorage.getItem('wl_best')||0}catch(e){}
var bg=[];for(var i=0;i<32;i++)bg.push({x:R()*640,y:R()*150,r:R()*1.5+.5});
function reset(){s={y:G-H,vy:0,sp:5,ob:[],it:[],sc:0,f:0,dead:false,nx:200,ns:150,np:700,j2:true,sh:0,lv:0,ban:0}}
reset();
function jump(){if(!started){started=true;return}if(s.dead){reset();return}
if(s.y>=G-H-.5){s.vy=-11.5;s.j2=true}else if(s.j2){s.vy=-10;s.j2=false}}
function hit(a,b,w,h,p,q,pw,ph){return a<p+pw&&a+w>p&&b<q+ph&&b+h>q}
function upd(){
if(!started||s.dead)return;
s.f++;s.vy+=.65;s.y+=s.vy;if(s.y>=G-H){s.y=G-H;s.vy=0}
var lv=Math.min(LV.length-1,Math.floor(s.sc/100));if(lv!==s.lv){s.lv=lv;s.ban=130}if(s.ban>0)s.ban--;
s.sp=5+s.sc/200;s.sc+=.1;
s.nx-=s.sp;if(s.nx<=0){if(s.lv>0&&R()<.35)s.ob.push({x:640,w:30,h:14,y:G-62,t:1});else s.ob.push({x:640,w:16+R()*14,h:22+R()*28,y:0,t:0});s.nx=280+R()*250}
s.ns-=s.sp;if(s.ns<=0){s.it.push({x:640,y:G-70-R()*60,k:0});s.ns=190+R()*260}
s.np-=s.sp;if(s.np<=0){s.it.push({x:640,y:G-55,k:1});s.np=900+R()*700}
s.ob.forEach(function(o){o.x-=s.sp});s.it.forEach(function(t){t.x-=s.sp});
s.ob=s.ob.filter(function(o){return o.x+o.w>0});s.it=s.it.filter(function(t){return t.x>-20});
s.ob=s.ob.filter(function(o){var oy=o.t?o.y:G-o.h;if(hit(64,s.y+4,16,H-6,o.x,oy,o.w,o.h)){if(s.sh>0){s.sh=0;return false}s.dead=true;var v=Math.floor(s.sc);if(v>best){best=v;try{localStorage.setItem('wl_best',best)}catch(e){}}}return true});
s.it=s.it.filter(function(t){if(Math.abs(t.x-72)<20&&Math.abs(t.y-(s.y+16))<26){if(t.k)s.sh=1;else s.sc+=5;return false}return true});
}
function girl(px,py,f,air){
function r(a,b,w,h,col){x.fillStyle=col;x.fillRect(px+a*2,py+b*2,w*2,h*2)}
r(2,0,8,3,C.hair);r(1,3,2,6,C.hair);r(9,3,2,6,C.hair);
r(3,3,6,5,C.skin);r(3,3,6,1,C.hair);r(4,5,1,1,'#0a1c4a');r(7,5,1,1,'#0a1c4a');
r(3,8,6,5,C.top);r(3,13,6,2,C.skirt);
if(air){r(4,15,2,2,C.top);r(6,15,2,2,C.top)}
else if(f%20<10){r(3,15,2,2,C.top);r(7,15,2,1,C.top)}
else{r(7,15,2,2,C.top);r(3,15,2,1,C.top)}
}
function msg(t,y){x.fillStyle='#e4ecf7';x.textAlign='center';x.fillText(t,320,y)}
function draw(){
var g=x.createLinearGradient(0,0,0,220);g.addColorStop(0,BG[s.lv]);g.addColorStop(1,'#050d24');x.fillStyle=g;x.fillRect(0,0,640,220);
x.fillStyle='rgba(159,208,255,.7)';
bg.forEach(function(b){var bx=((b.x-s.f*.4*b.r)%640+640)%640;x.fillRect(bx,b.y,b.r,b.r)});
x.fillStyle='#8fa3bf';x.fillRect(0,G,640,2);
for(var i=0;i<18;i++)x.fillRect(((i*40-(s.f*s.sp)%40)+640)%640,G+10,14,2);
s.ob.forEach(function(o){
if(o.t){x.fillStyle='#e4ecf7';x.fillRect(o.x,o.y,o.w,o.h);x.fillStyle='#2f7bff';x.fillRect(o.x+4,o.y+4,6,6);x.fillStyle='#9fd0ff';var w=s.f%6<3?o.w+8:o.w;x.fillRect(o.x+(o.w-w)/2,o.y-3,w,2)}
else{x.fillStyle='#1b4fd1';x.fillRect(o.x,G-o.h,o.w,o.h);x.fillStyle='#9fd0ff';x.fillRect(o.x,G-o.h,o.w,3);x.fillRect(o.x+3,G-o.h+8,3,3);x.fillRect(o.x+o.w-6,G-o.h+8,3,3)}});
x.font='20px sans-serif';x.textAlign='center';
s.it.forEach(function(t){var by=t.y+Math.sin((s.f+t.x)/12)*4;
if(t.k){x.strokeStyle='#9fd0ff';x.lineWidth=3;x.beginPath();x.arc(t.x,by,11,0,6.28);x.stroke();x.fillStyle='#2f7bff';x.fillRect(t.x-3,by-3,6,6)}
else{x.fillStyle='#e4ecf7';x.fillText('\u2726',t.x,by)}});
girl(60,s.y,s.f,s.y<G-H-.5);
if(s.sh>0){x.strokeStyle='rgba(159,208,255,.9)';x.lineWidth=3;x.beginPath();x.arc(72,s.y+17,26,0,6.28);x.stroke()}
x.font='600 13px "JetBrains Mono",monospace';x.textAlign='right';x.fillStyle='#9fd0ff';
x.fillText('LV'+(s.lv+1)+' '+LV[s.lv].toUpperCase()+'  SCORE '+Math.floor(s.sc)+'  BEST '+best,626,22);
x.textAlign='center';x.font='600 16px "JetBrains Mono",monospace';
if(s.ban>0){x.globalAlpha=Math.min(1,s.ban/40);msg('LEVEL '+(s.lv+1)+': '+LV[s.lv].toUpperCase(),70);x.globalAlpha=1}
if(!started)msg('TEKAN SPASI / KETUK UNTUK MULAI',110);
if(s.dead){msg('GAME OVER',100);msg('ketuk atau tekan spasi untuk main lagi',125)}
}
var last=performance.now(),acc=0;
(function loop(t){requestAnimationFrame(loop);var dt=t-last;last=t;if(!vis)return;acc+=Math.min(dt,100);while(acc>=16.67){upd();acc-=16.67}draw()})(last);
c.addEventListener('pointerdown',function(e){e.preventDefault();jump()});
addEventListener('keydown',function(e){if((e.code==='Space'||e.code==='ArrowUp')&&vis){e.preventDefault();jump()}});
new IntersectionObserver(function(es){vis=es[0].intersectionRatio>=.6},{threshold:[0,.6,1]}).observe(c);
})();
