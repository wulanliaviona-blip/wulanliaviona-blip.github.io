(function(){
var d=document,R=Math.random;
var st=d.createElement('style');
st.textContent='#gw{max-width:720px;border:1.5px solid #5d7292;background:#06102e;box-shadow:0 0 40px rgba(47,123,255,.3)}#gc{display:block;width:100%;height:auto;cursor:pointer;touch-action:manipulation;image-rendering:pixelated}';
d.head.appendChild(st);
var sec=d.createElement('section');sec.id='game';
sec.innerHTML='<h2>Mini Game</h2><p class="cols">Bantu Wulan lompati bug dan kumpulkan bintang. Tekan <b>Spasi</b> atau ketuk layar untuk lompat.</p><div id="gw"><canvas id="gc" width="640" height="220"></canvas></div>';
var ct=d.getElementById('contact');ct.before(sec);
var lk=d.querySelector('nav a[href="#contact"]');if(lk){var a=d.createElement('a');a.href='#game';a.textContent='Game';lk.before(a)}
var c=d.getElementById('gc'),x=c.getContext('2d'),G=180,H=34,best=0,started=false,vis=false,s;
try{best=+localStorage.getItem('wl_best')||0}catch(e){}
var bg=[];for(var i=0;i<32;i++)bg.push({x:R()*640,y:R()*150,r:R()*1.5+.5});
function reset(){s={y:G-H,vy:0,sp:5,ob:[],st:[],sc:0,f:0,dead:false,nx:200,ns:150}}
reset();
function jump(){if(!started){started=true;return}if(s.dead){reset();return}if(s.y>=G-H-.5)s.vy=-11.5}
function hit(a,b,w,h,p,q,pw,ph){return a<p+pw&&a+w>p&&b<q+ph&&b+h>q}
function upd(){
if(!started||s.dead)return;
s.f++;s.vy+=.65;s.y+=s.vy;if(s.y>G-H){s.y=G-H;s.vy=0}
s.sp=5+s.sc/160;s.sc+=.1;
s.nx-=s.sp;if(s.nx<=0){s.ob.push({x:640,w:16+R()*14,h:22+R()*28});s.nx=270+R()*250}
s.ns-=s.sp;if(s.ns<=0){s.st.push({x:640,y:G-70-R()*60});s.ns=190+R()*260}
s.ob.forEach(function(o){o.x-=s.sp});s.st.forEach(function(t){t.x-=s.sp});
s.ob=s.ob.filter(function(o){return o.x+o.w>0});s.st=s.st.filter(function(t){return t.x>-20});
s.ob.forEach(function(o){if(hit(64,s.y+4,16,H-6,o.x,G-o.h,o.w,o.h)){s.dead=true;var v=Math.floor(s.sc);if(v>best){best=v;try{localStorage.setItem('wl_best',best)}catch(e){}}}});
s.st=s.st.filter(function(t){if(Math.abs(t.x-72)<20&&Math.abs(t.y-(s.y+16))<24){s.sc+=5;return false}return true});
}
function girl(px,py,f,air){
function r(a,b,w,h,col){x.fillStyle=col;x.fillRect(px+a*2,py+b*2,w*2,h*2)}
r(2,0,8,3,'#1b2b6b');r(1,3,2,6,'#1b2b6b');r(9,3,2,6,'#1b2b6b');
r(3,3,6,5,'#ffe0cf');r(3,3,6,1,'#1b2b6b');r(4,5,1,1,'#0a1c4a');r(7,5,1,1,'#0a1c4a');
r(3,8,6,5,'#e4ecf7');r(3,13,6,2,'#2f7bff');
if(air){r(4,15,2,2,'#e4ecf7');r(6,15,2,2,'#e4ecf7')}
else if(f%20<10){r(3,15,2,2,'#e4ecf7');r(7,15,2,1,'#e4ecf7')}
else{r(7,15,2,2,'#e4ecf7');r(3,15,2,1,'#e4ecf7')}
}
function msg(t,y){x.fillStyle='#e4ecf7';x.textAlign='center';x.fillText(t,320,y)}
function draw(){
var g=x.createLinearGradient(0,0,0,220);g.addColorStop(0,'#0a1c4a');g.addColorStop(1,'#050d24');x.fillStyle=g;x.fillRect(0,0,640,220);
x.fillStyle='rgba(159,208,255,.7)';
bg.forEach(function(b){var bx=((b.x-s.f*.4*b.r)%640+640)%640;x.fillRect(bx,b.y,b.r,b.r)});
x.fillStyle='#8fa3bf';x.fillRect(0,G,640,2);
for(var i=0;i<18;i++)x.fillRect(((i*40-(s.f*s.sp)%40)+640)%640,G+10,14,2);
s.ob.forEach(function(o){x.fillStyle='#1b4fd1';x.fillRect(o.x,G-o.h,o.w,o.h);x.fillStyle='#9fd0ff';x.fillRect(o.x,G-o.h,o.w,3);x.fillRect(o.x+3,G-o.h+8,3,3);x.fillRect(o.x+o.w-6,G-o.h+8,3,3)});
x.font='20px sans-serif';x.textAlign='center';x.fillStyle='#e4ecf7';
s.st.forEach(function(t){x.fillText('\u2726',t.x,t.y+Math.sin((s.f+t.x)/12)*4)});
girl(60,s.y,s.f,s.y<G-H-.5);
x.font='600 14px "JetBrains Mono",monospace';x.textAlign='right';x.fillStyle='#9fd0ff';
x.fillText('SCORE '+Math.floor(s.sc)+'   BEST '+best,624,24);
x.textAlign='center';
if(!started)msg('TEKAN SPASI / KETUK UNTUK MULAI',110);
if(s.dead){msg('GAME OVER',100);msg('ketuk atau tekan spasi untuk main lagi',125)}
}
var last=performance.now(),acc=0;
(function loop(t){requestAnimationFrame(loop);var dt=t-last;last=t;if(!vis)return;acc+=Math.min(dt,100);while(acc>=16.67){upd();acc-=16.67}draw()})(last);
c.addEventListener('pointerdown',function(e){e.preventDefault();jump()});
addEventListener('keydown',function(e){if((e.code==='Space'||e.code==='ArrowUp')&&vis){e.preventDefault();jump()}});
new IntersectionObserver(function(es){vis=es[0].intersectionRatio>=.6},{threshold:[0,.6,1]}).observe(c);
})();
