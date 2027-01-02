/* ============================================================
   EL COLECCIONISTA · el juego de Órbita 33
   Barrio 1: Reggae y ska. Protagonista: Echo.
   Este archivo solo se carga cuando alguien abre el juego.
   Las bandas y las preguntas salen solas del archivo del sitio.
   ============================================================ */
window.Coleccionista=(caja,api)=>{
'use strict';
const BARRIO='Reggae y ska',H=180,SUELO=158,$=q=>caja.querySelector(q),esc=api.esc,calmado=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- lo que se guarda en este navegador ---------- */
let G={d:{},h:{},s:0};try{const g=JSON.parse(localStorage.getItem('coleccionista')||'null');if(g&&typeof g==='object')G={d:g.d||{},h:g.h||{},s:g.s?1:0}}catch{}
const salva=()=>{try{localStorage.setItem('coleccionista',JSON.stringify(G))}catch{}};
/* ---------- pantalla ---------- */
if(!document.getElementById('juegocss')){const e=document.createElement('style');e.id='juegocss';e.textContent=`
#jmarco{position:relative;max-width:1180px;margin:18px auto 0;border-radius:14px;overflow:hidden;background:#0a0d24;box-shadow:0 0 0 3px #2b2456,0 0 0 6px #ffb454,0 24px 60px -14px #000}
#jmarco canvas{display:block;width:100%;image-rendering:pixelated;image-rendering:crisp-edges;image-rendering:pixelated;touch-action:manipulation;cursor:pointer;outline:none}
#jtop{position:absolute;inset:10px 10px auto;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;pointer-events:none}#jtop>*{pointer-events:auto}#jtop div{display:flex;gap:8px;margin-left:auto}
.jb{min-height:40px!important;height:auto!important;padding:6px 14px!important;margin:0!important;border:0!important;border-radius:8px!important;background:#0a0d24e0!important;color:#fff6dc!important;box-shadow:0 0 0 2px #ffb454!important;font:500 15px/1.3 Rubik,sans-serif!important;text-shadow:none!important}.jb:hover,.jb:focus-visible{background:#3a2f6e!important}
#jdice{position:absolute;left:50%;top:60px;transform:translateX(-50%);width:min(620px,calc(100% - 24px));padding:12px 18px;border-radius:10px;background:#0a0d24ee;color:#fff6dc;box-shadow:0 0 0 2px #6fe3a4;font-size:17px;line-height:1.45;text-align:center;pointer-events:none;transition:opacity .25s}#jdice[hidden]{display:block;opacity:0}#jdice b{color:#ffd27a}
#jman{display:none;justify-content:space-between;gap:10px;max-width:1180px;margin:16px auto 0}#jman div{display:flex;gap:10px}#jman button{width:64px;height:60px;min-height:0;padding:0;margin:0;border-radius:14px;font-size:24px;touch-action:none;user-select:none;-webkit-user-select:none}#jman .ac{width:auto;padding:0 20px;font-size:17px}
.jce{display:none}@media(pointer:coarse){#jman{display:flex}.jpc{display:none}.jce{display:block}}
#jcaja>.jpc,#jcaja>.jce{margin:14px auto 0;text-align:center;max-width:70ch;font-size:16px}
.jd{width:min(560px,calc(100vw - 24px));text-align:center;background:#14123a!important;border-radius:16px!important;box-shadow:0 0 0 3px #ffb454,0 0 0 100vmax #000a!important}.jd h3{font-size:clamp(21px,3.4vw,26px);line-height:1.3;margin:6px 0 10px;text-wrap:balance}.jd p{margin:0 auto 12px}.jd .pis{color:#ffd27a}
.jd .ops{display:grid;gap:10px;margin:16px 0}.jd .ops button{width:100%;min-height:54px;height:auto;margin:0;padding:10px 16px;font-size:18px;white-space:normal}.jd .ops button:disabled{opacity:.28;text-decoration:line-through}
.jd .row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.jd .row>*{margin:0}
.jfo{display:block;width:min(240px,58vw);aspect-ratio:1;margin:0 auto 14px;border-radius:14px;overflow:hidden;box-shadow:0 0 0 3px #ffb454,0 14px 30px -10px #000;background:radial-gradient(circle,#ffb454 0 13%,#0b0b12 14% 30%,#1c1c28 31% 33%,#0b0b12 34% 48%,#1c1c28 49% 51%,#0b0b12 52%)}.jfo img{display:block;width:100%;height:100%;object-fit:cover}
.jfo.ch{width:96px;border-radius:50%}
.jes{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:14px 12px;margin:16px 0;padding:0;list-style:none}.jes a,.jes span{display:block;text-decoration:none;font-size:14px;line-height:1.3}.jes .jfo{width:100%;margin-bottom:6px;border-radius:10px;box-shadow:0 0 0 2px #ffffff30}.jes .no{opacity:.35}
.jd.an{width:min(820px,calc(100vw - 24px))}`;document.head.append(e)}
caja.innerHTML=`<div id="jmarco"><canvas tabindex="0" aria-label="El Coleccionista. Flechas para caminar, flecha arriba para saltar, barra espaciadora para olfatear cajas, hablar y entrar."></canvas>
<div id="jtop"><button class="jb" id="jest" type="button">Mis bandas</button><div><button class="jb" id="json" type="button"></button></div></div><div id="jdice" role="status" hidden></div></div>
<div id="jman"><div><button type="button" data-t="iz" aria-label="Caminar a la izquierda">◀</button><button type="button" data-t="de" aria-label="Caminar a la derecha">▶</button></div><div><button type="button" data-t="sa" aria-label="Saltar">▲</button><button type="button" class="ac" data-t="ac">Olfatear</button></div></div>
<p class="jpc">Camina con las flechas y salta con la flecha de arriba. La <b>barra espaciadora</b> sirve para olfatear cajas, hablar y entrar. También puedes hacer clic en el lugar adonde quieres que vaya Echo.</p><p class="jce">Toca el lugar adonde quieres que vaya Echo, o usa los botones. Con <b>Olfatear</b> abres cajas, hablas y entras por las puertas.</p>
<dialog class="jd" aria-live="polite"></dialog>`;
const cv=$('canvas'),c=cv.getContext('2d'),dl=$('dialog');let V=320;
const lienzo=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e};
const R=(g,x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x|0,y|0,w,h)};
const azar=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const num=t=>{let h=2166136261;for(const x of t)h=Math.imul(h^x.codePointAt(0),16777619);return h>>>0};
const disco=(g,x,y,r,f)=>{g.fillStyle=f;for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt(r*r+r*.8-j*j));if(w>=0)g.fillRect(x-w,y+j,w*2+1,1)}};
/* letras de 3x5 para los rótulos */
const LT={A:'757 55',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',G:'34553',H:'55755',I:'72227',J:'11152',K:'55655',L:'44447',M:'57755',N:'65555',O:'25552',P:'65644',Q:'25563',R:'65655',S:'34216',T:'72222',U:'55557',V:'55552',W:'55775',X:'55255',Y:'55222',Z:'71247','!':'22202','?':'61202',' ':'00000','·':'00200'};LT.A='25755';
const letras=(g,t,x,y,f,e=1)=>{g.fillStyle=f;[...t].forEach(ch=>{const m=LT[ch]||LT[' '];for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(+m[j]>>(2-i)&1)g.fillRect(x+i*e,y+j*e,e,e);x+=4*e});return x};
/* ---------- ECHO ---------- */
const PEL=['#63402a','#94653f','#b98557','#d4a676','#ebcba2'],RASTA=['#2fa84f','#ffd23f','#e0393e'];
const rulo=(g,cx,cy,rx,ry,base=2)=>{for(let y=Math.floor(-ry);y<=ry;y++)for(let x=Math.floor(-rx);x<=rx;x++){if((x*x)/(rx*rx)+(y*y)/(ry*ry)>1.05)continue;const X=Math.round(cx+x),Y=Math.round(cy+y),l=-(x/rx)*.35-(y/ry)*.9,q=Math.imul(X+40,374761393)^Math.imul(Y+40,668265263),k=((q^q>>>13)>>>0)%5,m=((q^q>>>9)>>>0)%6;let t=base+(l>.45?1:l<-.45?-1:0);if(k===0)t+=1;else if(m===0)t-=1;g.fillStyle=PEL[Math.max(0,Math.min(4,t))];g.fillRect(X,Y,1,1)}};
const poses={};
const echo=(f,o={})=>{const k=f+'|'+(o.p||0)+(o.g||0)+(o.b||0);if(poses[k])return poses[k];
const w=40,h=36,e=lienzo(w,h),g=e.getContext('2d'),an=f.startsWith('a')?+f[1]:-1,res=f==='q1'?1:0,sal=f==='s',col=f==='q1'||an===1||an===3?1:-1;
const pasos=[[2,-2,-2,2],[1,0,0,-1],[-2,2,2,-2],[0,-1,1,0]],P=an>=0?pasos[an]:sal?[-3,-2,3,4]:[0,0,0,0],al=an>=0?[[0,1,1,0],[0,0,1,0],[1,0,0,1],[0,1,0,0]][an]:sal?[2,1,1,2]:[0,0,0,0],bo=an===1||an===3?-1:0;
const pata=(x,d,a,osc)=>{for(let y=0;y<6;y++)R(g,x+Math.round(d*y/6),24+y-a+bo*(y<3),2,1,PEL[osc?1:2]);rulo(g,x+d+.5,31-a,2.4,2,osc?1:2)};
pata(12,P[1],al[1],1);pata(23,P[3],al[3],1);
/* cola */const cx=6+(an>=0?0:col),cy=sal?10:11;for(let i=0;i<5;i++)R(g,9-Math.round(i*(9-cx)/5),18-i,2,1,PEL[1]);rulo(g,cx,cy,3,3,3);
rulo(g,16,20+bo,8.4,5.4+res*.3,2);rulo(g,23,19+bo,5.2,5.6,2);
pata(10,P[0],al[0],0);pata(21,P[2],al[2],0);
/* collar o pañuelo */const cy2=bo+res*0;if(o.p){for(let i=0;i<3;i++)R(g,22+i,14+cy2+i*1,7-i,1,RASTA[i]);R(g,24,17+cy2,4,2,RASTA[2]);R(g,25,19+cy2,2,1,RASTA[2])}else{R(g,23,15+cy2,6,2,'#2fa84f');R(g,27,17+cy2,2,2,'#ffd23f')}
/* cabeza */const hy=bo+(f==='q1'?1:0)+(sal?-1:0);rulo(g,32,12+hy,3.4,2.5,3);rulo(g,27,10+hy,5.4,5,2);rulo(g,26,4+hy,4.6,3.6,3);
R(g,34,10+hy,3,2,'#150b07');R(g,35,10+hy,1,1,'#6b5a52');R(g,32,14+hy,3,1,PEL[0]);
if(o.b){R(g,31,14+hy,4,2,'#5a1420');R(g,32,15+hy,2,2,'#ef7a8c')}else if(f!=='s'&&an<0){R(g,32,15+hy,2,1,'#ef7a8c')}
if(o.g){R(g,26,8+hy,9,1,'#0a0a10');R(g,28,8+hy,3,3,'#0a0a10');R(g,32,8+hy,3,2,'#0a0a10');R(g,28,8+hy,1,1,'#6fd7ff')}else{R(g,29,8+hy,2,3,'#150b07');R(g,30,8+hy,1,1,'#fff')}
rulo(g,23.5,12+hy+(an===1||an===3?1:0),2.9,5,1);
/* borde oscuro para que se distinga del fondo */const d=g.getImageData(0,0,w,h),s=new Uint8ClampedArray(d.data),A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&s[(y*w+x)*4+3]>0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!A(x,y)&&(A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1))){const i=(y*w+x)*4;d.data[i]=28;d.data[i+1]=13;d.data[i+2]=10;d.data[i+3]=255}g.putImageData(d,0,0);return poses[k]=e};
/* ---------- bandas y cajas ---------- */
let L=[],porC=[],listo=false;const NC=10;
const mias=()=>L.filter(b=>G.d[b.k]).length;
const reparte=()=>{const a=api.bandas(BARRIO);L=a.map(b=>({...b,k:api.slug(b.nombre)})).sort((x,y)=>num(x.k)-num(y.k));porC=Array.from({length:NC},()=>[]);L.forEach((b,i)=>porC[i%NC].push(b));listo=L.length>0;hud()};
const quedan=n=>(porC[n]||[]).filter(b=>!G.d[b.k]);
const hud=()=>{$('#jest').textContent=listo?`Mis bandas: ${mias()} de ${L.length}`:'Mis bandas';$('#json').textContent=G.s?'Sonido: sí':'Sonido: no'};
/* ---------- preguntas amables ---------- */
const revuelve=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const LEJOS=['Japón','Islandia','Egipto','Noruega','Australia','India','Finlandia','Rusia'],RISA=['Aguacates','Pingüinos','Submarinos','Dinosaurios','Paraguas','Tenedores','Astronautas','Cangrejos'],RISA1=['Aguacate','Pingüino','Submarino','Dinosaurio','Paraguas','Tenedor','Astronauta','Cangrejo'];
const pais=b=>String(b.pais||'').replace(/\([^)]*\)/g,'').split(/[,/;]/).map(x=>x.trim()).filter(Boolean).pop()||'';
const anio=b=>+(String(b.anios||'').match(/\d{4}/)||[0])[0];
const TIPOS={
pais:(b,r)=>{const p=pais(b);if(!p)return;const o=revuelve(LEJOS.filter(x=>x!==p),r).slice(0,2);return{q:`¿De qué país es ${b.nombre}?`,ok:p,no:o}},
dec:(b,r)=>{const y=anio(b);if(!y)return;const d=Math.floor(y/10)*10,n=x=>x<2000?'En los años '+String(x).slice(2):x===2000?'En los 2000':'Del '+x+' en adelante',o=[1950,1970,1990,2010].filter(x=>Math.abs(x-d)>=20);return{q:`${b.nombre} empezó en ${y}. ¿En qué época fue eso?`,ok:n(d),no:revuelve(o,r).slice(0,2).map(n),ord:1}},
nom:(b,r)=>{const t=b.nombre.trim().split(' ');if(t.length<2||t.length>4)return;const u=t.pop();if(u.length<4||/\d/.test(u))return;const pl=/s$/i.test(u);return{q:`Completa el nombre de la banda: ${t.join(' ')} _____`,ok:u,no:revuelve(pl?RISA:RISA1,r).slice(0,2),sec:1}},
cual:(b,r)=>{const o=revuelve(api.otras(BARRIO),r).slice(0,2).map(x=>x.nombre);if(o.length<2)return;return{q:'¿Cuál de estas toca reggae o ska?',pis:'Echo mueve la cola cuando escucha la correcta.',ok:b.nombre,no:o,sec:1}},
une:(b,r)=>{const u=api.unidas(b.nombre).filter(x=>x[1].length&&x[0]!=='Pink Floyd');if(!u.length)return;const[q,m]=u[Math.floor(r()*u.length)],ya=new Set(api.unidas(b.nombre).map(x=>x[0]));const o=revuelve(api.otras(BARRIO).filter(x=>!ya.has(x.nombre)),r).slice(0,2).map(x=>x.nombre);if(o.length<2)return;let t=m[0];if(t.toLowerCase().includes(q.toLowerCase()))t=t.replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'),'___');return{q:`¿Con quién tiene que ver ${b.nombre}?`,pis:'Pista: '+t,ok:q,no:o}}};
const ORDEN=['pais','nom','cual','dec','pais','nom','une','cual'];let vuelta=Math.floor(Math.random()*8),intento=0;
const pregunta=b=>{const r=azar(num(b.k)+(++intento)*7919+Date.now()%9973);for(let i=0;i<ORDEN.length;i++){const q=TIPOS[ORDEN[(vuelta+i)%ORDEN.length]](b,r);if(q&&q.no.length===2){vuelta=(vuelta+i+1)%ORDEN.length;const a=[q.ok,...q.no];const peso=t=>{const m=t.match(/\d+/);return m?(+m[0]<100?1900+ +m[0]:+m[0]):0};return{...q,ops:q.ord?a.sort((x,y)=>peso(x)-peso(y)):revuelve(a,r)}}}return{q:`¿Sumas a ${b.nombre} a tu colección?`,ok:'¡Claro que sí!',no:['Obvio','Por supuesto'],ops:['¡Claro que sí!','Obvio','Por supuesto'],todo:1}};
/* ---------- ventanas ---------- */
const abre=(h,an)=>{dl.classList.toggle('an',!!an);dl.innerHTML=h;api.fotos(dl);suelta();if(!dl.open)dl.showModal();dl.scrollTop=0};
const cierra=()=>{if(dl.open)dl.close()};dl.addEventListener('close',()=>{suelta();cv.focus({preventScroll:true})});
const foto=(b,x='')=>`<span class="jfo ${x}">${api.img(b,b.nombre)}</span>`;
let P=null;
const abreCaja=o=>{const q=quedan(o.n);if(!q.length)return di(porC[o.n].length?'Esta caja ya está vacía. Te llevaste todas sus bandas.':'Esta caja espera bandas nuevas.');
const b=q[(o.van||0)%q.length];P={b,o,p:pregunta(b),fue:0};pinta()};
const pinta=()=>{const{b,p}=P;abre(`${p.sec?'<span class="jfo ch"></span>':foto(b,'ch')}<h3 tabindex="-1" autofocus style="outline:none">${esc(p.q)}</h3>${p.pis?`<p class="pis">${esc(p.pis)}</p>`:''}<div class="ops">${p.ops.map(x=>`<button type="button" data-r="${esc(x)}">${esc(x)}</button>`).join('')}</div><div class="row">${p.todo?'':'<button type="button" class="ghost" data-j="pista">Pedirle ayuda a Echo</button>'}<button type="button" class="ghost" data-j="no">Ahora no</button></div>`)};
dl.addEventListener('click',e=>{const a=e.target.closest('a');if(a){cierra();return}const r=e.target.closest('[data-r]'),j=e.target.closest('[data-j]')?.dataset.j;
if(r&&P)return responde(r.dataset.r);
if(j==='pista'){const b=[...dl.querySelectorAll('[data-r]')].find(x=>!x.disabled&&x.dataset.r!==P.p.ok);if(b)b.disabled=true;e.target.closest('button').remove();son('guau');return}
if(j==='no'||j==='sigue'){cierra();if(j==='sigue')premio()}
if(j==='otra'){P.p=pregunta(P.b);pinta()}
if(j==='borra'){if(e.target.dataset.s){G.d={};G.h={};salva();hud();cierra();di('Listo. Las bandas volvieron a esconderse por el barrio.')}else{e.target.dataset.s=1;e.target.textContent='¿Seguro? Toca otra vez para borrar'}}});
const meta=()=>{const n=mias(),t=L.length;return{n,t,p1:Math.ceil(t/3),p2:Math.ceil(t*2/3)}};
const ropa=()=>{const m=meta();return listo?{p:m.n>=m.p1?1:0,g:m.n>=m.p2?1:0}:{}};
let antes=0;
const responde=r=>{const{b,p,o}=P;if(p.todo||r===p.ok){antes=mias();G.d[b.k]=1;salva();hud();son('gana');fiesta(24);const d=[b.genero,pais(b),b.anios].filter(Boolean).join(' · '),q=quedan(o.n).length;
abre(`${foto(b)}<p class="pis">¡Banda encontrada! Llevas ${mias()} de ${L.length}</p><h3>${esc(b.nombre)}</h3><p>${esc(d)}</p><div class="row"><button type="button" data-j="sigue" autofocus>Seguir jugando</button><a class="btn ghost" href="#${api.route(b.nombre)}">Leer su ficha</a></div>${q?`<p style="margin:14px auto 0">En esta caja ${q===1?'queda 1 banda':`quedan ${q} bandas`}.</p>`:''}`)}
else{o.van=(o.van||0)+1;son('casi');abre(`${foto(b,'ch')}<h3>¡Casi!</h3><p>Era <b>${esc(p.ok)}</b>.${p.sec?'':` Ya sabes un poco más de ${esc(b.nombre)}.`}</p><p>No pasa nada: la banda sigue en la caja.</p><div class="row"><button type="button" data-j="otra" autofocus>Probar con otra pregunta</button><button type="button" class="ghost" data-j="no">Volver al barrio</button></div>`)}};
const premio=()=>{const m=meta();if(antes<m.p1&&m.n>=m.p1){fiesta(50);son('fin');di('<b>¡Echo se ganó un pañuelo!</b> Mira qué bien le queda.',5000)}else if(antes<m.p2&&m.n>=m.p2&&m.n<m.t){fiesta(50);son('fin');di('<b>¡Echo se ganó unas gafas!</b> Ya es la estrella del barrio.',5000)}
else if(antes<m.t&&m.n>=m.t){fiesta(120);son('fin');abre(`<h3>¡Completaste Reggae y ska!</h3><p>Echo encontró las ${m.t} bandas del barrio. La calle entera está de fiesta.</p><p>El próximo barrio está en camino.</p><div class="row"><button type="button" data-j="no" autofocus>Ver la fiesta</button></div>`)}antes=m.n};
$('#jest').onclick=()=>{if(!listo)return;const m=meta(),h=Object.keys(G.h).length;abre(`<h3>Mis bandas: ${m.n} de ${m.t}</h3><p>${m.n===m.t?'¡La colección está completa!':m.n?'Toca uno para leer su ficha.':'Todavía no tienes bandas. Olfatea las cajas que brillan.'} Huesos: ${h} de ${HUE.length}.</p><ul class="jes">${[...L].sort((a,b)=>!!G.d[b.k]-!!G.d[a.k]||a.nombre.localeCompare(b.nombre,'es')).map(b=>G.d[b.k]?`<li><a href="#${api.route(b.nombre)}">${foto(b)}${esc(b.nombre)}</a></li>`:'<li><span class="no"><span class="jfo"></span>Por descubrir</span></li>').join('')}</ul><div class="row"><button type="button" data-j="no" autofocus>Volver al juego</button>${m.n||h?'<button type="button" class="ghost" data-j="borra">Empezar de nuevo</button>':''}</div>`,1)};
$('#json').onclick=()=>{G.s=G.s?0:1;salva();hud();if(G.s){audio();son('guau')}cv.focus({preventScroll:true})};
/* ---------- mensajes ---------- */
let tdi=0;const di=(t,ms=4200)=>{const e=$('#jdice');e.innerHTML=t;e.hidden=false;clearTimeout(tdi);tdi=setTimeout(()=>e.hidden=true,ms)};
/* ---------- sonido: todo inventado aquí, apagado hasta que lo enciendas ---------- */
let AC=null,sig=0,paso=0;const audio=()=>{try{AC||=new(window.AudioContext||window.webkitAudioContext)();AC.resume();sig=AC.currentTime+.1}catch{}};
const tono=(f,t,d,v=.05,ti='square',f2)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ti;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02)};
const son=k=>{if(!G.s||!AC)return;const t=AC.currentTime+.01;if(k==='guau'){tono(520,t,.09,.09,'sawtooth',240);tono(460,t+.13,.1,.09,'sawtooth',200)}if(k==='salta')tono(260,t,.12,.04,'square',520);if(k==='hueso'){tono(880,t,.08);tono(1320,t+.07,.12)}if(k==='casi'){tono(392,t,.14,.05,'triangle');tono(349,t+.14,.2,.05,'triangle')}if(k==='gana')[523,659,784,1047].forEach((f,i)=>tono(f,t+i*.08,.16));if(k==='fin')[523,523,659,784,659,784,1047].forEach((f,i)=>tono(f,t+i*.11,.2));if(k==='puerta')tono(180,t,.16,.06,'triangle',90)};
const nota=n=>440*2**((n-69)/12),AC4=[[57,60,64],[62,65,69],[55,59,62],[57,60,64]],BAJ=[[45,0,0,52,0,45,0,0],[50,0,0,57,0,53,0,50],[43,0,0,50,0,47,0,43],[45,0,52,0,48,0,47,0]];
const musica=()=>{if(!G.s||!AC||!viva)return;const d=.205;if(sig<AC.currentTime)sig=AC.currentTime+.05;while(sig<AC.currentTime+.25){const k=Math.floor(paso/8)%4,i=paso%8;if(i%2&&i!==0&&(i===1||i===3||i===5||i===7)&&i%4===2||i===2||i===6)AC4[k].forEach(n=>tono(nota(n+12),sig,.09,.018));const b=BAJ[k][i];if(b)tono(nota(b),sig,.3,.075,'triangle');if(i===4)tono(150,sig,.14,.11,'sine',48);if(i%2===0)tono(6200,sig,.025,.006);sig+=i%2?d*.88:d*1.12;paso++}};
/* ---------- los lugares ---------- */
const HUE=[['c',118,100],['c',470,92],['c',800,96],['t',210,98],['b',60,98],['g',250,98]];
const Z={
c:{w:1400,n:'',o:[{t:'n',x:86,f:'coco',l:'<b>Don Coco:</b> ¡Hola, Echo! Las bandas se perdieron por todo el barrio. Olfatea las cajas que brillan.'},{t:'p',x:326,a:'t'},{t:'k',x:496,n:0},{t:'p',x:706,a:'b'},{t:'k',x:884,n:1},{t:'p',x:1146,a:'g'},{t:'f',x:1322}]},
t:{w:330,v:326,o:[{t:'s',x:34},{t:'k',x:112,n:2},{t:'k',x:172,n:3},{t:'k',x:232,n:4},{t:'n',x:286,f:'lina',l:'<b>Lina:</b> Aquí todo huele a vinilo. Revisa las cajas con confianza, que Echo es de la casa.'}]},
b:{w:330,v:706,o:[{t:'s',x:34},{t:'k',x:98,n:5},{t:'n',x:156,f:'bruno',l:'<b>Bruno:</b> Estamos ensayando. Cuando Echo mueve la cola, todos entramos a tiempo.'},{t:'k',x:220,n:6},{t:'k',x:292,n:7}]},
g:{w:330,v:1146,o:[{t:'s',x:34},{t:'k',x:120,n:8},{t:'n',x:182,f:'tavo',l:'<b>Tavo:</b> Muchas bandas empezaron en un garaje como este, con más ganas que equipo.'},{t:'k',x:266,n:9}]}};
let z='c',ex=40,ey=0,vy=0,dir=1,cam=0,des=null,quiere=null,T=0,ladra=0,tr=0,va=null;const tec={};
const suelta=()=>{for(const k in tec)tec[k]=0;des=null;quiere=null};
/* ---------- dibujo de fondos ---------- */
const capa={};
const cielo=()=>{const e=lienzo(V,112),g=e.getContext('2d'),F=['#0b0f33','#131347','#20185a','#33206b','#4d2a78','#70357d','#9a4479','#c95d70','#ec8360','#ffb15e'];const h=112/F.length;F.forEach((f,i)=>{R(g,0,i*h,V,h+1,f);if(i)for(let x=0;x<V;x+=2){R(g,x+(i%2),Math.round(i*h)-1,1,1,f);if(x%4===0)R(g,x,Math.round(i*h)-3,1,1,f)}});return e};
const lomas=()=>{const w=900,e=lienzo(w,50),g=e.getContext('2d'),r=azar(5);[['#3a2560',34,13,.011],['#27194d',42,11,.019]].forEach(([f,b,a,q],k)=>{for(let x=0;x<w;x++){const y=b-Math.abs(Math.sin(x*q+k*2))*a*2-Math.sin(x*q*3.1)*2;R(g,x,y,1,50,f)}});for(let i=0;i<70;i++)R(g,r()*w,38+r()*11,1,1,r()<.5?'#ffd27a':'#ff9f6a');return e};
const palmera=(g,x,b,a,inc,osc)=>{const t=osc?'#1a1433':'#5a3a2a',t2=osc?'#1a1433':'#7c5238';for(let i=0;i<a;i++){const X=x+Math.round(inc*(i/a)**2);R(g,X,b-i,i<a*.3?4:3,1,i%4?t:t2)}const cx=x+inc+1,cy=b-a;[[-1,-.1],[-1,.5],[-.7,-.7],[1,-.1],[1,.5],[.7,-.7],[0,-1]].forEach(([dx,dy],k)=>{for(let i=0;i<20;i++){const X=cx+dx*i,Y=cy+dy*i*.6+i*i*.035;const f=osc?'#1a1433':k%2?'#1f7a4c':'#2f9a5a';R(g,X,Y,2,2,f);if(!osc&&i>3)R(g,X,Y+2,1,Math.max(1,4-Math.abs(i-10)*.3),'#196340')}});if(!osc){disco(g,cx-2,cy+3,2,'#6b4026');disco(g,cx+3,cy+3,2,'#5a341e')}};
const focos=(g,x0,x1,y,hunde)=>{const n=Math.round((x1-x0)/11);for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,Y=y+Math.sin(t*Math.PI)*hunde;if(i<n){const u=(i+1)/n;for(let k=0;k<11;k++){const v=t+(u-t)*k/11;R(g,x0+(x1-x0)*v,y+Math.sin(v*Math.PI)*hunde,1,1,'#1a1030')}}LUZ.push([x|0,(Y|0)+1,i%3])}};
let LUZ=[];
const tablas=(g,x,y,w,h,a,b,p=7)=>{R(g,x,y,w,h,a);for(let i=y;i<y+h;i+=p)R(g,x,i,w,1,b)};
const ventana=(g,x,y,w,h)=>{R(g,x-2,y-2,w+4,h+4,'#3a2030');R(g,x,y,w,h,'#ffd98a');R(g,x,y,w,h/3,'#ffe9b0');R(g,x+w/2-1,y,2,h,'#3a2030')};
const puerta=(g,x,y,w,h,f)=>{R(g,x-w/2-3,y-h-3,w+6,h+3,'#2a1626');R(g,x-w/2,y-h,w,h,f);R(g,x-w/2+3,y-h+4,w-6,h*.4,'#ffdf94');R(g,x+w/2-5,y-h*.45,2,2,'#ffd23f');R(g,x-w/2-4,y,w+8,2,'#8a7a8a')};
const calle=()=>{const w=Z.c.w,e=lienzo(w,H),g=e.getContext('2d'),r=azar(11),S=138;LUZ=[];
/* arena, acera y calle */R(g,0,S-8,w,10,'#d79a62');for(let i=0;i<900;i++)R(g,r()*w,S-8+r()*9,1,1,r()<.5?'#e9b57a':'#b97d4e');R(g,0,S,w,26,'#6a5a7c');R(g,0,S,w,2,'#9787a8');for(let x=0;x<w;x+=26)R(g,x,S+2,1,24,'#54476a');for(let i=0;i<500;i++)R(g,r()*w,S+3+r()*22,1,1,r()<.5?'#786890':'#5d4f72');R(g,0,S+26,w,3,'#3d3354');R(g,0,S+29,w,H,'#2a2440');for(let x=10;x<w;x+=46)R(g,x,S+35,22,2,'#d8b45a');
[[200,58,8],[222,46,-7],[452,62,9],[540,50,-8],[828,60,-9],[940,66,10],[1010,48,-6],[1262,60,8]].forEach(([x,a,i])=>palmera(g,x,S-2,a,i));
/* puesto de cocos */R(g,54,108,3,30,'#6b4026');R(g,117,108,3,30,'#6b4026');for(let i=0;i<7;i++){R(g,46+i*2,106-i*3,80-i*4,3,i%2?'#c99a4a':'#b5833a');for(let k=0;k<9-i;k++)R(g,48+i*2+k*9,109-i*3,2,2,'#8a6128')}tablas(g,54,122,66,16,'#a0623a','#7a4526',5);['#7a4a2a','#8a5632','#6b4026'].forEach((f,i)=>disco(g,104+i*5-3,118+(i%2),3,f));R(g,99,112,1,4,'#ff6b9a');
/* tienda de discos */const X=262;R(g,X,58,136,80,'#c9503f');tablas(g,X,58,136,80,'#c9503f','#b04234',8);R(g,X-4,52,144,7,'#7a2430');R(g,X+14,62,108,16,'#1a1030');R(g,X+15,63,106,14,'#241640');letras(g,'DISCOS',X+33,65,'#ffd23f',3);R(g,X,82,136,0,'#000');for(let i=0;i<17;i++){R(g,X+i*8,82,8,7,i%2?'#fff2d8':'#2fa84f');R(g,X+i*8+1,89,6,1,i%2?'#d8c8a8':'#1f7a3a')}ventana(g,X+10,98,34,26);disco(g,X+20,112,8,'#101018');disco(g,X+20,112,2,'#e0393e');disco(g,X+35,114,7,'#101018');disco(g,X+35,114,2,'#ffd23f');ventana(g,X+92,98,34,26);['#e0393e','#ffd23f','#2fa84f','#4aa8ff','#ff8fd0'].forEach((f,i)=>R(g,X+95+i*6,106,5,18,f));puerta(g,326,138,24,40,'#2f6fa8');
/* fogata */R(g,566,136,18,3,'#5a3a2a');R(g,569,134,12,2,'#7c5238');
/* bar con parlantes */const Y=618;tablas(g,Y,64,176,74,'#2f8f86','#257468',8);for(let i=0;i<8;i++)R(g,Y-8+i*2,62-i*3,192-i*4,3,i%2?'#c99a4a':'#b5833a');R(g,Y+45,46,86,17,'#1a1030');R(g,Y+46,47,84,15,'#2a1648');letras(g,'LA OLA',Y+50,50,'#6fe3ff',2);letras(g,'BAR',Y+103,50,'#ff8fd0',2);ventana(g,Y+46,92,24,22);ventana(g,Y+108,92,24,22);puerta(g,706,138,24,40,'#e0933a');
[[Y+6],[Y+142]].forEach(([x])=>{R(g,x,72,30,66,'#17121f');R(g,x+1,73,28,64,'#2a2236');R(g,x+2,104,26,1,'#17121f')});
/* combi */R(g,956,104,74,26,'#3fae6a');R(g,956,116,74,7,'#ffd23f');R(g,956,123,74,7,'#e0393e');R(g,960,98,66,8,'#eafff0');[962,980,998,1014].forEach(x=>R(g,x,106,12,9,'#9fe3ff'));R(g,1030,112,4,16,'#c9c0d0');[970,1014].forEach(x=>{disco(g,x,132,6,'#14101c');disco(g,x,132,3,'#b0a8ba')});R(g,960,93,50,3,'#ffb454');R(g,966,90,40,3,'#ff6b9a');
/* garaje */const W=1072;tablas(g,W,66,148,72,'#8a6fb0','#745a98',9);R(g,W-4,60,156,7,'#4a3568');for(let i=0;i<8;i++)R(g,W+18+i*14,54-(i%2),14,7,'#4a3568');R(g,W+30,70,88,14,'#1a1030');letras(g,'GARAJE',W+39,72,'#9dff9a',3-1);letras(g,'ENSAYO',W+91,74,'#ffd27a',1);R(g,W+34,92,80,46,'#3a2a50');for(let i=0;i<8;i++)R(g,W+36,94+i*5,76,3,i<6?'#5b4679':'#ffdf94');puerta(g,1146,138,26,38,'#c9503f');R(g,W+10,112,16,26,'#4a5a3a');R(g,W+10,110,16,3,'#5f7549');R(g,W+124,118,18,20,'#7a4a2a');R(g,W+128,106,2,12,'#2f9a5a');R(g,W+133,102,2,16,'#2f9a5a');
/* límite del barrio */R(g,1298,92,4,46,'#5a3a2a');R(g,1346,92,4,46,'#5a3a2a');R(g,1290,84,68,20,'#1a1030');R(g,1291,85,66,18,'#3a2a50');letras(g,'PROXIMO',1311,89,'#ffd27a');R(g,1320,87,1,1,'#ffd27a');letras(g,'BARRIO',1313,96,'#6fe3a4');for(let i=0;i<5;i++)R(g,1302+i*9,118,5,20,i%2?'#e0393e':'#fff2d8');R(g,1302,122,44,3,'#8a7a8a');
focos(g,10,140,70,9);focos(g,398,618,62,20);focos(g,794,956,60,18);focos(g,1030,1072,66,5);focos(g,1220,1300,68,9);return e};
const palosM=(g,w,a,b)=>{R(g,0,0,w,H,a);for(let x=0;x<w;x+=16)R(g,x,0,1,138,b);R(g,0,132,w,6,b)};
const pisoM=(g,w,a,b)=>{R(g,0,138,w,H,a);for(let y=138;y<H;y+=9){R(g,0,y,w,1,b);for(let x=(y%2)*20;x<w;x+=44)R(g,x,y,1,9,b)}};
const salida=g=>{R(g,20,92,28,46,'#2a1626');R(g,23,95,22,43,'#20185a');R(g,23,118,22,20,'#c95d70');R(g,23,126,22,12,'#6a5a7c');disco(g,36,104,2,'#fff2d8');letras(g,'CALLE',24,84,'#6fe3a4')};
const cuarto=k=>{const w=Math.max(V,330),e=lienzo(w,H),g=e.getContext('2d'),r=azar(k.charCodeAt(0));LUZ=[];
if(k==='t'){palosM(g,w,'#7a2f3a','#652531');pisoM(g,w,'#a0683c','#835230');for(let f=0;f<3;f++){for(let s=0;s*124+62<w-20;s++){const x=62+s*124;R(g,x,34+f*24,108,3,'#3a1a16');let q=x+2;while(q<x+104){const a=2+Math.floor(r()*3);R(g,q,16+f*24+Math.floor(r()*3),a,19,['#e0393e','#ffd23f','#2fa84f','#4aa8ff','#ff8fd0','#fff2d8','#b99bff','#ff9a4a'][Math.floor(r()*8)]);q+=a+1}}}R(g,262,112,54,26,'#4a2418');R(g,258,108,62,5,'#8a5632');R(g,300,98,14,10,'#2a2236');R(g,302,100,10,4,'#9dff9a')}
if(k==='b'){palosM(g,w,'#1f5f66','#184c54');pisoM(g,w,'#6b4a7a','#583b66');R(g,112,128,206,10,'#4a2a1a');R(g,112,126,206,3,'#8a5632');for(let i=0;i<8;i++)R(g,56+i*6,52,4,10+(i%3)*2,['#e0393e','#ffd23f','#2fa84f','#6fe3ff'][i%4]);R(g,54,65,50,3,'#8a5632');
/* batería */R(g,178,118,16,10,'#e0393e');disco(g,186,116,8,'#e8e0f0');disco(g,186,116,6,'#c9503f');R(g,198,110,12,7,'#ffd23f');R(g,166,104,14,2,'#ffd27a');R(g,172,106,1,20,'#c9c0d0');R(g,198,100,14,2,'#ffd27a');R(g,205,102,1,8,'#c9c0d0');[[120],[w>350?w-60:0]].filter(x=>x[0]).forEach(([x])=>{R(g,x,74,24,52,'#17121f');R(g,x+1,75,22,50,'#2a2236')});letras(g,'HOY ENSAYO',150,30,'#ffd23f',2);focos(g,50,w-10,14,14)}
if(k==='g'){R(g,0,0,w,H,'#5b5470');for(let y=0;y<138;y+=10)for(let x=(y/10%2)*10;x<w;x+=20){R(g,x,y,20,1,'#4b455e');R(g,x,y,1,10,'#4b455e')}R(g,0,138,w,H,'#48425a');for(let i=0;i<300;i++)R(g,r()*w,139+r()*40,1,1,r()<.5?'#554e69':'#3b364b');
/* sofá, amplificador, guitarra, llanta, afiches */R(g,204,112,48,26,'#2f6fa8');R(g,200,118,6,20,'#245a8a');R(g,250,118,6,20,'#245a8a');R(g,206,122,44,7,'#4a8fc9');R(g,76,112,26,26,'#17121f');R(g,78,119,22,17,'#3a3148');for(let i=0;i<5;i++)R(g,80+i*4,114,2,2,'#ffd27a');R(g,148,78,2,34,'#7a4a2a');disco(g,149,117,6,'#e0933a');disco(g,149,126,8,'#e0933a');disco(g,149,120,2,'#3a1a16');R(g,147,72,4,6,'#3a1a16');disco(g,306,128,10,'#14101c');disco(g,306,128,5,'#5b5470');[[64,40,'#e0393e','#ffd23f'],[100,36,'#2fa84f','#fff2d8'],[226,44,'#6fe3ff','#241640']].forEach(([x,y,a,b])=>{R(g,x,y,24,32,a);disco(g,x+12,y+13,8,b);R(g,x+4,y+25,16,2,b)});letras(g,'UNO DOS TRES',138,30,'#9dff9a',1)}
if(k!=='b')focos(g,54,w-6,6,k==='g'?8:3);salida(g);return e};
const fondo=()=>{for(const k in capa)delete capa[k];capa.cielo=cielo();capa.lomas=lomas();for(const k in Z){capa[k]=k==='c'?calle():cuarto(k);capa[k].luz=LUZ;Z[k].W=capa[k].width}};
/* ---------- gente ---------- */
const GE={coco:['#8a5632','#d8d0e0','#ffd23f','#e0c080'],lina:['#c98a5a','#2a1626','#b99bff',0],bruno:['#6b4026','#1a1030','#e0393e',0],tavo:['#e0a878','#7a3a1a','#2fa84f','#2f6fa8']};
const gente=(g,x,y,f,t)=>{const[p,h,r,s]=GE[f],b=Math.sin(t*3+x)>.3?1:0;x-=6;y-=32;R(g,x+2,y+24,3,8,'#2a2440');R(g,x+7,y+24,3,8,'#2a2440');R(g,x+1,y+13+b,10,12-b,r);R(g,x-1,y+14+b,2,8,p);R(g,x+11,y+14+b,2,8,p);R(g,x+2,y+4+b,8,9,p);R(g,x+1,y+2+b,10,4,h);R(g,x+1,y+5+b,2,f==='lina'?9:3,h);if(f==='lina')R(g,x+9,y+5+b,2,9,h);R(g,x+4,y+8+b,1,2,'#150b07');R(g,x+7,y+8+b,1,2,'#150b07');R(g,x+5,y+11+b,2,1,'#b5484e');if(s){R(g,x-1,y+3+b,14,2,s);R(g,x+2,y-1+b,8,4,s)}if(f==='bruno'){R(g,x+3,y+17+b,10,5,'#e0933a');R(g,x+12,y+14+b,10,2,'#5a341e')}};
/* ---------- chispas ---------- */
let CH=[];const fiesta=n=>{for(let i=0;i<n&&!calmado;i++)CH.push({x:ex,y:SUELO-20,a:(Math.random()-.5)*2.6,b:-1-Math.random()*2.4,v:50+Math.random()*50,f:['#ffd23f','#e0393e','#2fa84f','#6fe3ff','#ff8fd0'][i%5]})};
/* ---------- jugar ---------- */
const AN=()=>Z[z].W||Z[z].w;
const cerca=()=>{let m=null,d0=20;for(const o of Z[z].o){const d=Math.abs(o.x-ex);if(d<d0){d0=d;m=o}}return m};
const entra=(a,x)=>{if(tr)return;va=[a,x];tr=1;son('puerta');suelta()};
const usa=o=>{if(!o){ladra=26;son('guau');return}dir=Math.abs(o.x-ex)>3?Math.sign(o.x-ex):dir;if(o.t==='k'){ladra=14;son('guau');if(!listo)return di('Las bandas vienen en camino. Dame un segundo.');abreCaja(o)}if(o.t==='n'){di(o.l,6000)}if(o.t==='p')entra(o.a,52);if(o.t==='s')entra('c',Z[z].v);if(o.t==='f')di(mias()>=L.length&&listo?'¡Barrio completo! Del otro lado ya están pintando el siguiente.':'El próximo barrio todavía está en construcción. Primero, las bandas de aquí.')};
const salta=()=>{if(ey===0){vy=-3.5;son('salta')}};
const actua=()=>{if(dl.open||tr)return;usa(cerca())};
const KT={ArrowLeft:'iz',ArrowRight:'de',a:'iz',d:'de',A:'iz',D:'de'};
const baja=e=>{if(!viva||dl.open||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName))return;const enBoton=document.activeElement?.closest?.('button,a');
if(KT[e.key]){tec[KT[e.key]]=1;des=null;quiere=null;e.preventDefault()}else if(e.key==='ArrowUp'||e.key==='w'||e.key==='W'){e.preventDefault();if(!e.repeat)salta()}else if((e.key===' '||e.key==='Enter')&&!enBoton){e.preventDefault();if(!e.repeat)actua()}else if(e.key==='ArrowDown'&&document.activeElement===cv)e.preventDefault()};
addEventListener('keydown',baja);addEventListener('keyup',e=>{if(KT[e.key])tec[KT[e.key]]=0});addEventListener('blur',suelta);
cv.addEventListener('click',e=>{if(tr)return;const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*V+cam,y=(e.clientY-b.top)/b.height*H;let o=null,m=22;for(const q of Z[z].o){const d=Math.abs(q.x-x);if(d<m&&y>70){m=d;o=q}}if(Math.abs(x-ex)<12&&y>120&&!(o&&o===cerca())){actua();return}des=o?o.x+(o.t==='p'||o.t==='s'||o.t==='f'?0:(ex<o.x?-14:14)):Math.max(14,Math.min(AN()-14,x));quiere=o;if(Math.abs(des-ex)<3&&o){des=null;quiere=null;usa(o)}});
$('#jman').querySelectorAll('button').forEach(b=>{const t=b.dataset.t;b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}if(t==='sa')salta();else if(t==='ac')actua();else{tec[t]=1;des=null;quiere=null}});['pointerup','pointercancel','lostpointercapture'].forEach(k=>b.addEventListener(k,()=>{if(t==='iz'||t==='de')tec[t]=0}));b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('click',e=>{if(e.detail===0){if(t==='sa')salta();else if(t==='ac')actua();else{des=Math.max(14,Math.min(AN()-14,ex+(t==='iz'?-50:50)))}}})});
let and=0,anda=0;
const avanza=()=>{T+=1/60;if(ladra)ladra--;if(tr){tr+=1;if(tr===16&&va){[z,ex]=va;va=null;dir=1;CH=[];cam=ex-V/2}if(tr>32)tr=0;return}
let v=(tec.de?1:0)-(tec.iz?1:0);if(des!==null){const d=des-ex;if(Math.abs(d)<1.5){ex=des;des=null;const q=quiere;quiere=null;if(q){usa(q);return}}else v=Math.sign(d)}if(dl.open)v=0;
if(v){dir=v;ex=Math.max(14,Math.min(AN()-14,ex+v*1.35));and+=.16}anda=v;
if(vy||ey<0){vy+=.2;ey+=vy;if(ey>=0){ey=0;vy=0}}
HUE.forEach(([q,x,y],i)=>{if(q===z&&!G.h[i]&&Math.abs(x-ex)<13&&Math.abs(y+6-(SUELO-26+ey))<15){G.h[i]=1;salva();son('hueso');fiesta(14);const n=Object.keys(G.h).length;di(n===HUE.length?'<b>¡Todos los huesos!</b> Echo no puede estar más contento.':`¡Un hueso! Echo lleva ${n} de ${HUE.length}.`)}});
CH=CH.filter(q=>{q.x+=q.a;q.y+=q.b;q.b+=.07;return--q.v>0});
cam+=(Math.max(0,Math.min(Math.max(0,AN()-V),ex-V/2+dir*18))-cam)*.09};
const dibuja=()=>{const t=calmado?0:T,C=Math.round(Math.max(0,Math.min(Math.max(0,AN()-V),cam)));
if(z==='c'){c.drawImage(capa.cielo,0,0);const r=azar(3);for(let i=0;i<46;i++){const x=r()*V|0,y=r()*66|0,q=r();if(Math.sin(t*2+q*20)>-.55)R(c,x,y,1,1,q<.3?'#ffe9b0':'#ffffff')}
const lx=Math.round(V*.76-C*.03);disco(c,lx,30,11,'#fff2d0');disco(c,lx-4,27,2,'#ecd9a8');disco(c,lx+4,33,3,'#ecd9a8');
c.drawImage(capa.lomas,-Math.round(C*.12),62);R(c,0,108,V,30,'#2b2a6b');for(let i=0;i<9;i++){const y=109+i*3;R(c,0,y,V,1,i<2?'#8a4a86':'#37388a')}for(let i=0;i<40;i++){const y=110+(i*7)%26,x=((i*53+Math.round(t*(4+i%3)*2)-Math.round(C*.3))%(V+20)+V+20)%(V+20)-10;R(c,x,y,5+i%5,1,'#4f55b0')}for(let i=0;i<9;i++){const a=2+i*.9+Math.sin(t*3+i)*2;R(c,lx-a,110+i*3,a*2,1,i%2?'#ffe2a8':'#e9a886')}}
else R(c,0,0,V,H,'#0a0d24');
c.drawImage(capa[z],-C,0);
/* bombillos */capa[z].luz.forEach(([x,y,k],i)=>{x-=C;if(x<-3||x>V+3)return;const on=listo&&mias()>=L.length?Math.sin(t*8+i)>0:Math.sin(t*1.6+i*1.7)>-.8;R(c,x-1,y,2,3,on?['#5cf08a','#ffe14d','#ff5a5f'][k]:'#4a3a58');if(on){c.globalAlpha=.18;R(c,x-3,y-2,6,7,['#5cf08a','#ffe14d','#ff5a5f'][k]);c.globalAlpha=1}});
/* parlantes que laten */const late=Math.sin(t*7.3)>.55?1:0,par=(x,y,a,b)=>{disco(c,x-C,y,a,'#0d0a14');disco(c,x-C,y,a-2+late,'#4a3f5e');disco(c,x-C,y,b,'#9a8ab0')};if(z==='c')[639,775].forEach(x=>{par(x,88,10,3);par(x,121,12,4)});if(z==='b'){par(132,86,7,2);par(132,110,9,3);if(Z.b.W>350){const x=Z.b.W-48;par(x,86,7,2);par(x,110,9,3)}}
if(z==='c'){for(let i=0;i<7;i++){const a=5+Math.sin(t*9+i*2)*3;R(c,570+i*1.5-C,135-a,2,a,i%2?'#ffd23f':'#ff7a3a')}c.globalAlpha=.12+.04*Math.sin(t*9);disco(c,575-C,130,22,'#ffb454');c.globalAlpha=1}
if(z==='b'||z==='c'){const x0=z==='b'?156:706;if(z==='b')for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;c.globalAlpha=1-q;const X=x0+10+i*9-C+Math.sin(q*9)*3,Y=100-q*46;R(c,X,Y,1,7,'#ffe14d');R(c,X-2,Y+6,3,2,'#ffe14d');c.globalAlpha=1}}
/* huesos */HUE.forEach(([q,x,y],i)=>{if(q!==z||G.h[i])return;const Y=y+Math.round(Math.sin(t*3+i)*2);R(c,x-4-C,Y+1,9,3,'#fff6e0');[[-6,-1],[-6,3],[4,-1],[4,3]].forEach(([a,b])=>R(c,x+a-C,Y+b,3,3,'#fff6e0'))});
/* cajas y gente */const ce=!dl.open&&!tr?cerca():null;
Z[z].o.forEach(o=>{const x=o.x-C;if(x<-40||x>V+40)return;if(o.t==='n')gente(c,x,o.f==='coco'?139:z==='b'?127:139,o.f,t);
if(o.t==='k'){const q=quedan(o.n).length,y=150;R(c,x-13,y-15,26,16,'#3a1a16');R(c,x-12,y-14,24,14,'#b5833a');R(c,x-12,y-10,24,1,'#8a5f28');R(c,x-12,y-5,24,1,'#8a5f28');R(c,x-5,y-10,10,5,'#5a341e');for(let i=0;i<Math.min(q,5);i++){R(c,x-10+i*4,y-20+(i%2),4,7,['#e0393e','#ffd23f','#2fa84f','#6fe3ff','#ff8fd0'][(i+o.n)%5]);R(c,x-10+i*4,y-20+(i%2),1,7,'#14101c')}
if(q){const k=Math.sin(t*4+o.n);c.globalAlpha=.16+.08*k;disco(c,x,y-14,18,'#ffe14d');c.globalAlpha=1;const s=(a,b)=>{R(c,x+a,y+b-1,1,3,'#fff6c0');R(c,x+a-1,y+b,3,1,'#fff6c0')};if(k>0)s(-14,-24);else s(14,-20);if(k>.5)s(6,-30)}}
if(o===ce){const Y=(o.t==='p'||o.t==='s'||o.t==='f'?84:o.t==='n'?(z==='b'?80:92):118)+Math.round(Math.sin(t*5)*1.5);R(c,x-5,Y,11,3,'#fff');R(c,x-3,Y+3,7,2,'#fff');R(c,x-1,Y+5,3,2,'#fff')}});
/* Echo */const q=ropa(),f=ey<0?'s':anda?'a'+(Math.floor(and)%4):Math.sin(t*6)>0?'q0':'q1',e=echo(f,{...q,b:ladra>4?1:0}),x=Math.round(ex-C),y=SUELO-33+Math.round(ey);c.globalAlpha=.35;R(c,x-12,SUELO-1,24,2,'#0a0614');R(c,x-9,SUELO+1,18,1,'#0a0614');c.globalAlpha=1;c.save();c.translate(x,y);if(dir<0)c.scale(-1,1);c.drawImage(e,-18,0);c.restore();
if(ladra>4){const X=x+(dir>0?18:-46),Y=y-12;R(c,X,Y,30,11,'#fff');R(c,X+(dir>0?2:24),Y+11,3,2,'#fff');letras(c,'GUAU!',X+5,Y+3,'#1a1030')}
CH.forEach(q=>R(c,q.x-C,q.y,2,2,q.f));
if(z==='c'&&listo&&mias()>=L.length&&!calmado&&Math.random()<.05){const X=C+Math.random()*V,Y=20+Math.random()*40;for(let i=0;i<18;i++)CH.push({x:X,y:Y,a:Math.cos(i*.35)*1.3,b:Math.sin(i*.35)*1.3-.4,v:36,f:['#ffd23f','#ff5a5f','#5cf08a','#6fe3ff'][i%4]})}
if(tr){const a=tr<16?tr/16:(32-tr)/16,w=Math.ceil(V/2*a);R(c,0,0,w,H,'#0a0614');R(c,V-w,0,w,H,'#0a0614')}};
/* ---------- tamaño y ciclo ---------- */
const mide=()=>{const w=$('#jmarco').clientWidth;if(!w)return;const d=devicePixelRatio||1,alto=Math.max(300,Math.min(innerHeight-(matchMedia('(pointer:coarse)').matches?250:190),w*.62>300?w*.62:380)),e=Math.max(1,Math.floor(alto*d/H))/d,v=Math.ceil(w/e);cv.style.height=H*e+'px';cv.style.width=v*e+'px';if(v!==V||!capa.c){V=v;cv.width=V;cv.height=H;fondo();cam=ex-V/2}};
new ResizeObserver(mide).observe($('#jmarco'));addEventListener('resize',mide);
let viva=false,rq=0,ult=0,ac=0;const ciclo=n=>{rq=viva?requestAnimationFrame(ciclo):0;if(document.hidden||!capa.c){ult=n;return}ac+=Math.min(100,n-ult);ult=n;let k=0;while(ac>=1000/60-.5&&k<6){avanza();ac-=1000/60;k++}if(k){if(ac<0)ac=0;dibuja();musica()}};
const ver=v=>{if(v===viva)return;viva=v;suelta();if(v){mide();ult=performance.now();rq=requestAnimationFrame(ciclo);if(AC)AC.resume();setTimeout(()=>{if(viva&&!dl.open)cv.focus({preventScroll:true})},700);if(!mias())di('Este es <b>Echo</b>. Ayúdalo a encontrar las bandas que se perdieron por el barrio.',6500)}else{cancelAnimationFrame(rq);if(dl.open)dl.close();AC?.suspend()}};
document.addEventListener('pointerdown',()=>{if(G.s&&!AC&&viva)audio()});
hud();reparte();
return{ver,datos:()=>{const a=api.bandas(BARRIO);if(a.length!==L.length||a.some((b,i)=>!L.some(x=>x.nombre===b.nombre&&x.foto===b.foto)))reparte()},_:{okp:()=>P.p.ok,echo,poses:()=>poses,estado:()=>({z,ex,ey,cam,V,mias:mias(),L:L.length,porC:porC.map(x=>x.length)}),pon:(a,x)=>{z=a;ex=x;cam=x-V/2},pregunta,TIPOS,lista:()=>L,G:()=>G,usa,cerca,AN}}};
