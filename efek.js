(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var d=document,R=Math.random;
var st=d.createElement('style');
st.textContent=
'@keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}'+
'.chips b{animation:fl 3s ease-in-out infinite}.chips b:nth-child(2){animation-delay:.4s}.chips b:nth-child(3){animation-delay:.8s}.chips b:nth-child(4){animation-delay:1.2s}'+
'@keyframes gl{0%,90%,100%{filter:none;transform:none}92%{filter:drop-shadow(-4px 0 #2f7bff) drop-shadow(4px 0 #e4ecf7);transform:translateX(-3px) skewX(-4deg)}94%{filter:drop-shadow(4px 0 #2f7bff) drop-shadow(-4px 0 #e4ecf7);transform:translateX(3px) skewX(4deg)}96%{filter:none;transform:none}}'+
'#title{animation:gl 6s infinite}'+
'.au{position:fixed;width:520px;height:520px;border-radius:50%;filter:blur(90px);opacity:.28;z-index:-1;pointer-events:none;animation:au 18s ease-in-out infinite alternate}.au.a{background:#2f7bff;left:-120px;top:10%}.au.b{background:#9fd0ff;right:-140px;bottom:0;animation-delay:-9s}@keyframes au{to{transform:translate(120px,-80px) scale(1.2)}}'+
'nav a:not(.logo){position:relative}nav a:not(.logo)::after{content:"";position:absolute;left:0;bottom:-4px;height:2px;width:0;background:linear-gradient(90deg,#2f7bff,#e4ecf7);transition:width .3s}nav a:not(.logo):hover::after{width:100%}'+
'.badge{animation:pu 2.4s ease-in-out infinite}@keyframes pu{50%{background:rgba(47,123,255,.55)}}'+
'.ss{position:fixed;width:150px;height:2px;background:linear-gradient(90deg,#fff,transparent);opacity:0;z-index:-1;pointer-events:none}'+
'.kj{position:fixed;z-index:-1;pointer-events:none;font:700 150px/1 "Noto Sans JP","Yu Gothic","Microsoft YaHei",sans-serif;color:rgba(159,208,255,.06);animation:kj 25s ease-in-out infinite alternate}@keyframes kj{to{transform:translate(60px,-70px) rotate(8deg)}}'+
'#pet{position:fixed;inset:0;width:100%;height:100%;z-index:6;pointer-events:none}'+
'.sp{position:fixed;left:0;top:0;z-index:30;pointer-events:none;color:#9fd0ff;font-size:14px;line-height:1}';
d.head.appendChild(st);
function add(c,t,css){var e=d.createElement('div');e.className=c;if(t)e.textContent=t;if(css)e.style.cssText=css;d.body.appendChild(e);return e}
add('au a');add('au b');
add('kj','\u52AA\u529B','top:16%;right:5%');add('kj','\u6210\u9577','bottom:6%;left:3%;animation-delay:-12s');
var ss=add('ss');
(function shoot(){var x=R()*innerWidth*.6,y=R()*innerHeight*.4;ss.style.left=x+'px';ss.style.top=y+'px';
ss.animate([{opacity:0,transform:'translate(0,0) rotate(35deg)'},{opacity:1,offset:.15},{opacity:0,transform:'translate(480px,340px) rotate(35deg)'}],{duration:1100,easing:'ease-out'});
setTimeout(shoot,3000+R()*4000)})();
var c=d.createElement('canvas');c.id='pet';d.body.appendChild(c);
var x=c.getContext('2d'),W,H,P=[];
function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
for(var i=0;i<26;i++)P.push({x:R()*W,y:R()*H,s:3+R()*5,v:.4+R()*.9,a:R()*6.28,r:R()*.04,w:R()*6.28,t:R()<.5});
(function f(){x.clearRect(0,0,W,H);P.forEach(function(p){p.y+=p.v;p.w+=.015;p.x+=Math.sin(p.w)*.7;p.a+=p.r;if(p.y>H+10){p.y=-10;p.x=R()*W}
x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.t?'rgba(159,208,255,.55)':'rgba(228,236,247,.5)';x.beginPath();x.ellipse(0,0,p.s,p.s*.55,0,0,6.28);x.fill();x.restore()});requestAnimationFrame(f)})();
function burst(px,py,n,far){for(var i=0;i<n;i++){var e=add('sp','\u2726'),a=R()*6.28,k=far*(.5+R()*.8);e.style.fontSize=(8+R()*10)+'px';e.style.color=R()<.5?'#9fd0ff':'#e4ecf7';
var an=e.animate([{transform:'translate('+px+'px,'+py+'px) scale(1)',opacity:1},{transform:'translate('+(px+Math.cos(a)*k)+'px,'+(py+Math.sin(a)*k)+'px) scale(.2) rotate(180deg)',opacity:0}],{duration:600+R()*400,easing:'ease-out'});an.onfinish=function(){this.effect.target.remove()}}}
addEventListener('pointerdown',function(e){burst(e.clientX,e.clientY,12,70)});
if(matchMedia('(pointer:fine)').matches){var lt=0;addEventListener('pointermove',function(e){var n=Date.now();if(n-lt<50)return;lt=n;burst(e.clientX,e.clientY,1,18)})}
function scr(el){var t=el.dataset.t||(el.dataset.t=el.textContent),i=0,ch='<>/{}[]#$%&*+=_ABCDEFGHJKLMNPQRSTUVWXYZ';
var iv=setInterval(function(){el.textContent=t.split('').map(function(c,k){return k<i||c===' '?c:ch[R()*ch.length|0]}).join('');i+=.6;if(i>=t.length){el.textContent=t;clearInterval(iv)}},35)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){scr(e.target);io.unobserve(e.target)}})},{threshold:.6});
d.querySelectorAll('h2').forEach(function(h){io.observe(h)});
})();
