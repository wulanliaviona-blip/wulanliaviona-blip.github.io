(function(){
var d=document;
var P='pp%20github.1.jpeg',im=new Image();
im.onload=function(){var p=d.getElementById('photo');if(p){p.style.backgroundImage='url('+P+')';p.innerHTML=''}};im.src=P;
var st=d.createElement('style');
st.textContent='#boot{position:fixed;inset:0;z-index:99;background:#050d24;display:grid;place-items:center;transition:opacity .6s}#boot pre{font:600 15px/1.8 "JetBrains Mono",monospace;color:#9fd0ff;margin:0;padding:0 24px;white-space:pre-wrap}#boot.off{opacity:0;pointer-events:none}'+
'#bgc{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}'+
'#glow{position:fixed;left:0;top:0;width:360px;height:360px;margin:-180px;border-radius:50%;background:radial-gradient(circle,rgba(47,123,255,.22),transparent 65%);pointer-events:none;z-index:8}'+
'#bar{position:fixed;top:0;left:0;height:3px;width:0;z-index:20;background:linear-gradient(90deg,#2f7bff,#e4ecf7)}'+
'.rv{opacity:0;translate:0 34px;transition:opacity .7s,translate .7s,transform .25s}.rv.in{opacity:1;translate:0 0}'+
'.tick{overflow:hidden;white-space:nowrap;border-block:1px solid var(--line);background:rgba(47,123,255,.08);padding:14px 0}.tick div{display:inline-block;font:600 18px "JetBrains Mono",monospace;color:#9fd0ff;animation:mq 22s linear infinite}@keyframes mq{to{transform:translateX(-50%)}}';
d.head.appendChild(st);
var b=d.createElement('div');b.id='boot';b.innerHTML='<pre id="bt"></pre>';d.body.appendChild(b);
var L='> booting wulanliaviona.dev ...\n> loading components ........ [ok]\n> mounting id card .......... [ok]\n> welcome!',n=0,bt=d.getElementById('bt');
function hide(){b.classList.add('off');setTimeout(function(){b.remove()},700)}
(function t(){bt.textContent=L.slice(0,++n)+'_';if(n<L.length)setTimeout(t,22);else setTimeout(hide,500)})();
setTimeout(hide,4000);
var br=d.createElement('div');br.id='bar';d.body.appendChild(br);
addEventListener('scroll',function(){var h=d.documentElement;br.style.width=(h.scrollTop/((h.scrollHeight-h.clientHeight)||1)*100)+'%'},{passive:true});
var c=d.createElement('canvas');c.id='bgc';d.body.prepend(c);
var x=c.getContext('2d'),W,H,ps=[];
function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
for(var k=0;k<55;k++)ps.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35});
(function f(){x.clearRect(0,0,W,H);for(var a=0;a<ps.length;a++){var p=ps[a];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;x.fillStyle='rgba(159,208,255,.7)';x.fillRect(p.x,p.y,2,2);for(var q=a+1;q<ps.length;q++){var o=ps[q],dx=p.x-o.x,dy=p.y-o.y,ds=dx*dx+dy*dy;if(ds<14000){x.strokeStyle='rgba(47,123,255,'+(.25*(1-ds/14000))+')';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(o.x,o.y);x.stroke()}}}requestAnimationFrame(f)})();
if(matchMedia('(pointer:fine)').matches){var g=d.createElement('div');g.id='glow';d.body.appendChild(g);var gx=0,gy=0,tx=0,ty=0;addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY});(function m(){gx+=(tx-gx)*.12;gy+=(ty-gy)*.12;g.style.transform='translate('+gx+'px,'+gy+'px)';requestAnimationFrame(m)})()}
var hero=d.getElementById('home'),tk=d.createElement('div'),w='REACT \u2726 JAVASCRIPT \u2726 NODE.JS \u2726 TAILWIND \u2726 UI \u2726 WEB \u2726 ';
tk.className='tick';tk.innerHTML='<div>'+w.repeat(6)+'</div>';hero.after(tk);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;el.classList.add('in');io.unobserve(el);setTimeout(function(){el.style.transitionDelay='0ms'},1300)}})},{threshold:.15});
d.querySelectorAll('#about>*,#project>h2,#project .pc,#contact>*,footer').forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
d.querySelectorAll('.pc').forEach(function(el){
el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform='perspective(700px) rotateX('+(-py*12)+'deg) rotateY('+(px*14)+'deg) translateY(-6px)'});
el.addEventListener('pointerleave',function(){el.style.transform=''})});
})();
