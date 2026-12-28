{
const raiz=document.documentElement,$=i=>document.getElementById(i),NS='http://www.w3.org/2000/svg';
// Diagramas. n: etiquetas [es, en, hecho por mi]; p: [x de 0 a 1, fila, ancla]; l: lineas [de, a, punteada]
const D={
 artistica:{es:'La app móvil y el panel llaman a la API; la API usa la pasarela de pago y PostgreSQL; de PostgreSQL sale la cola de trabajos. Son de Esteban la API, PostgreSQL y la cola.',en:'The mobile app and the dashboard call the API; the API uses the payment gateway and PostgreSQL; the job queue comes out of PostgreSQL. The API, PostgreSQL and the queue are by Esteban.',
  n:{app:['App móvil','Mobile app'],panel:['Panel','Dashboard'],api:['API','API',1],pago:['Pasarela de pago','Payment gateway'],db:['PostgreSQL','PostgreSQL',1],cola:['Cola de trabajos','Job queue',1]},
  p:{app:[.2,0],panel:[.8,0],api:[.5,1],pago:[.2,2],db:[.8,2],cola:[.8,3]},l:[['app','api'],['panel','api'],['api','pago'],['api','db'],['db','cola']]},
 utemp:{es:'La solicitud pasa por el token, el rol y el dueño del registro antes de llegar a los servicios, a PostgreSQL y a la calificación. Son de Esteban el dueño, los servicios, PostgreSQL y la calificación.',en:'A request goes through the token, the role and the record owner before the services, PostgreSQL and grading. Owner, services, PostgreSQL and grading are by Esteban.',
  n:{cli:['Cliente','Client'],tok:['Token','Token'],rol:['Rol','Role'],due:['Dueño','Owner',1],serv:['Servicios','Services',1],db:['PostgreSQL','PostgreSQL',1],rev:['Calificación','Grading',1]},
  p:{cli:[.5,0],tok:[.5,1],rol:[.5,2],due:[.5,3],serv:[.5,4],db:[.2,5],rev:[.8,5]},l:[['cli','tok'],['tok','rol'],['rol','due'],['due','serv'],['serv','db'],['serv','rev',1]]},
 kaizen:{es:'Windows, web y consola usan el mismo núcleo: lexer, parser, semántica e intérprete, los cuatro de Esteban.',en:'Windows, web and console use the same core: lexer, parser, semantics and interpreter, all four by Esteban.',
  n:{ide:['Windows','Windows'],web:['Web','Web'],con:['Consola','Console'],lex:['Lexer','Lexer',1],par:['Parser','Parser',1],sem:['Semántica','Semantics',1],int:['Intérprete','Interpreter',1]},
  p:{ide:[.14,0],web:[.5,0],con:[.86,0],lex:[.5,1],par:[.5,2],sem:[.5,3],int:[.5,4]},l:[['ide','lex'],['con','lex'],['web','lex'],['lex','par'],['par','sem'],['sem','int']]}
};
const nodo=(t,a,c)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(c)e.setAttribute('class',c);return e};
const camino=q=>{let s=`M${q[0]}`;for(let i=1;i<q.length-1;i++){const[a,b,c]=[q[i-1],q[i],q[i+1]],u=p=>{const d=Math.hypot(p[0]-b[0],p[1]-b[1]),k=Math.min(7,d/2)/(d||1);return[b[0]+(p[0]-b[0])*k,b[1]+(p[1]-b[1])*k]};s+=`L${u(a)}Q${b} ${u(c)}`}return s+`L${q[q.length-1]}`};
const dibujar=f=>{
  const d=D[f.dataset.f],caja=f.firstElementChild,W=caja.clientWidth;if(!W)return;
  const li=raiz.lang==='en'?1:0,paso=56,H=Math.max(...Object.values(d.p).map(v=>v[1]))*paso+30;
  caja.setAttribute('aria-label',d[raiz.lang]);
  const s=nodo('svg',{width:W,height:H,viewBox:`0 0 ${W} ${H}`,'aria-hidden':'true'}),c={},med=v=>Math.round(v)+.5;caja.replaceChildren(s);
  for(const id in d.n){const mio=d.n[id][2],[x,fila]=d.p[id],g=nodo('g',{'data-n':id}),t=nodo('text',{'text-anchor':'middle',y:fila*paso+18},mio?'mio':'');t.textContent=d.n[id][li];g.append(t);s.append(g);
    const w=t.getComputedTextLength(),cx=Math.min(W-w/2,Math.max(w/2,x*W));t.setAttribute('x',cx);c[id]={cx:med(cx),y:fila*paso+13,mio};
    if(mio)g.append(nodo('path',{d:`M${cx-w/2} ${fila*paso+25}H${cx+w/2}`},'mio'))}
  let k=0;for(const[a,b,punto]of d.l){const A=c[a],B=c[b],mio=A.mio&&B.mio,y0=A.y+19,y1=B.y-13,my=med((y0+y1)/2),q=A.cx===B.cx?[[A.cx,y0],[A.cx,y1]]:[[A.cx,y0],[A.cx,my],[B.cx,my],[B.cx,y1]];
    const g=nodo('g',{'data-a':a,'data-b':b}),l=nodo('path',{d:camino(q),...(punto?{'stroke-dasharray':'2 5'}:mio?{pathLength:1}:{})},(mio?'mio ':'')+(mio?(punto?'punta':'traza'):'')),h=nodo('path',{d:`M${B.cx-4} ${y1-5}L${B.cx} ${y1}L${B.cx+4} ${y1-5}`},mio?'mio punta':'');
    if(mio){l.style.setProperty('--d',k*280+'ms');h.style.setProperty('--d',k*280+380+'ms');k++}
    g.append(l,h);mio?s.append(g):s.prepend(g)}
};
// Grafos. a: disposicion ancha, v: vertical; cada nodo es [columna, fila]
// Lineas: [de, a, lado de salida, lado de llegada, en vino, corrimiento al salir, corrimiento al llegar, altura del quiebre]
const G={
 encargo:{es:'Cotizado pasa a anticipo pagado, en proceso, vista previa, saldo pagado y completado. También puede terminar rechazado o cancelado, o ir a disputa y de ahí a completado o cancelado.',en:'Quoted moves to deposit paid, in progress, preview, balance paid and completed. It can also end rejected or cancelled, or go to dispute and from there to completed or cancelled.',
  n:{cot:['Cotizado','Quoted'],ant:['Anticipo pagado','Deposit paid'],pro:['En proceso','In progress'],vis:['Vista previa','Preview'],sal:['Saldo pagado','Balance paid'],com:['Completado','Completed'],rec:['Rechazado','Rejected'],can:['Cancelado','Cancelled'],dis:['En disputa','In dispute']},g:['rec','can','dis'],
  a:{c:6,paso:132,p:{cot:[0,0],ant:[1,0],pro:[2,0],vis:[3,0],sal:[4,0],com:[5,0],rec:[0,1],can:[2,1],dis:[4,1]},
   l:[['cot','rec','b','t'],['ant','can','b','t',0,0,0,.42],['pro','can','b','t'],['vis','can','b','t',0,-12,0,.42],['vis','dis','b','t',0,12,-16,.42],['sal','dis','b','t',0,8,8],['dis','can','l','r'],['dis','com','r','b'],['cot','ant','r','l',1],['ant','pro','r','l'],['pro','vis','r','l'],['vis','sal','r','l',1],['sal','com','r','l']]},
  v:{x:[.24,.8],paso:72,p:{cot:[0,0],ant:[0,1],pro:[0,2],vis:[0,3],sal:[0,4],com:[0,5],rec:[1,0],can:[1,2],dis:[1,4]},
   l:[['cot','rec','r','l'],['ant','can','r','t'],['pro','can','r','l'],['vis','can','r','b',0,-5,-14],['vis','dis','r','t',0,5,-14],['sal','dis','r','l'],['dis','can','t','b',0,14,14],['dis','com','b','r'],['cot','ant','b','t',1],['ant','pro','b','t'],['pro','vis','b','t'],['vis','sal','b','t',1],['sal','com','b','t']]}},
 modelo:{es:'Curso, tarea, entrega y nota, en ese orden. El usuario se une con el curso que imparte, con su matrícula, con sus entregas y con sus notificaciones.',en:'Course, assignment, submission and grade, in that order. The user is tied to the course they teach, their enrollment, their submissions and their notifications.',
  n:{cur:['Curso','Course'],tar:['Tarea','Assignment'],ent:['Entrega','Submission'],not:['Nota','Grade'],mat:['Matrícula','Enrollment'],usu:['Usuario','User'],avi:['Notificación','Notification']},g:[],
  a:{c:4,paso:112,p:{cur:[0,0],tar:[1,0],ent:[2,0],not:[3,0],mat:[0,1],usu:[1,1],avi:[1,2]},
   l:[['cur','tar','r','l'],['tar','ent','r','l'],['ent','not','r','l'],['cur','mat','b','t',0,-10,-10],['usu','cur','t','b',1,0,14,.5],['usu','mat','l','r',1],['usu','ent','r','b',1],['usu','avi','b','t',1]]},
  v:{x:[.2,.58,.86],paso:64,p:{cur:[0,0],tar:[0,1],ent:[0,2],not:[0,3],mat:[2,1],usu:[1,2],avi:[1,3]},
   l:[['cur','tar','b','t'],['tar','ent','b','t'],['ent','not','b','t'],['cur','mat','r','t'],['usu','cur','t','r',1,0,7],['usu','mat','r','b',1],['usu','ent','l','r',1],['usu','avi','b','t',1]]}},
 arbol:{es:'Árbol de sintaxis: Return, Expression con n, por, y FunctionCall; FunctionCall lleva factorial y Arguments; Arguments lleva otra Expression con n, menos, 1.',en:'Syntax tree: Return, an Expression with n, times and a FunctionCall; the FunctionCall holds factorial and Arguments; Arguments holds another Expression with n, minus, 1.',
  n:{ret:['Return'],ex:['Expression'],n:['n'],por:['*'],fc:['FunctionCall'],fa:['factorial'],ar:['Arguments'],ey:['Expression'],m:['n'],me:['-'],u:['1']},g:['ret','ex','fc','ar','ey'],
  v:{x:[.06,.2,.32,.4,.48,.66,.68,.84,.94],paso:66,p:{ret:[2,0],ex:[2,1],n:[0,2],por:[1,2],fc:[5,2],fa:[3,3],ar:[7,3],ey:[7,4],m:[5,5],me:[7,5],u:[8,5]},
   l:[['ret','ex','b','t'],['ex','n','b','t'],['ex','por','b','t'],['ex','fc','b','t',1],['fc','fa','b','t',1],['fc','ar','b','t',1],['ar','ey','b','t',1],['ey','m','b','t'],['ey','me','b','t'],['ey','u','b','t']]}}
};
const grafo=f=>{
  const d=G[f.dataset.g],caja=f.firstElementChild,W=caja.clientWidth;if(!W)return;
  const li=raiz.lang==='en'?1:0,k=d.a&&W>=860?d.a:d.v,ancho=k===d.a,filas=Math.max(...Object.values(k.p).map(v=>v[1])),H=filas*k.paso+34;
  caja.setAttribute('aria-label',d[raiz.lang]);
  const s=nodo('svg',{width:W,height:H,viewBox:`0 0 ${W} ${H}`,'aria-hidden':'true'}),c={},med=v=>Math.round(v)+.5;caja.replaceChildren(s);
  const ts={};for(const id in k.p){const t=nodo('text',{'text-anchor':'middle'},d.g.includes(id)?'':'mio');t.textContent=d.n[id][li]??d.n[id][0];s.append(t);ts[id]=[t,t.getComputedTextLength()]}
  // En ancho, el aire entre nombres de la fila principal queda parejo
  const xs={};if(ancho){const fila=Object.keys(k.p).filter(i=>k.p[i][1]===0),aire=(W-fila.reduce((a,i)=>a+ts[i][1],0))/(k.c-1);let x=0;for(const i of fila){xs[k.p[i][0]]=x+ts[i][1]/2;x+=ts[i][1]+aire}}
  for(const id in k.p){const[t,w]=ts[id],[col,fila]=k.p[id],q=ancho?xs[col]:k.x[col]*W,cx=Math.min(W-w/2,Math.max(w/2,q)),y=fila*k.paso+14;t.setAttribute('x',cx);t.setAttribute('y',y+5);c[id]={x:cx,y,w}}
  const lado=(o,l,z)=>l==='b'?[med(o.x+z),o.y+16]:l==='t'?[med(o.x+z),o.y-13]:l==='r'?[o.x+o.w/2+9,med(o.y+z)]:[o.x-o.w/2-9,med(o.y+z)];
  let n=0;for(const[a,b,la,lb,vino,za=0,zb=0,q=.5]of k.l){const p=lado(c[a],la,za),r=lado(c[b],lb,zb),va='tb'.includes(la),vb='tb'.includes(lb);
    let pts;if(va&&vb){if(Math.abs(p[0]-r[0])<14)pts=[p,[p[0],r[1]]];else{const y=med(p[1]+(r[1]-p[1])*q);pts=[p,[p[0],y],[r[0],y],r]}}
    else if(!va&&!vb)pts=[p,[r[0],p[1]]];else pts=va?[p,[p[0],r[1]],r]:[p,[r[0],p[1]],r];
    const e=pts[pts.length-1],l=nodo('path',{d:camino(pts),...(vino?{pathLength:1}:{})},vino?'mio traza':''),dx=lb==='l'?-1:lb==='r'?1:0,dy=lb==='t'?-1:lb==='b'?1:0;
    const h=nodo('path',{d:dx?`M${e[0]+5*dx} ${e[1]-4}L${e[0]} ${e[1]}L${e[0]+5*dx} ${e[1]+4}`:`M${e[0]-4} ${e[1]+5*dy}L${e[0]} ${e[1]}L${e[0]+4} ${e[1]+5*dy}`},vino?'mio punta':'');
    if(vino){l.style.setProperty('--d',n*280+'ms');h.style.setProperty('--d',n*280+380+'ms');n++}
    f.dataset.g==='arbol'?s.prepend(l):vino?s.append(l,h):s.prepend(l,h)}
};
const figs=[...document.querySelectorAll('figure[data-f]')],grs=[...document.querySelectorAll('figure[data-g]')],todos=()=>{for(const i of document.images){i.dataset.es??=i.alt;i.alt=i.dataset[raiz.lang]??i.alt}figs.forEach(dibujar);grs.forEach(grafo);const h=document.querySelector('.vista:not([hidden])')||document.body;document.title=h.dataset[raiz.lang==='en'?'titleEn':'titleEs']||document.title};
const ver=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('ya');ver.unobserve(e.target)}},{threshold:.35});
// Idioma: el guardado, o el del navegador. Lo que se esta leyendo no se mueve de lugar
let g;try{g=localStorage.getItem('lang')}catch{}
raiz.lang=g==='es'||g==='en'?g:/^en/i.test(navigator.language)?'en':'es';
$('idioma').onclick=()=>{const m=[...document.querySelectorAll('#sobre p,main article,main li,main .texto p,main figcaption,main section')].find(e=>{const r=e.getBoundingClientRect();return r.height&&r.top>=50&&r.top<innerHeight}),y=m?.getBoundingClientRect().top;
  raiz.lang=raiz.lang==='es'?'en':'es';todos();if(m&&scrollY>200)scrollBy({top:m.getBoundingClientRect().top-y,behavior:'instant'});leer();try{localStorage.setItem('lang',raiz.lang)}catch{}};
// Entre secciones, un corte breve desde el negro
const quieto=matchMedia('(prefers-reduced-motion:reduce)'),menu=$('menu');
menu.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&!quieto.matches&&!document.body.classList.contains('interior')&&document.querySelector(a.hash||'#_'))(document.querySelector('.vista:not([hidden]) main')||document.querySelector('main')).animate([{opacity:0},{opacity:1}],{duration:340,easing:'cubic-bezier(.2,0,0,1)'})});
const enl=[...menu.querySelectorAll('a:not(.yo)')],sec=enl.map(a=>document.getElementById(a.hash.slice(1))),alto=e=>e?e.getBoundingClientRect().top:1e9;
const visible=s=>[...document.querySelectorAll(s)].find(e=>e.getClientRects().length);
const leer=()=>{menu.classList.toggle('fuera',visible('.portada').getBoundingClientRect().bottom<60);let i=-1;
  if(document.body.classList.contains('interior'))i=visible('.decision')?1:-1;else{sec.forEach((s,k)=>{if(alto(s)<=innerHeight*.4)i=k});if(i===1&&alto($('herramientas'))<=innerHeight*.4)i=-1;if(scrollY+innerHeight>=raiz.scrollHeight-4)i=2}
  enl.forEach((a,k)=>k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
// Copiar el correo. Sin JS el boton no aparece y queda el enlace
for(const c of document.querySelectorAll('.copiar')){let q;c.hidden=false;c.onclick=async()=>{const x=c.closest('.fin').querySelector('.correo'),e=x.textContent;
  try{await navigator.clipboard.writeText(e)}catch{const s=getSelection();s.selectAllChildren(x);if(!document.execCommand('copy'))return;s.removeAllRanges()}
  c.classList.add('ok');c.nextElementSibling.textContent=raiz.lang==='en'?'Email copied':'Correo copiado';clearTimeout(q);q=setTimeout(()=>{c.classList.remove('ok');c.nextElementSibling.textContent=''},1600)}}
addEventListener('scroll',leer,{passive:true});
let ancho=0;addEventListener('resize',()=>{if(innerWidth!==ancho){ancho=innerWidth;todos()}leer()});
const listo=()=>{todos();for(const f of [...grs,...document.querySelectorAll('.sesion')])ver.observe(f);leer()};
document.fonts?document.fonts.load('15px "Archivo"').then(listo,listo):listo();
}
