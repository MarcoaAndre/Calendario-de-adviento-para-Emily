/* Regalos 21 al 25 */
(function(){
const st=document.createElement("style");
st.textContent=`
.hz{width:104px;height:94px;cursor:grab;touch-action:none;filter:drop-shadow(0 0 14px var(--g));transition:none;z-index:2}
.hz.fijo{cursor:default;animation:latir 1.3s ease-in-out infinite}
.hz.mueve{transition:left 1s cubic-bezier(.5,0,.2,1),top 1s cubic-bezier(.5,0,.2,1),rotate 1s}
.hz.coge{cursor:grabbing;scale:1.12}
@keyframes latir{30%{scale:1.12}60%{scale:.95}}
.aro{position:absolute;width:20px;height:20px;border:3px solid #ff9db8;border-radius:50%;translate:-50% -50%;animation:aro 1.6s ease-out forwards;pointer-events:none}
@keyframes aro{to{scale:14;opacity:0}}
.m21{transition:opacity 1.2s,transform 1.2s}
.f22 .t{stroke-dasharray:1;stroke-dashoffset:1;animation:crece 3.4s cubic-bezier(.4,.1,.3,1) forwards}
.f22 .t2{animation-delay:.5s}
@keyframes crece{to{stroke-dashoffset:0}}
.f22 .h{transform:scale(0);transform-box:fill-box;transform-origin:0 100%;animation:crece2 1.6s cubic-bezier(.3,1.4,.5,1) forwards;animation-delay:var(--d)}
.f22 .pt{transform:scale(0);transform-box:fill-box;transform-origin:50% 100%;animation:crece2 1.8s cubic-bezier(.3,1.5,.5,1) forwards;animation-delay:var(--d)}
@keyframes crece2{to{transform:scale(1)}}
.f22 .sw{transform-origin:var(--o);animation:sway 5s ease-in-out 5.5s infinite alternate}
@keyframes sway{from{rotate:-2.2deg}to{rotate:2.2deg}}
.f22 .luz{animation:sube2 7s linear infinite;opacity:0}
@keyframes sube2{10%{opacity:.9}100%{translate:0 -230px;opacity:0}}
.f22 .co{transform:scale(0);transform-box:fill-box;transform-origin:center;animation:crece2 1.2s cubic-bezier(.3,2,.5,1) 5s forwards}
.vale{position:relative;background:linear-gradient(135deg,#fff8e7,#ffe0bd);color:#3a2a22;border-radius:14px;padding:26px 18px 22px;margin:8px 6px;text-align:center;border:3px dashed #d62128;animation:sube .9s;box-shadow:0 10px 30px #0008}
.vale::before,.vale::after{content:"";position:absolute;top:50%;width:26px;height:26px;margin-top:-13px;border-radius:50%;background:#0b1430}
.vale::before{left:-16px}.vale::after{right:-16px}
.vale .em{font-size:4.6rem;line-height:1.1;display:block;margin:6px auto;background:none;border:0;cursor:pointer;animation:latir 1.6s infinite}
.vale h3{font:700 1.55rem/1.2 Georgia,serif;color:#d62128;margin:6px 0 10px}
.vale p{font:600 1.4rem/1.3 Caveat,cursive;margin:0 0 10px}
.vale .sello{display:inline-block;rotate:-6deg;border:2px solid #2a9482;color:#2a9482;border-radius:6px;padding:2px 10px;font:700 .8rem Georgia,serif;letter-spacing:.12em}
.foto24{display:block;margin:18px auto;width:min(86%,320px);padding:0!important;background:none!important;border-radius:6px;box-shadow:0 10px 30px #000a!important;transform:none!important;cursor:pointer;animation:late24 2s ease-in-out infinite}
@keyframes late24{50%{scale:1.03;rotate:1deg}}
@media(prefers-reduced-motion:reduce){.hz.fijo,.vale .em,.foto24,.f22 .sw{animation:none}.f22 .t,.f22 .h,.f22 .pt,.f22 .co{animation-duration:.01s;animation-delay:0s}}`;
document.head.append(st);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const stage=b=>{const s=el("div","rg");b.append(s);return s};
const NS="http://www.w3.org/2000/svg";
const quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
const vuelan=(host,emo,x,y,n,dist)=>{for(let k=0;k<n;k++){const h=el("div","ab",emo[k%emo.length]);h.style.cssText=`left:${x}px;top:${y}px;font-size:${1+Math.random()*.8}rem;pointer-events:none`;host.append(h);const g=k/n*Math.PI*2,d=dist*(.6+Math.random()*.5);
  h.animate([{opacity:1,translate:"0 0"},{opacity:0,translate:`${Math.cos(g)*d}px ${Math.sin(g)*d-20}px`}],{duration:1200+Math.random()*600,easing:"ease-out",fill:"forwards"}).onfinish=()=>h.remove()}};

/* ===== 21 · Dos corazones que se conectan ===== */
EXTRAS[21]=box=>{
  const m=el("p","xt big","Marco y Emily"),s=stage(box),hint=el("p","hint","Arrastra el corazón de Emily hasta el de Marco");box.append(m,s,hint);
  s.style.background="radial-gradient(ellipse at 50% 40%,#3a1650,#120a2e 75%)";
  for(let i=0;i<22;i++){const e=el("div","ab","✦");e.style.cssText=`left:${(i*47)%96+2}%;top:${(i*31)%90+3}%;font-size:${.4+i%3*.2}rem;opacity:.5`;s.append(e);if(!quieto)e.animate([{opacity:.15},{opacity:.9}],{duration:1100+i*110,iterations:Infinity,direction:"alternate"})}
  const W=s.offsetWidth||320,H=s.offsetHeight||440;
  const hilo=document.createElementNS(NS,"svg");hilo.setAttribute("width","100%");hilo.setAttribute("height","100%");hilo.style.cssText="position:absolute;inset:0;pointer-events:none";
  const ln=document.createElementNS(NS,"path");ln.setAttribute("fill","none");ln.setAttribute("stroke","#ffb3c8");ln.setAttribute("stroke-width","3");ln.setAttribute("stroke-linecap","round");ln.setAttribute("stroke-dasharray","2 9");ln.setAttribute("opacity","0");hilo.append(ln);s.append(hilo);
  const SV=(c,l)=>`<svg viewBox="0 0 100 90" width="100%" height="100%"><path d="M50 85C10 55 0 30 15 12C30-3 47 8 50 22C53 8 70-3 85 12C100 30 90 55 50 85Z" fill="${c}" stroke="#fff" stroke-opacity=".75" stroke-width="2.5"/><path d="M24 22Q30 14 40 16" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><text x="50" y="54" text-anchor="middle" font-size="30" font-weight="700" fill="#fff" font-family="Georgia,serif">${l}</text></svg>`;
  const mk=(c,l,g)=>{const d=el("div","ab hz");d.style.setProperty("--g",g);d.innerHTML=SV(c,l);s.append(d);return d};
  const pos=(e,x,y)=>{e.style.left=x+"px";e.style.top=y+"px"};
  const M=mk("#3b82f6","M","#5aa0ff"),E=mk("#ff3d78","E","#ff6f9c");
  let mx=W*.68,my=H*.34,ex=W*.26,ey=H*.74,drag=null,listo=false,tm=[];
  pos(M,mx,my);pos(E,ex,ey);M.classList.add("fijo");
  const dist=()=>Math.hypot(ex-mx,ey-my);
  const traza=()=>{const d=dist(),k=Math.max(0,Math.min(1,1-(d-90)/260));ln.setAttribute("d",`M${ex} ${ey}Q${(ex+mx)/2} ${(ey+my)/2-40} ${mx} ${my}`);ln.setAttribute("opacity",.15+k*.85);ln.setAttribute("stroke-width",2+k*4)};
  traza();
  E.onpointerdown=e=>{if(listo)return;const r=s.getBoundingClientRect();drag=[e.clientX-r.left-ex,e.clientY-r.top-ey];E.setPointerCapture(e.pointerId);E.classList.add("coge");e.preventDefault()};
  E.onpointermove=e=>{if(!drag)return;const r=s.getBoundingClientRect();ex=Math.max(40,Math.min(W-40,e.clientX-r.left-drag[0]));ey=Math.max(40,Math.min(H-40,e.clientY-r.top-drag[1]));pos(E,ex,ey);traza();if(dist()<92)une()};
  E.onpointerup=E.onpointercancel=()=>{drag=null;E.classList.remove("coge")};
  function une(){
    if(listo)return;listo=true;drag=null;E.classList.remove("coge");hint.textContent="";ln.setAttribute("opacity",0);
    const cx=W/2,cy=H*.42;M.classList.remove("fijo");M.classList.add("mueve");E.classList.add("mueve");
    pos(M,cx+34,cy);pos(E,cx-34,cy+4);M.style.rotate="14deg";E.style.rotate="-14deg";
    tm.push(setTimeout(()=>{
      M.classList.add("fijo");E.classList.add("fijo");
      for(let i=0;i<3;i++){const a=el("div","aro");a.style.cssText=`left:${cx}px;top:${cy}px;animation-delay:${i*.35}s`;s.append(a);setTimeout(()=>a.remove(),2400)}
      vuelan(s,["💗","✨","💞","💖"],cx,cy,18,Math.min(W,H)*.42);
      s.style.background="radial-gradient(ellipse at 50% 42%,#7a1f5c,#1c0a34 75%)";
      m.style.opacity=0;setTimeout(()=>{m.textContent="Nuestros corazones conectados siempre 💞";m.style.opacity=1},500);m.style.transition="opacity .8s";
      const bucle=setInterval(()=>{if(!quieto)vuelan(s,["💗","💞","✨"],cx+(Math.random()-.5)*140,cy+60,1,70)},650);tm.push(bucle);
      const b=el("button","bt","↻ Separarlos otra vez");b.onclick=()=>{box.innerHTML="";tm.forEach(t=>{clearTimeout(t);clearInterval(t)});EXTRAS[21](box)};box.append(b);
    },1050));
  }
  return()=>tm.forEach(t=>{clearTimeout(t);clearInterval(t)});
};

/* ===== 22 · Lirio y amapola ===== */
EXTRAS[22]=box=>{
  const m=el("p","xt big","");m.style.cssText="opacity:0;transition:opacity 1.4s;min-height:2.4em";const s=stage(box);box.append(m,s);
  s.style.background="linear-gradient(#10183f,#3b2257 60%,#9a4a6a)";
  let tm=[];
  const lirio=Array.from({length:6},(_,i)=>`<g transform="rotate(${i*60-150})"><path class="pt" style="--d:${3.4+i*.13}s" d="M0 0C-15-16-13-52 0-78C13-52 15-16 0 0Z" fill="#fff4ea" stroke="#e8a77c" stroke-width="1.2"/><path d="M0-6L0-52" stroke="#f0a24c" stroke-width="1.6" opacity=".7"/></g>`).join("");
  const estam=Array.from({length:6},(_,i)=>`<g transform="rotate(${i*60-165}) "><path d="M0 0L0-44" stroke="#c9742b" stroke-width="1.6"/><ellipse cx="0" cy="-46" rx="3" ry="6" fill="#7a3d12"/></g>`).join("");
  const PET="M0 0C-38-8-52-40-32-57C-16-70 16-70 32-57C52-40 38-8 0 0Z";
  const cap=(ang,esc,d,f)=>`<g transform="rotate(${ang}) scale(${esc})"><g><path class="pt" style="--d:${d}s" d="${PET}" fill="url(#${f})" stroke="#9a1020" stroke-width="1"/></g></g>`;
  const ven=a=>`<g transform="rotate(${a})" fill="none" stroke="#8a0d1c" stroke-width="1" opacity=".35" stroke-linecap="round"><path d="M0-12Q-8-40-18-54M0-12V-58M0-12Q8-40 18-54"/></g>`;
  const mancha=a=>`<g transform="rotate(${a})"><path d="M0 0C-15-3-20-22 0-30C20-22 15-3 0 0Z" fill="#240d1b" opacity=".8"/></g>`;
  const pet=[0,90,180,270].map((a,i)=>cap(a,1,4+i*.15,"pp")).join("")+[45,135,225,315].map((a,i)=>cap(a,.88,4.6+i*.15,"pq")).join("")+[45,135,225,315].map(a=>ven(a)+mancha(a)).join("");
  const ptos=Array.from({length:22},(_,i)=>{const a=i/22*6.283;return `<line x1="${Math.cos(a)*9}" y1="${Math.sin(a)*9}" x2="${Math.cos(a)*17}" y2="${Math.sin(a)*17}" stroke="#2a1a3a" stroke-width="1.2"/><circle cx="${Math.cos(a)*18}" cy="${Math.sin(a)*18}" r="2.1" fill="#3b2557"/>`}).join("");
  const hoja=(x,y,r,esc,d)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${esc})"><path class="h" style="--d:${d}s;transform-origin:0% 50%" d="M0 0C10-12 22-14 30-8L24-5L40-2L28 2L44 8L28 10L38 18C20 20 8 12 0 0Z" fill="#6bbf62" stroke="#3d8a3f" stroke-width="1"/></g>`;
  const luces=Array.from({length:9},(_,i)=>`<circle class="luz" cx="${30+(i*29)%240}" cy="${380-(i*17)%60}" r="2.6" fill="#ffe9a8" style="animation-delay:${5+i*.8}s"/>`).join("");
  s.innerHTML=`<svg class="f22" viewBox="0 0 300 400" width="100%" height="100%"><defs><radialGradient id="pp" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#a30f1e"/><stop offset=".45" stop-color="#e41f2f"/><stop offset="1" stop-color="#ff5b49"/></radialGradient><radialGradient id="pq" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#b8142a"/><stop offset=".5" stop-color="#ee3342"/><stop offset="1" stop-color="#ff7d62"/></radialGradient></defs><g fill="#fff" opacity=".7">${Array.from({length:20},(_,i)=>`<circle cx="${(i*67)%297}" cy="${(i*41)%170}" r="${i%3*.5+.7}"/>`).join("")}</g>
  <path d="M0 372Q80 355 150 368T300 360V400H0Z" fill="#2c1a3a"/>
  <g class="sw" style="--o:100px 372px"><path class="t" pathLength="1" d="M100 372C92 310 112 250 100 160" fill="none" stroke="#4fae6a" stroke-width="6" stroke-linecap="round"/>
   <path class="h" style="--d:1.2s" d="M98 320C70 300 48 270 40 236C74 250 94 282 98 320Z" fill="#5fc27a"/><path class="h" style="--d:1.7s;transform-origin:100% 100%" d="M102 290C130 276 150 252 158 222C124 232 106 258 102 290Z" fill="#4fae6a"/>
   <g transform="translate(100 160)">${estam}${lirio}</g></g>
  <g class="sw" style="--o:205px 372px;animation-delay:6s"><path class="t t2" pathLength="1" d="M205 372C214 330 190 292 200 206" fill="none" stroke="#5fae5a" stroke-width="4.5" stroke-linecap="round"/><path class="t t2" pathLength="1" d="M205 372C214 330 190 292 200 206" fill="none" stroke="#c8e6a0" stroke-width="1" stroke-dasharray=".006 .012" stroke-linecap="round" opacity=".8"/>
   ${hoja(208,345,-28,1.15,1.8)}${hoja(204,320,-208,1,2.2)}${hoja(197,282,-32,.7,2.6)}
   <path class="t t2" pathLength="1" style="animation-delay:2.6s" d="M203 262C216 240 240 238 248 258" fill="none" stroke="#5fae5a" stroke-width="3" stroke-linecap="round"/>
   <g transform="translate(248 262) rotate(8)"><g class="h" style="--d:5.2s;transform-origin:50% 0%"><ellipse cx="0" cy="12" rx="8" ry="13" fill="#c43a3a"/><path d="M-8 12Q0 24 8 12" fill="none" stroke="#6a9a4a" stroke-width="3"/><path d="M-8 6Q-3 20 0 25M8 6Q3 20 0 25" fill="none" stroke="#7aa85a" stroke-width="2"/></g></g>
   <g transform="translate(200 206)">${pet}<circle class="pt" style="--d:5s" r="10" fill="#8fae5e" stroke="#2a3a1a" stroke-width="1"/><path class="pt" style="--d:5.1s" d="M-8 0H8M0-8V8M-6-6L6 6M6-6L-6 6" stroke="#4a6a2e" stroke-width="1.2"/>${ptos}</g></g>
  <text class="co" x="150" y="262" text-anchor="middle" font-size="30">💛</text>${luces}</svg>`;
  tm.push(setTimeout(()=>{m.textContent="Nosotros juntos por siempre 💞";m.style.opacity=1},quieto?100:5600));
  const b=el("button","bt","↻ Verlos crecer otra vez");b.onclick=()=>{box.innerHTML="";tm.forEach(clearTimeout);EXTRAS[22](box)};box.append(b);
  return()=>tm.forEach(clearTimeout);
};

/* ===== Vales (23 y 25) ===== */
const vale=(box,titulo,texto,emo,sello)=>{
  box.append(el("p","xt big","🎟️ Un vale para ti"));
  const v=el("div","vale"),b=el("button","em",emo);b.setAttribute("aria-label","Mandar besitos");
  v.append(b,el("h3","",titulo));if(texto)v.append(el("p","",texto));v.append(el("span","sello",sello));box.append(v,el("p","hint","Toca el emoji"));
  b.onclick=()=>{const r=v.getBoundingClientRect(),q=b.getBoundingClientRect();vuelan(v,[emo,"💗"],q.left-r.left+q.width/2,q.top-r.top+q.height/2,9,110)};
  return none;
};
const none=()=>{};
EXTRAS[23]=b=>vale(b,"Vale por una foto o un video","","😘","VÁLIDO SIEMPRE");
EXTRAS[25]=b=>vale(b,"Vale por una cita en el parque de diversiones","Solo elige fecha y te invito a un día completo, todo pagado, en el parque de diversiones. Y con una sorpresa para mi amada 😘","🎡","ELIGE FECHA");

/* ===== 24 · Una carta para Emily ===== */
EXTRAS[24]=box=>{
  const t=el("p","xt big","Una carta para Emily"),f=el("img","foto24");f.src="regalo-24.jpg";f.alt="Sobre hecho a mano con un corazón de corazones";
  const h=el("p","hint","Toca el sobre para abrirlo");box.append(t,f,h);
  f.onclick=()=>{f.animate([{opacity:1,scale:1},{opacity:0,scale:.8}],{duration:500,fill:"forwards"}).onfinish=()=>{f.remove();h.remove();
    const c=el("div","carta");["Emily:","Cada día contigo, aunque sea a la distancia, se siente como Navidad.","Gracias por quedarte, por reír conmigo y por ser mi lugar favorito. Esta carta es solo un pedacito de todo lo que siento por ti.","Te amo, mi amada Emily. 💌","Atte: Tu amado Marco Andre"].forEach(x=>c.append(el("p","",x)));box.append(c)}};
  return none;
};
})();
