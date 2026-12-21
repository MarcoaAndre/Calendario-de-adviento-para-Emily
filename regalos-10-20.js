/* Regalos 10 al 20 */
(function(){
const st=document.createElement("style");
st.textContent=`
.rg{position:relative;width:100%;height:min(62vh,460px);overflow:hidden;border-radius:10px;background:linear-gradient(#141a45,#3a1b4d);user-select:none;touch-action:manipulation}
.rg button,.bt{font:700 1rem Georgia,serif;cursor:pointer}
.bt{display:block;margin:10px auto;padding:10px 22px;border:0;border-radius:22px;background:#d62128;color:#fff}
.bt:disabled{opacity:.4}
.ab{position:absolute;border:0;background:none;padding:0;transform:translate(-50%,-50%);color:#fff;line-height:1}
.carta{background:#fff8e7;color:#3a2a22;border-radius:8px;padding:22px 18px;font:700 1.3rem/1.5 Caveat,cursive;text-align:left;animation:sube .9s}
@keyframes sube{from{opacity:0;transform:translateY(30px) rotateX(60deg)}}
@keyframes abre{0%{transform:translate(-50%,-50%) scale(1)}60%{transform:translate(-50%,-50%) scale(1.8) rotate(200deg)}100%{transform:translate(-50%,-50%) scale(1.35) rotate(360deg)}}
@keyframes late{30%{scale:1.2}60%{scale:.95}}
.sobre{font-size:6rem;display:block;margin:30px auto;background:none;border:0;animation:late 1.4s infinite}`;
document.head.append(st);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const put=(p,e,x,y,s)=>{e.style.left=x+"%";e.style.top=y+"%";if(s)e.style.fontSize=s;p.append(e);return e};
const img=(src,w)=>{const i=el("img");i.src=src;i.alt="";i.style.cssText=`width:${w};display:block;margin:0 auto;padding:0;background:none;border:0;box-shadow:none;transform:none`;return i};
const none=()=>{};
const stage=b=>{const s=el("div","rg");b.append(s);return s};
function carta(box,titulo,texto){
  const s=el("button","sobre","💌");s.setAttribute("aria-label","Abrir carta");
  const hint=el("p","hint","Toca el sobre para abrirlo");box.append(el("p","xt big",titulo),s,hint);
  s.onclick=()=>{s.remove();hint.remove();const c=el("div","carta");texto.forEach(t=>c.append(el("p","",t)));box.append(c)};
  return none;
}

const petalos=(n,rx,ry,d,col)=>Array.from({length:n},(_,i)=>`<ellipse cx="0" cy="${-d}" rx="${rx}" ry="${ry}" fill="${col}" stroke="#4a1525" stroke-width="1.5" transform="rotate(${i*360/n})"/>`).join("");
const centro=(r,col)=>`<circle r="${r}" fill="${col}" stroke="#4a1525" stroke-width="1.5"/>`;
st.textContent+=`
.fd{width:96px;height:96px;cursor:pointer}
.fd svg{display:block;width:100%;height:100%;overflow:visible;animation:mece 3.2s ease-in-out infinite alternate}
.fd .p{transform:rotate(calc(var(--a)*.12)) scale(.34,.62);transition:transform .9s cubic-bezier(.3,1.5,.5,1) var(--r)}
.fd.on .p{transform:rotate(var(--a)) scale(1)}
.fd .c{transform:scale(0);transition:transform .5s cubic-bezier(.3,1.8,.5,1) .7s}
.fd.on .c{transform:scale(1)}
@keyframes mece{from{rotate:-5deg}to{rotate:5deg}}
@media(prefers-reduced-motion:reduce){.fd svg{animation:none}.fd .p,.fd .c{transition:none}}`;
/* capa: [cantidad o ángulos, largo, ancho, color] */
const FLORES=[
  {capas:[[8,32,18,"#b81236"],[7,23,14,"#dc2449"],[5,15,10,"#f4536c"]],c:["#ff8095",4]},
  {capas:[[[-44,44],34,15,"#e8447f"],[[-22,22],37,15,"#ff6fa5"],[[0],39,15,"#ff9cc0"]],c:["#ffd45c",0]},
  {capas:[[14,35,8,"#f5a80c"],[14,30,7,"#ffd12e"]],c:["#6b3a1c",13]},
  {capas:[[5,33,21,"#ffb8d6"],[5,20,11,"#ffe0ee"]],c:["#ffd24a",7]},
  {capas:[[12,34,9,"#e8552f"],[10,25,8,"#ff7a45"],[8,16,6,"#ffab55"]],c:["#ffe27a",6]}];
const flor=f=>`<svg viewBox="-42 -42 84 84" aria-hidden="true"><path d="M0 8Q-24 36-36 18Q-18 4 0 8Q24 36 36 18Q18 4 0 8" fill="#3f9b55"/>${f.capas.map(([n,l,w,col],k)=>{
  const angs=Array.isArray(n)?n:Array.from({length:n},(_,i)=>((i*360/n+k*23+180)%360)-180);
  return angs.map((g,i)=>`<path class="p" style="--a:${g}deg;--r:${(k*.18+i*.025).toFixed(2)}s" d="M0 0C${-w} ${-l*.25} ${-w} ${-l} 0 ${-l}C${w} ${-l} ${w} ${-l*.25} 0 0Z" fill="${col}" stroke="#5a1230" stroke-width="1"/>`).join("")}).join("")}<circle class="c" r="${f.c[1]}" fill="${f.c[0]}" stroke="#5a1230"/></svg>`;
EXTRAS[10]=box=>{
  const m=el("p","xt big","Toca cada flor"),s=stage(box);box.append(m);
  s.style.background="linear-gradient(#111a44,#4a2457 65%,#8a3f62)";
  const r=el("div");r.style.cssText="position:absolute;inset:0";
  r.innerHTML=`<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="#4fae6a" stroke-width="1.3" stroke-linecap="round"><path d="M50 82Q30 62 20 30M50 82Q70 62 80 30M50 82V17M50 82Q36 66 28 54M50 82Q64 66 72 54"/><path d="M34 80h32l-7 19h-18z" fill="#c8643f" stroke="none"/><path d="M32 78h36v5H32z" fill="#e07c50" stroke="none"/></svg>`;s.append(r);
  for(let i=0;i<24;i++)put(s,el("div","ab","✦"),(i*37)%97+2,(i*23)%68+2,(.35+i%3*.18)+"rem").animate([{opacity:.15},{opacity:.9}],{duration:900+i*90,iterations:Infinity,direction:"alternate"});
  const vistas=new Set();
  [[20,30,"Eres lo más especial para mí"],[80,30,"Me encanta la forma en que me ves"],[50,17,"Adoro cada vez que te veo reír"],[28,54,"Eres lo mejor que me ha pasado"],[72,54,"Te amodoro 67 millones"]].forEach(([x,y,t],i)=>{
    const b=put(s,el("button","ab fd"),x,y);b.innerHTML=flor(FLORES[i]);b.setAttribute("aria-label","Abrir flor");
    b.firstChild.style.animationDelay=-i*.7+"s";
    b.onclick=()=>{b.classList.add("on");m.textContent=t;vistas.add(i);
      for(let k=0;k<8;k++){const h=put(s,el("div","ab",k%2?"💗":"✨"),x,y,"1rem"),g=k*Math.PI/4;h.style.pointerEvents="none";
        h.animate([{opacity:1,translate:"-50% -50%"},{opacity:0,translate:`${Math.cos(g)*62}px ${Math.sin(g)*62}px`}],{duration:900,easing:"ease-out",fill:"forwards"}).onfinish=()=>h.remove()}
      if(vistas.size==5)r.animate([{filter:"brightness(1)"},{filter:"brightness(1.7)"},{filter:"brightness(1)"}],1200)};
  });
  return none;
};

EXTRAS[11]=box=>{
  const W=600,cv=el("canvas","fx");cv.width=cv.height=W;cv.style.aspectRatio="1";cv.style.touchAction="none";
  box.append(cv,el("p","hint","Desliza para girar el corazón"));
  const c=cv.getContext("2d"),w=["Te amo","I love you","Je t’aime","Ti amo","Eu te amo","Ich liebe dich","愛してる","사랑해","我爱你","Я тебя люблю","أحبك","Σ’ αγαπώ","Seni seviyorum","Ik hou van jou","Kocham cię","Aloha wau iā ʻoe"],pts=[];
  for(let j=-4;j<=4;j++){const k=Math.cos(j/4*1.25),n=Math.max(6,Math.round(22*k));
    for(let i=0;i<n;i++){const a=i/n*6.283+j*.2;pts.push([16*Math.sin(a)**3*k*15,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*k*15,j*24,w[pts.length%w.length]])}}
  let ry=0,rx=0,drag=null,raf,vel=0,antes=performance.now();
  const quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* cada palabra se dibuja una sola vez en 4 tonos y luego solo se copia */
  const sprites=w.map(t=>[0,1,2,3].map(n=>{const o=el("canvas"),q=o.getContext("2d"),f="700 40px Georgia";q.font=f;o.width=Math.ceil(q.measureText(t).width)+12;o.height=60;q.font=f;q.textAlign="center";q.textBaseline="middle";q.fillStyle=`hsl(345,95%,${56+n*8}%)`;q.fillText(t,o.width/2,30);return o}));
  const orden=pts.map(([x,y,z],i)=>({x,y,z,s:sprites[i%w.length],X:0,Y:0,Z:0}));
  cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];vel=0;cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!drag)return;vel=(e.clientX-drag[0])*.012;ry+=vel;rx=Math.max(-1,Math.min(1,rx+(e.clientY-drag[1])*.008));drag=[e.clientX,e.clientY]};
  cv.onpointerup=cv.onpointercancel=()=>drag=null;
  (function f(now){
    const k=Math.min(3,(now-antes)/16.7);antes=now;
    if(!drag){ry+=(vel+(quieto?0:.008))*k;vel*=Math.pow(.94,k);rx*=Math.pow(.985,k)}
    const cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx),fase=(now/1000)%1.3,late=quieto?1:1+.06*Math.exp(-((fase-.15)**2)*90)+.04*Math.exp(-((fase-.4)**2)*90);
    for(const p of orden){const Z=p.z*cy-p.x*sy;p.X=p.x*cy+p.z*sy;p.Y=p.y*cx-Z*sx;p.Z=Z*cx+p.y*sx}
    orden.sort((a,b)=>a.Z-b.Z);c.clearRect(0,0,W,W);
    for(const p of orden){const d=Math.max(0,Math.min(1,(p.Z+240)/480)),img=p.s[Math.round(d*3)],e=(12+d*12)/40*late,an=img.width*e,al=img.height*e;
      c.globalAlpha=.25+d*.75;c.drawImage(img,W/2+p.X*late-an/2,W/2-20+p.Y*late-al*.7,an,al)}
    raf=requestAnimationFrame(f);
  })(antes);
  return()=>cancelAnimationFrame(raf);
};

EXTRAS[12]=b=>carta(b,"Una carta para ti",["Emily:","Cuando miro tus ojos y veo la profundidad de tu alma, me doy cuenta de que lo profundo en verdad es el amor que siento por ti.","Es tan hermoso que no se puede describir la belleza de lo hermoso que es amarte, ver tu inconmensurable amor y lo hermosa que eres. Verte es una experiencia maravillosa.","A veces miro a la luna pensando si la estás viendo, imaginando que estamos conectados por su luz. 🌙","Te amo."]);

EXTRAS[13]=box=>{
  const b=el("button","sobre","❤️"),m=el("p","xt big","Este es el corazón de Andre");let n=0;
  b.style.animation="none";b.setAttribute("aria-label","Tocar el corazón");
  box.append(m,b,el("p","hint","Dale muchos toques"));
  b.onclick=()=>{n++;b.animate([{scale:1},{scale:1.35},{scale:1}],300);b.style.fontSize=6+n*.3+"rem";
    if(n<12)return;
    const f=img("emily-foto.jpg","min(80%,300px)");f.style.borderRadius="50% 50% 45% 45%";f.style.boxShadow="0 0 35px 10px #ff4d79";
    b.replaceWith(f);f.animate([{scale:0,rotate:"-20deg"},{scale:1.1},{scale:1,rotate:"0deg"}],900);
    m.textContent="Emily, siempre estás en él y siempre lo estarás, dueña de mi corazón ❤️"};
  return none;
};

EXTRAS[14]=box=>{
  box.append(el("p","xt big","Mis sueños ✨"),img("chibi.jpg","100%"));
  /* Cambia aquí tus sueños */
  ["Verte y abrazarte","Pasar muchas navidades contigo","Ver tu sonrisa todos los días","Estar siempre con la persona que amo"].forEach((t,i)=>{const p=el("p","xt","⭐ "+t);box.append(p);p.animate([{opacity:0},{opacity:1}],{duration:700,delay:600*i,fill:"backwards"})});
  return none;
};

EXTRAS[15]=box=>{
  const cv=el("canvas","fx");cv.width=600;cv.height=800;const m=el("p","xt big"),re=el("button","bt","Ver otra vez");box.append(cv,m,re);
  const c=cv.getContext("2d"),R=Math.random,S=Array.from({length:400},()=>[R()*6.283,R(),R()]);let t0=performance.now(),raf;
  re.onclick=()=>t0=performance.now();
  const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
  const galaxia=(x,y,r,col,inc,giro,n)=>{c.save();c.translate(x,y);c.rotate(inc);c.scale(1,.55);
    const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,"#fff");g.addColorStop(.15,col+"cc");g.addColorStop(1,col+"00");dot(0,0,r,g);
    S.slice(0,n).forEach(([a,d,q],i)=>{const w=(i%2)*3.14+d*5+giro+(q-.5)*.7;dot(Math.cos(w)*d*r+Math.cos(a)*r*.04,Math.sin(w)*d*r+Math.sin(a)*r*.04,q*r/90+.5,q>.7?"#fff":col)});c.restore()};
  const tierra=()=>{const g=c.createRadialGradient(-40,-40,10,0,0,130);g.addColorStop(0,"#7fd0ff");g.addColorStop(1,"#14528f");c.shadowColor="#7fd0ff";c.shadowBlur=40;dot(0,0,130,g);c.shadowBlur=0;
    c.save();c.beginPath();c.arc(0,0,130,0,7);c.clip();c.fillStyle="#4caf63";[[-60,-40,55,38],[-25,45,30,55],[65,-30,45,60],[80,65,35,20]].forEach(([x,y,a,b])=>{c.beginPath();c.ellipse(x,y,a,b,.5,0,7);c.fill()});c.restore()};
  const corazon=z=>{c.save();c.scale(z,z);c.beginPath();c.moveTo(0,90);c.bezierCurveTo(-190,-30,-90,-170,0,-70);c.bezierCurveTo(90,-170,190,-30,0,90);c.shadowColor="#ff4d79";c.shadowBlur=50;c.fillStyle="#e62e54";c.fill();c.restore()};
  (function f(now){
    const t=(now-t0)/1000,k=Math.min(4,Math.floor(t/4)),p=(t-k*4)/4,z=1.4-.6*Math.min(1,p);
    c.clearRect(0,0,600,800);c.save();c.translate(300,400);if(k<4)c.scale(z,z);
    if(k==0)tierra();
    if(k==1){dot(0,0,40,"#ffd24a");["#b5a99a","#f2c27b","#4aa3ff","#e0633f","#d9a066","#e8d59a","#8fe0e0","#5a7bff"].forEach((col,i)=>{const r=65+i*29,a=t*(2-i*.2)+i;c.strokeStyle="#fff3";c.beginPath();c.arc(0,0,r,0,7);c.stroke();dot(Math.cos(a)*r,Math.sin(a)*r,i==2?11:8,col)})}
    if(k==2)galaxia(0,0,290,"#c9a2ff",-.4,t*.4,400);
    if(k==3){S.forEach(([a,r])=>dot(Math.cos(a)*r*340,Math.sin(a)*r*440,1,"#fff"));
      [[-150,-230,100,"#c9a2ff",-.5],[140,-180,75,"#7be0ff",.7],[10,-10,125,"#ff9ac0",.2],[-160,150,85,"#ffd27a",.9],[165,130,95,"#8fa8ff",-.8],[20,280,70,"#8ff0c0",.3]].forEach(([x,y,r,col,i],n)=>galaxia(x,y,r,col,i,t*(n%2?.5:-.4)+n,140))}
    if(k==4)corazon(Math.min(1,(t-16)/2)*(1.5+.08*Math.sin(t*5)));
    c.restore();
    m.textContent=["La Tierra","El sistema solar","Las galaxias","El universo","Y más grande que todo: mi amor por ti"][k];
    raf=requestAnimationFrame(f);
  })(t0);
  return()=>cancelAnimationFrame(raf);
};

EXTRAS[16]=box=>{
  const m=el("p","xt big","Riega nuestra flor"),s=stage(box),b=el("button","bt","💧 Echar agua");box.append(m,s,b);
  s.style.background="linear-gradient(#111a44,#4a2457 65%,#8a3f62)";
  const petalo="M0 0C-27-10-31-46-9-53Q0-47 9-53C31-46 27-10 0 0Z";
  const capas=[[8,1.15,"#d9406b",0],[7,.88,"#f2668a",26],[5,.62,"#ff94ab",10]];
  s.innerHTML=`<svg viewBox="0 0 300 400" width="100%" height="100%" aria-hidden="true">
  <defs><radialGradient id="fh"><stop stop-color="#ffd9a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient></defs>
  <g fill="#fff">${Array.from({length:26},(_,i)=>`<circle cx="${(i*71)%297}" cy="${(i*43)%230}" r="${i%3*.5+.7}" opacity=".6"/>`).join("")}</g>
  <rect y="372" width="300" height="28" fill="#3a2038"/><ellipse cx="150" cy="376" rx="82" ry="8" fill="#0004"/>
  <circle class="halo" r="105" fill="url(#fh)" opacity="0"/>
  <path class="tallo" d="M150 322C128 270 176 220 150 140" fill="none" stroke="#4fae6a" stroke-width="7" stroke-linecap="round"/>
  <g class="hojas">${[0,1,2,3].map(()=>`<g><path d="M0 0Q18-27 52-18Q36 12 0 0Z" fill="#5fc27a"/><path d="M2-1Q24-12 43-15" fill="none" stroke="#2f7d4c" stroke-width="1.5"/></g>`).join("")}</g>
  <g class="cabeza">${capas.map(([n,,c])=>`<g>${`<path d="${petalo}" fill="${c}" stroke="#8c1f45" stroke-width="1.3"/>`.repeat(n)}</g>`).join("")}<circle class="polen" r="10" fill="#ffd45c" stroke="#b9751f" stroke-width="2" stroke-dasharray="2 3"/></g>
  <path d="M97 322h106l-14 52h-78Z" fill="#c8643f"/><ellipse class="tierra" cx="150" cy="322" rx="53" ry="9" fill="#7a4b32"/>
  <path d="M91 320q59 18 118 0v15q-59 18-118 0Z" fill="#e07c50"/>
  <path d="M150 362c-23-13-10-29 0-17c10-12 23 4 0 17Z" fill="#fff3d6"/>
  <g class="gotas" fill="#8fd8ff"></g>
  <g class="regadera"><path d="M18-16q34 0 16 34" fill="none" stroke="#f2cf73" stroke-width="6"/><path d="M-20 2L-55-18" stroke="#f2cf73" stroke-width="8"/><ellipse cx="-58" cy="-20" rx="5" ry="10" fill="#f2cf73" transform="rotate(-60 -58 -20)"/><rect x="-24" y="-20" width="50" height="42" rx="9" fill="#2a9482"/><path d="M-24-6h50" stroke="#f2cf73" stroke-width="4"/></g>
  <g class="lluvia"></g></svg>`;
  const q=c=>s.querySelector("."+c),tallo=q("tallo"),L=tallo.getTotalLength(),cab=q("cabeza"),reg=q("regadera");
  const hojas=[...q("hojas").children],grupos=[...cab.children].slice(0,3);
  const quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lim=v=>Math.max(0,Math.min(1,v)),suave=v=>1-Math.pow(1-v,3),rebote=v=>1+2.4*Math.pow(v-1,3)+1.4*Math.pow(v-1,2);
  const nuevo=(grupo,tag,at)=>{const e=document.createElementNS("http://www.w3.org/2000/svg",tag);for(const k in at)e.setAttribute(k,at[k]);q(grupo).append(e);return e};
  let n=0,g=.06,vierte=-9,fin=0,raf,prev=performance.now(),gotas=[],lluvia=[];
  tallo.style.strokeDasharray=L;
  function frame(now){
    const dt=Math.min(.05,(now-prev)/1000),t=now/1000;prev=now;
    g+=(.06+n/7*.94-g)*(quieto?1:1-Math.exp(-dt*2.6));
    const largo=L*lim(g/.85),pt=tallo.getPointAtLength(largo),mece=quieto?0:Math.sin(t*1.6)*3;
    tallo.style.strokeDashoffset=L-largo;
    hojas.forEach((h,i)=>{const f=.18+i*.17,p=tallo.getPointAtLength(L*f),k=rebote(lim((largo/L-f)*6)),lado=i%2?-1:1;
      h.setAttribute("transform",`translate(${p.x} ${p.y}) scale(${lado*k} ${k}) rotate(${mece*1.5})`)});
    const abre=lim((g-.55)/.43),tam=rebote(lim(g*2.2));
    cab.setAttribute("transform",`translate(${pt.x} ${pt.y}) rotate(${mece}) scale(${(.35+.65*lim((g-.2)/.8))*tam})`);
    grupos.forEach((gr,c)=>{const [num,esc,,giro]=capas[c];
      [...gr.children].forEach((p,i)=>{const o=suave(lim(abre*1.7-c*.2-i*.04)),ang=((i*360/num+giro+180)%360)-180,k=esc*(.55+.45*o);
        p.setAttribute("transform",`rotate(${ang*(.12+.88*o)}) scale(${k*(.5+.5*o)} ${k})`)})});
    q("polen").setAttribute("transform",`scale(${suave(lim(abre*2-1))})`);
    const halo=q("halo");halo.setAttribute("cx",pt.x);halo.setAttribute("cy",pt.y);halo.setAttribute("opacity",abre);
    const v=t-vierte,inc=lim(v/.25)*lim((1.3-v)/.3);
    reg.setAttribute("transform",`translate(238 ${58+Math.sin(t*2)*(quieto?0:3)}) rotate(${-32*suave(inc)})`);
    if(!quieto&&v>.2&&v<1&&Math.random()<.6)gotas.push({e:nuevo("gotas","ellipse",{rx:2.6,ry:5}),x:181,y:74,vx:-42-Math.random()*16,vy:20});
    gotas=gotas.filter(d=>{d.vy+=520*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.e.setAttribute("cx",d.x);d.e.setAttribute("cy",d.y);if(d.y<320)return true;d.e.remove();return false});
    q("tierra").setAttribute("fill",v<2?"#4e2d20":"#7a4b32");
    if(fin&&!quieto&&Math.random()<.12)lluvia.push({e:nuevo("lluvia","path",{d:"M0 0C-8-10 6-16 8-6C14-12 16 2 0 0Z",fill:["#ff94ab","#f2668a","#ffd45c"][Math.random()*3|0]}),x:Math.random()*300,y:-15,a:Math.random()*360});
    lluvia=lluvia.filter(d=>{d.y+=45*dt;d.a+=60*dt;d.e.setAttribute("transform",`translate(${d.x+Math.sin(d.y/22)*12} ${d.y}) rotate(${d.a})`);if(d.y<410)return true;d.e.remove();return false});
    raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
  b.onclick=()=>{const t=performance.now()/1000;if(n>=7||t-vierte<1)return;vierte=t;n++;
    m.textContent=["Ya despertó la semillita","Mira cómo crece","Le salen hojitas","Sigue así","Ya tiene un botón","Casi florece","Así intento crecer todos los días: mi amor por ti 🌸"][n-1];
    if(n==7){fin=1;b.disabled=true}};
  return()=>cancelAnimationFrame(raf);
};

EXTRAS[17]=box=>{
  box.append(el("p","xt big","¿Quién ama más al otro?"));
  const s=stage(box),a=put(s,el("button","bt","Marco"),28,45),e=put(s,el("button","bt","Emily"),72,45);
  [a,e].forEach(b=>b.style.cssText+=";position:absolute;margin:0;translate:-50% -50%;transition:left .2s,top .2s");
  const huye=ev=>{ev.preventDefault();e.style.left=18+Math.random()*64+"%";e.style.top=10+Math.random()*80+"%"};
  e.onpointerenter=e.onpointerdown=e.onclick=e.onfocus=huye;
  a.onclick=()=>{s.textContent="";put(s,el("div","ab","💖"),50,42,"8rem").style.animation="late 1s infinite";put(s,el("div","ab","¡Te amo mucho!"),50,70,"2rem");
    for(let i=0;i<30;i++)put(s,el("div","ab",["❤️","💕","💗"][i%3]),Math.random()*100,110,"1.6rem").animate([{top:"110%"},{top:"-10%"}],{duration:2500+Math.random()*2500,delay:Math.random()*2000,iterations:Infinity})};
  return none;
};

EXTRAS[18]=box=>{
  const c=el("div","carta");c.append(el("p","","💝 Invitación al corazón de Marco Andre"),el("p","","Esta invitación es única, para Emily, con acceso para siempre. Firma abajo para reclamarlo."));
  const cv=el("canvas");cv.width=500;cv.height=180;cv.style.cssText="width:100%;border:2px dashed #d62128;border-radius:8px;touch-action:none;background:#fff";
  const ok=el("button","bt","Reclamar corazón"),no=el("button","bt","Borrar firma");ok.disabled=true;c.append(cv,ok,no);box.append(c);
  const x=cv.getContext("2d");let d=false,len=0;
  const P=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*500/r.width,(e.clientY-r.top)*180/r.height]};
  cv.onpointerdown=e=>{d=true;cv.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(...P(e))};
  cv.onpointermove=e=>{if(!d)return;x.lineWidth=3;x.lineCap="round";x.strokeStyle="#1b2a6a";x.lineTo(...P(e));x.stroke();if(++len>15)ok.disabled=false};
  cv.onpointerup=cv.onpointercancel=()=>d=false;
  no.onclick=()=>{x.clearRect(0,0,500,180);len=0;ok.disabled=true};
  ok.onclick=()=>{d=false;cv.style.pointerEvents="none";ok.remove();no.remove();const p=el("p","xt big","💖 ¡Corazón reclamado! Ahora es tuyo, Emily");p.style.color="#d62128";c.append(p);p.animate([{scale:0},{scale:1.2},{scale:1}],900)};
  return none;
};

const mujer=p=>`<svg viewBox="0 0 60 80" width="46" height="61" stroke="#3b1420" stroke-width="2" style="display:block"><path d="M8 50Q2 4 30 4T52 50Z" fill="${p}"/><path d="M20 44h20l10 30H10z" fill="#7ab8e8"/><circle cx="30" cy="29" r="18" fill="#ffdcc2"/><path d="M12 27Q14 9 30 10T48 27Q36 26 30 17Q24 26 12 27Z" fill="${p}"/><path d="M20 31h6M34 31h6M26 39q4 3 8 0" fill="none"/></svg>`;
EXTRAS[19]=box=>{
  const m=el("p","xt","Toca a las otras para mandarlas a volar. ¡Aguanta 30 segundos!"),s=stage(box),go=el("button","bt","Jugar");box.append(m,go);
  let raf,fin=true,L=[],t0,last,next;
  const sprite=(src,x,y,h)=>{const i=img(src,"auto");i.className="ab";i.style.height=h;i.style.position="absolute";i.style.transform="none";i.style.translate="-50% -50%";i.style.margin="0";i.style.maxWidth="none";i.draggable=false;return put(s,i,x,y)};
  let andre=sprite("andre.png",50,50,"30%");
  function end(win){
    fin=true;cancelAnimationFrame(raf);go.textContent="Jugar otra vez";go.hidden=false;
    L.forEach(o=>o.e.remove());andre.remove();
    if(win){const e=sprite("abrazo.png",50,52,"62%");e.animate([{scale:.3},{scale:1.1},{scale:1}],900);m.textContent="¡Felicidades! Andre es solo de Emily ❤️"}
    else{const e=sprite("andre-llora.png",50,52,"55%");e.animate([{rotate:"-3deg"},{rotate:"3deg"}],{duration:250,iterations:20,direction:"alternate"});m.textContent="Andre está llorando. Inténtalo otra vez"}
  }
  function f(now){
    const dt=Math.min(.05,(now-last)/1000),t=(now-t0)/1000;last=now;
    if(t>=30)return end(true);
    m.textContent=`Faltan ${Math.ceil(30-t)} s`;
    if(t>next){next=t+1.3-t/100;const a=Math.random()*6.283,o={x:50+Math.cos(a)*48,y:50+Math.sin(a)*43,v:8+t/10,e:el("button","ab")};
      o.e.setAttribute("aria-label","Mandar a volar");o.e.innerHTML=mujer(["#e8b84a","#b5482a","#6a3d9a","#8a5a2b"][Math.random()*4|0]);put(s,o.e,o.x,o.y);L.push(o);
      o.e.onpointerdown=()=>{if(fin)return;L=L.filter(q=>q!==o);o.e.animate([{},{left:(o.x-50)*4+50+"%",top:"-20%",rotate:"900deg"}],{duration:700,fill:"forwards"}).onfinish=()=>o.e.remove()}}
    for(const o of L){const dx=50-o.x,dy=50-o.y,d=Math.hypot(dx,dy);o.x+=dx/d*o.v*dt;o.y+=dy/d*o.v*dt;o.e.style.left=o.x+"%";o.e.style.top=o.y+"%";if(d<11)return end(false)}
    raf=requestAnimationFrame(f);
  }
  go.onclick=()=>{s.textContent="";andre=sprite("andre.png",50,50,"30%");L=[];fin=false;next=.5;go.hidden=true;t0=last=performance.now();raf=requestAnimationFrame(f)};
  return()=>{fin=true;cancelAnimationFrame(raf)};
};

EXTRAS[20]=b=>carta(b,"Nuestros últimos días festivos",["Emily:","Estos son nuestros últimos días festivos y me alegra tanto saber que te tengo. En mi día eres el mejor regalo que pude pedir.","Parece que mi Navidad se adelantó hace 6 meses.","Te amo con todo mi corazón y espero el día en que nos podamos ver. Ver tu sonrisa es el mejor regalo.","Te amo. ❤️"]);
})();
