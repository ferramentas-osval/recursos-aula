/* Recursos de aula · motor de páginas */
(function(){
const HID=window.OCULTOS||[], SHOWALL=/[?&]ver=todo\b/.test(location.search);
const isHidden=h=>!SHOWALL&&HID.some(x=>h===x||(x.endsWith('/')&&h.startsWith(x)));
function prune(n){if(n.h)return isHidden(n.h)?null:n;const c=n.c.map(prune).filter(Boolean);return c.length?{n:n.n,c}:null}
const DATA=(window.RECURSOS||[]).map(prune).filter(Boolean), NEW=window.NUEVOS||[], PAGE=window.PAGE||{mode:'home',root:''};
const ROOT=PAGE.root||'';
/* Modo alumnado: con ?alumnado en la dirección no aparece el enlace a «Todos los recursos» */
const ALUM=/[?&]alumnado\b/.test(location.search);
const CATS={
 '01. ESO':{name:'1.º ESO · LCL',icon:'🎒',col:'--c1',desc:'Presentaciones y actividades de Lengua Castellana y Literatura para 1.º de ESO.',
   layout:{
    destacados:[
     {ventana:'01_ESO/1_Y_2/recordatorio_fechas_1eso.html',titulo:'Recordatorio de fechas',sub:'Exámenes, pruebas y plazos de la evaluación · pulsa para verlas',icon:'📅',tipo:'fechas',chip:'📅 Fechas'},
     {h:'01_ESO/1_Y_2/PRESENTACIONES/vocabulario.html',titulo:'Vocabulario y ortografía',sub:'⭐ Repaso de cada semana · se abre en el último; los anteriores, en el desplegable',icon:'🔤',tipo:'horario',grande:true,chip:'⭐ Vocabulario y ortografía'}],
    apartados:[
    {titulo:'Presentaciones temas lengua',icon:'🎞️',archivos:[{titulo:'TEMA 1. LENGUAS DEL MUNDO Y LENGUAS DE ESPAÑA',icon:'🌍',ancho:true,sub:'Presentaciones',labels:['🌍 Lenguas del mundo','🗺️ Lenguas de España'],par:['01_ESO/1_Y_2/PRESENTACIONES/presentacion_lenguas_mundo.html','01_ESO/1_Y_2/PRESENTACIONES/presentacion_lenguas_espana.html']},'01_ESO/1_Y_2/PRESENTACIONES/presentacion_comunicacion.html','01_ESO/1_Y_2/PRESENTACIONES/presentacion_propiedades_textuales_cca.html','01_ESO/1_Y_2/PRESENTACIONES/presentacion_narracion.html','01_ESO/1_Y_2/PRESENTACIONES/presentacion_descripcion.html']},
    {titulo:'Tareas',icon:'✏️',archivos:['01_ESO/1_Y_2/TAREAS/taller_resumen_earhart.html','01_ESO/1_Y_2/TAREAS/taller_resumen_garcia_marquez.html','01_ESO/1_Y_2/TAREAS/reto_comunicacion_1eso.html','01_ESO/1_Y_2/TAREAS/practica_comunicacion_1eso.html','01_ESO/1_Y_2/TAREAS/reto_narracion_resumen_ortografia_1eso.html','01_ESO/1_Y_2/TAREAS/reto_ortografia_1_1eso.html']},
    {titulo:'Ejercicios de ortografía',icon:'✍️',archivos:[{titulo:'Ortografía 1',icon:'🔤',sub:'Presentación + ficha + reglas',labels:[null,null,'📘 Reglas'],par:['01_ESO/1_Y_2/PRESENTACIONES/presentacion_ortografia_1.html','01_ESO/1_Y_2/ACTIVIDADES/ficha_ortografia_1.html','01_ESO/1_Y_2/ACTIVIDADES/reglas_ortograficas_1.html']}]},
    {titulo:'Apuntes y modelos de exámenes',icon:'📒',archivos:['01_ESO/1_Y_2/APUNTES_EXAMENES/apuntes_repaso_primer_examen.html','01_ESO/1_Y_2/MODELOS_EXAMENES/modelo_examen_primer_parcial_1a_evaluacion_1eso.html','01_ESO/1_Y_2/APUNTES_EXAMENES/apuntes_repaso_segundo_examen.html','01_ESO/1_Y_2/MODELOS_EXAMENES/modelo_examen_segundo_parcial_1a_evaluacion_1eso.html']},
    {titulo:'Obras de lectura',icon:'📚',archivos:['01_ESO/1_Y_2/PRESENTACIONES/presentacion_nando_lopez_libro.html','01_ESO/1_Y_2/OBRAS_LECTURA/prueba_lectura_por_que_tiene_que_ser_todo_tan_dificil.html']},
    {titulo:'Esquemas',icon:'🗺️',archivos:['01_ESO/1_Y_2/ESQUEMAS/esquemas_1a_evaluacion_primera_parte_1eso.html','01_ESO/1_Y_2/ESQUEMAS/esquemas_1a_evaluacion_segunda_parte_1eso.html']}],
    quitar:['1º','Presentaciones','Tareas'],evaluacion:'1ª evaluación',
    /* Partes de la evaluación: la primera (ya examinada) lleva la lista cerrada; todo lo nuevo va a la segunda */
    partes:[
     {titulo:'Primera parte',sub:'Primeros exámenes (ya realizados)',icon:'✅',archivos:[
      '01_ESO/1_Y_2/PRESENTACIONES/presentacion_lenguas_mundo.html','01_ESO/1_Y_2/PRESENTACIONES/presentacion_lenguas_espana.html','01_ESO/1_Y_2/PRESENTACIONES/presentacion_comunicacion.html','01_ESO/1_Y_2/PRESENTACIONES/presentacion_propiedades_textuales_cca.html',
      '01_ESO/1_Y_2/TAREAS/taller_resumen_earhart.html','01_ESO/1_Y_2/TAREAS/reto_comunicacion_1eso.html','01_ESO/1_Y_2/TAREAS/practica_comunicacion_1eso.html',
      '01_ESO/1_Y_2/APUNTES_EXAMENES/apuntes_repaso_primer_examen.html','01_ESO/1_Y_2/MODELOS_EXAMENES/modelo_examen_primer_parcial_1a_evaluacion_1eso.html',
      '01_ESO/1_Y_2/PRESENTACIONES/presentacion_nando_lopez_libro.html','01_ESO/1_Y_2/OBRAS_LECTURA/prueba_lectura_por_que_tiene_que_ser_todo_tan_dificil.html',
      '01_ESO/1_Y_2/ESQUEMAS/esquemas_1a_evaluacion_primera_parte_1eso.html']},
     {titulo:'Segunda parte',sub:'Nuevas presentaciones, actividades y modelos de examen',icon:'🆕',resto:true}]}},
 '02. 1º BACH':{name:'1.º Bachillerato · LCL',icon:'📚',col:'--c2',carpeta:'02_BACH/1_BACH',desc:'Lengua Castellana y Literatura I: teoría y actividades de literatura y de lengua (gramática, sintaxis, semántica y ortografía).',
   layout:{
    destacados:[{h:'02_BACH/linea_tiempo_literatura_castellana_bachillerato.html',titulo:'Línea del tiempo de la literatura',sub:'De Grecia y Roma a hoy · lírica, narrativa y teatro · se imprime por hojas',icon:'🕰️',tipo:'horario',chip:'🕰️ Línea del tiempo'}],
    /* Dos grandes bloques; dentro, subapartados fijos (los vacíos se muestran como «Próximamente») */
    bloques:[
     {titulo:'Literatura',icon:'📚',sub:'Teoría y actividades',subs:['Teoría','Actividades']},
     {titulo:'Lengua',icon:'🔤',sub:'Gramática, sintaxis, semántica y ortografía',subs:['Gramática','Sintaxis','Semántica','Ortografía']}],
    iconos:{'Teoría':'📖','Actividades':'✏️','Gramática':'🧩','Sintaxis':'🌳','Semántica':'💭','Ortografía':'✍️'}}},
 '02. BACH':{name:'2.º Bachillerato · LCL',icon:'🎓',col:'--c2',desc:'Unidades didácticas de literatura de 2.º de Bachillerato y actividades y presentaciones de lengua (comunes a 1.º y 2.º).',
   layout:{destacados:[{h:'02_BACH/linea_tiempo_literatura_castellana_bachillerato.html',titulo:'Línea del tiempo de la literatura',sub:'De Grecia y Roma a hoy · lírica, narrativa y teatro · se imprime por hojas',icon:'🕰️',tipo:'horario',chip:'🕰️ Línea del tiempo'}]}},
 '03. FPB':{name:'FP Básica',icon:'🔧',col:'--c3',desc:'Actividades y talleres para FP Básica.',layout:{evaluacion:'1ª evaluación'}},
 '04. PDC':{name:'PDC · Diversificación',icon:'🧭',col:'--c4',desc:'Materiales del Ámbito Lingüístico y Social de 3.º ESO PDC: presentaciones, actividades y tutorías.',
   layout:{
    destacados:[
     {h:'04_PDC/reparticion_ambito_linguistico_social_3eso_pdc.html',titulo:'Horario ámbito lingüístico y social',sub:'Materias por días y horas · 3.º ESO PDC',icon:'🗓️',tipo:'horario'},
     {h:'04_PDC/prueba_mecanografia_pdc.html',titulo:'Prueba de mecanografía',sub:'Calentamiento + prueba de 3 minutos · 2 intentos, cuenta el mejor',icon:'⌨️',tipo:'horario',chip:'⌨️ Mecanografía'},
     {h:'04_PDC/linea_tiempo_historia_arte_literatura.html',titulo:'Línea del tiempo',sub:'Historia, arte y literatura · de la Prehistoria a hoy · se imprime por hojas',icon:'🕰️',tipo:'horario',chip:'🕰️ Línea del tiempo'},
     {carpeta:'Tutorías',titulo:'Tutoría',sub:'Vídeos, charlas, técnicas de estudio y juegos',icon:'💬',tipo:'tutoria',alFinal:true}],
    quitar:['Presentaciones'],
    materias:{'Lengua y literatura castellanas':'📖','Lingua e literatura galegas':'📗','Xeografía':'🌍','Historia':'🏛️','Actividades':'✏️','Apuntes y modelos de exámenes':'📒','Esquemas':'🗺️'},
    /* recursos obrigatorios: tarxeta destacada e primeira dentro do seu apartado (Actividades) */
    obligatorios:['04_PDC/ACTIVIDADES/boletin_01_repaso_pdc.html','04_PDC/ACTIVIDADES/boletin_02_repaso_pdc.html'],
    evaluacion:'1ª evaluación',
    /* Partes da avaliación: a primeira (xa examinada) leva a lista pechada de recursos; todo o novo vai á segunda */
    partes:[
     {titulo:'Primera parte',sub:'Dos primeros exámenes (ya realizados)',icon:'✅',archivos:[
      '04_PDC/PRESENTACIONES/HISTORIA/presentacion_introduccion_idade_moderna.html','04_PDC/PRESENTACIONES/HISTORIA/presentacion_humanismo.html',
      '04_PDC/PRESENTACIONES/LENGUA_LITERATURA_CASTELLANAS/presentacion_lengua_sistema.html','04_PDC/PRESENTACIONES/LENGUA_LITERATURA_CASTELLANAS/presentacion_clases_palabras.html','04_PDC/PRESENTACIONES/LENGUA_LITERATURA_CASTELLANAS/presentacion_tilde.html',
      '04_PDC/PRESENTACIONES/LINGUA_LITERATURA_GALEGAS/presentacion_tipos_palabras_substantivo_adxectivo.html',
      '04_PDC/PRESENTACIONES/XEOGRAFÍA/presentacion_estudo_poboacion.html','04_PDC/PRESENTACIONES/XEOGRAFÍA/presentacion_distribucion_poboacion.html','04_PDC/PRESENTACIONES/XEOGRAFÍA/presentacion_evolucion_poboacion.html','04_PDC/PRESENTACIONES/XEOGRAFÍA/presentacion_migracions_actualidade.html',
      '04_PDC/ACTIVIDADES/expediente_historia_geografia.html','04_PDC/ACTIVIDADES/ejercicios_tipos_frases.html','04_PDC/ACTIVIDADES/reto_substantivo_xenero_numero_clasificacion_semantica.html','04_PDC/ACTIVIDADES/fichas_repaso_historia_galego.html','04_PDC/ACTIVIDADES/retos_repaso_historia_galego.html',
      '04_PDC/APUNTES_EXAMENES/apuntes_primeros_dos_examenes.html','04_PDC/TAREAS/primer_parcial_1a_evaluacion_3eso_pdc.html',
      '04_PDC/ESQUEMAS/esquemas_1a_evaluacion_primera_parte.html','04_PDC/ACTIVIDADES/boletin_01_repaso_pdc.html']},
     {titulo:'Segunda parte',sub:'Nuevas presentaciones, actividades y modelos de examen',icon:'🆕',resto:true}]}},
 'ACTIVIDADES LÚDICAS':{name:'Actividades lúdicas',icon:'🎲',col:'--c5',desc:'Bingos, banderas, pasatiempos, ruletas y juegos de vocabulario para aprender jugando.'},
 'ACTIVIDADES PERSONAJES HISTÓRICOS':{name:'Personajes históricos',icon:'🕵️',col:'--c6',desc:'Expedientes interactivos para investigar la vida de grandes personajes de la historia.'},
 'PROYECTOS COMPETENCIALES':{name:'Proxectos competenciais',icon:'📻',col:'--c7',desc:'Proyectos para aprender haciendo: radio, entrevistas y mucho más.'},
 'TALLERES Y TÉCNICAS DE ESTUDIO':{name:'Talleres y técnicas de estudio',icon:'🧠',col:'--c8',desc:'Talleres de resumen, comentario y técnicas de estudio.'},
 'TUTORÍA DE CONVIVENCIA':{name:'Titoría de convivencia',icon:'🤝',col:'--c9',desc:'Presentaciones y dinámicas para la tutoría de convivencia de 1.º ESO: círculos de diálogo para conocernos y resolver conflictos.'}};
const KEEP={BACH:'Bach.',PDC:'PDC',ESO:'ESO',LCL:'LCL',FPB:'FPB'};
const nice=s=>s.split(' ').map((w,i)=>KEEP[w]||(i===0?w.charAt(0)+w.slice(1).toLowerCase():w.toLowerCase())).join(' ').replace(/\bY\b/g,'y');
const catDir=c=>(CATS[c.n]&&CATS[c.n].carpeta)||folderOf(c);
const folderOf=c=>{let h=null;(function f(n){if(h)return;if(n.h)h=n.h;else n.c.forEach(f)})(c);return h.split('/')[0]};
function kind(h){const f=h.split('/').pop().toLowerCase();
 if(/^linea_tiempo/.test(f))return['🕰️','Línea del tiempo'];if(/^apuntes/.test(f))return['📒','Apuntes'];if(/^esquemas/.test(f))return['🗺️','Esquemas'];if(/^prueba_lectura/.test(f))return['📖','Prueba de lectura'];if(/^modelo_examen|^primer_parcial/.test(f))return['📝','Modelo de examen'];if(/presentacion/.test(f))return['🎞️','Presentación'];if(/^unidad/.test(f))return['📘','Unidad didáctica'];
 if(/taller|prompt|promts|epl2r/.test(f))return['🛠️','Taller'];if(/bingo|atlas|bandera|pasaporte|pasatiempo|ruleta|vocabulario/.test(f))return['🎲','Juego'];
 if(/expediente/.test(f))return['🕵️','Expediente'];if(/tutoria/.test(f))return['💬','Tutoría'];
 if(/actividad|ejercicio|reto|soluciones|sujeto/.test(f))return['✏️','Actividad'];return['📄','Recurso']}
function groups(node,path,out){const files=node.c.filter(c=>c.h);if(files.length)out.push({path,files});node.c.filter(c=>c.c).forEach(c=>groups(c,path.concat(nice(c.n)),out));return out}
const count=n=>n.h?1:n.c.reduce((a,c)=>a+count(c),0);
const info=c=>CATS[c.n]||{name:nice(c.n),icon:'📁',col:'--c1',desc:''};
/* Organización a medida de un apartado: apartados con archivos concretos, niveles que se quitan, orden de materias */
function ordenar(gs,L){let out=[];
 (L.apartados||[]).forEach(a=>{const fs=[];const take=h=>{let r=null;gs.forEach(g=>{const i=g.files.findIndex(x=>x.h===h);if(i>-1&&!r)r=g.files.splice(i,1)[0]});return r};a.archivos.forEach(h=>{if(typeof h==='object'){const ps=h.par.map(take).filter(Boolean);if(ps.length)fs.push({par:ps,t:h.titulo,ic:h.icon||'🔤',sub:h.sub,labs:h.labels,ancho:h.ancho})}else{const f=take(h);if(f)fs.push(f)}});if(fs.length)out.push({path:[a.titulo],files:fs,ic:a.icon})});
 gs=gs.filter(g=>g.files.length);
 if(L.quitar){const m=new Map();gs.forEach(g=>{const p=g.path.filter(x=>!L.quitar.includes(x));const k=p.join(' › ');if(m.has(k))m.get(k).files.push(...g.files);else m.set(k,{path:p,files:g.files.slice()})});gs=[...m.values()]}
 const MAT=L.materias;if(MAT){const o=Object.keys(MAT);const r=g=>{const i=o.indexOf(g.path[g.path.length-1]);return i<0?99:i};gs.sort((a,b)=>r(a)-r(b));gs.forEach(g=>g.ic=MAT[g.path[g.path.length-1]]||'📁')}
 if(L.apartados)gs.forEach(g=>g.ic=g.ic||'📁');
 return out.concat(gs)}
const HERO=`<svg viewBox="0 0 420 320" aria-hidden="true">
      <defs><linearGradient id="pg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#eef3f7"/></linearGradient></defs>
      <ellipse cx="210" cy="292" rx="170" ry="16" fill="#000" opacity=".15"/>
      <!-- libro abierto -->
      <g class="float">
        <path d="M60 110 Q135 82 205 112 L205 268 Q135 240 60 262 Z" fill="url(#pg)"/>
        <path d="M350 110 Q275 82 205 112 L205 268 Q275 240 350 262 Z" fill="#f7f9fb"/>
        <path d="M205 112 L205 268" stroke="#c8d3dd" stroke-width="3"/>
        <path d="M52 118 L52 270 Q135 248 205 276 Q275 248 358 270 L358 118" fill="none" stroke="#ffd75e" stroke-width="8" stroke-linejoin="round"/>
        <g stroke="#b7c4d1" stroke-width="5" stroke-linecap="round" fill="none">
          <path d="M82 135 Q135 118 185 137"/><path d="M82 160 Q135 143 185 162"/><path d="M82 185 Q135 168 185 187"/><path d="M82 210 Q120 198 160 210"/>
          <path d="M225 137 Q275 118 328 135"/><path d="M225 162 Q275 143 328 160"/>
        </g>
        <rect x="236" y="180" width="80" height="50" rx="8" fill="#0f8b82" opacity=".85"/>
        <path d="M262 192 L262 218 L286 205 Z" fill="#fff"/>
      </g>
      <!-- bocadillos -->
      <g class="float2">
        <path d="M70 30 h86 a16 16 0 0 1 16 16 v34 a16 16 0 0 1 -16 16 h-50 l-20 18 v-18 h-16 a16 16 0 0 1 -16 -16 v-34 a16 16 0 0 1 16 -16 z" fill="#ffd75e"/>
        <text x="113" y="76" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="34" fill="#5a4300">Aa</text>
        <path d="M268 18 h88 a16 16 0 0 1 16 16 v30 a16 16 0 0 1 -16 16 h-16 v18 l-20 -18 h-52 a16 16 0 0 1 -16 -16 v-30 a16 16 0 0 1 16 -16 z" fill="#fff"/>
        <circle cx="290" cy="49" r="7" fill="#d9567a"/><circle cx="312" cy="49" r="7" fill="#6b5bd2"/><circle cx="334" cy="49" r="7" fill="#2e86c9"/>
      </g>
      <!-- lápiz -->
      <g transform="rotate(-35 360 210)" class="float">
        <rect x="330" y="150" width="26" height="120" rx="4" fill="#e98a1c"/>
        <rect x="330" y="150" width="26" height="16" fill="#d9567a"/>
        <rect x="330" y="166" width="26" height="6" fill="#c8d3dd"/>
        <path d="M330 270 L356 270 L343 298 Z" fill="#f6dcb5"/><path d="M339 289 L347 289 L343 298 Z" fill="#1f2633"/>
      </g>
      <!-- estrellas -->
      <g fill="#ffd75e"><path d="M30 200 l5 11 12 2 -9 8 2 12 -10 -6 -10 6 2 -12 -9 -8 12 -2 z" opacity=".9"/><path d="M392 120 l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1 z"/><circle cx="240" cy="10" r="4"/><circle cx="20" cy="120" r="3"/></g>
    </svg>`;
const WAVE='<svg class="wave" viewBox="0 0 1440 70" preserveAspectRatio="none"><path d="M0 40 C240 80 480 0 720 30 C960 60 1200 10 1440 40 L1440 70 L0 70 Z" fill="#f6f2ea"/></svg>';
function parCard(f,ctx){const nu=f.par.some(x=>NEW.includes(x.h));const ls=f.par.map((x,i)=>{const [ic,lab]=kind(x.h);return `<a class="parlink" href="${mcHref(x.h,x.t)}" target="_blank" rel="noopener">${f.labs&&f.labs[i]?f.labs[i]:/^ficha/.test(x.h.split('/').pop())?'📝 Ficha':(mcB(x.h)?'🖥️':ic)+' '+lab}</a>`}).join('');return `<div class="card par${f.ancho?' ancha':''}" data-t="${(f.t+' '+f.par.map(x=>x.t+' '+kind(x.h)[1]).join(' ')+' '+ctx).toLowerCase().replace(/"/g,'')}">${nu?'<span class="new">NUEVO</span>':''}<div class="ticon">${f.ic}</div><div><small>${f.sub||'Presentación + ficha'}</small><b>${f.t}</b><div class="parlinks">${ls}</div></div></div>`}
function mcB(h){return (window.MODO_CLASE||{})[h]}
function mcHref(h,t){const b=mcB(h);return b?ROOT+'modo_clase.html?p='+encodeURIComponent(h)+'&b='+encodeURIComponent(b)+'&t='+encodeURIComponent((t=>t.charAt(0).toUpperCase()+t.slice(1))((t||'').replace(/^Presentación\s+/i,'')))+'&m=p':ROOT+h}
let OBLIG=[];
function card(f,lab0,ctx){if(f.par)return parCard(f,ctx);let [ic,lab]=kind(f.h);const ob=OBLIG.includes(f.h);if(ob){ic='📋';lab='⭐ Obligatorio · Boletín de repaso'}if(mcB(f.h)){ic='🖥️';lab=lab+' · modo clase'}return `<a class="card${ob?' oblig':''}" href="${mcHref(f.h,f.t)}" target="_blank" rel="noopener" data-t="${(f.t+' '+lab+' '+ctx).toLowerCase().replace(/"/g,'')}">${NEW.includes(f.h)?'<span class="new">NUEVO</span>':''}<div class="ticon">${ic}</div><div><small>${lab}</small><b>${f.t}</b></div><span class="go">→</span></a>`}
function groupHTML(g,ctx,ic){if(g.vacio)return `<div class="group vacio${ic?' materia':''}"><h3>${ic?`<span class="mic">${ic}</span>`:''}${g.path.join(' › ')}</h3><p class="pronto">Próximamente.</p></div>`;return `<div class="group${ic?' materia':''}"><h3>${ic?`<span class="mic">${ic}</span>`:''}${g.path.length?g.path.join(' › '):'General'}</h3><div class="grid">${g.files.slice().sort((x,y)=>OBLIG.includes(y.h)-OBLIG.includes(x.h)).map(f=>card(f,'',ctx+' '+g.path.join(' '))).join('')}</div></div>`}
function stat(b,s){return `<div class="stat"><b>${b}</b><small>${s}</small></div>`}
const app=document.getElementById('app');let html='';
if(PAGE.mode==='course'){
 const cat=DATA.find(c=>c.n===PAGE.key)||{n:PAGE.key,c:[]};const I=info(cat);let gs=groups(cat,[],[]);
 const L=I.layout||{};OBLIG=L.obligatorios||[];let top='',pie='',topChips=[],finChips=[];
 // destacados: recursos o carpetas arriba del todo; con alFinal:true, la carpeta va al final de la página (Tutoría de PDC)
 (L.destacados||[]).forEach((d,k)=>{
  if(d.ventana){top+=`<button type="button" class="feature f-fechas" id="d${k}" data-ventana="${ROOT+d.ventana}" data-titulo="${d.titulo}"><span class="fic">${d.icon}</span><span><b>${d.titulo}</b><small class="fsub">${d.sub||''}</small></span><span class="fgo">Ver fechas ▾</span></button>`}
  else if(d.h){let f=null;gs.forEach(g=>{const i=g.files.findIndex(x=>x.h===d.h);if(i>-1){f=g.files.splice(i,1)[0]}});gs=gs.filter(g=>g.files.length);
   if(!f)return;top+=`<a class="feature f-${d.tipo}${d.grande?' f-grande':''}" id="d${k}" href="${ROOT+f.h}" target="_blank" rel="noopener"><span class="fic">${d.icon}</span><span><b>${d.titulo}</b><small>${d.sub||''}</small></span><span class="fgo">Abrir →</span></a>`}
  else{const sel=gs.filter(g=>g.path[0]===d.carpeta);gs=gs.filter(g=>g.path[0]!==d.carpeta);const fs=[].concat(...sel.map(g=>g.files));if(!fs.length)return;
   const bl=`<div class="feature f-${d.tipo}" id="d${k}"><div class="fhead"><span class="fic">${d.icon}</span><span><b>${d.titulo}</b><small>${d.sub||''}</small></span></div><div class="grid">${fs.map(f=>card(f,'',I.name+' '+d.titulo)).join('')}</div></div>`;if(d.alFinal)pie+=bl;else top+=bl}
  (d.alFinal?finChips:topChips).push(`<a class="chip" style="--cc:var(${I.col})" href="#d${k}">${d.chip||d.titulo.split(' ')[0]}</a>`)});
 let PARTS=L.partes?L.partes.map(pt=>({pt,gs:[]})):null;
 if(L.bloques){const IC=L.iconos||{};
  PARTS=L.bloques.map((bq,k)=>{const mine=gs.filter(g=>g.path[0]===bq.titulo).map(g=>({path:g.path.slice(1),files:g.files}));const subs=bq.subs||[...new Set(mine.map(g=>g.path[0]))];const out=[];
   subs.forEach(sb=>{const m=mine.filter(g=>g.path[0]===sb);m.forEach(g=>g.ic=IC[sb]||IC[g.path[g.path.length-1]]);if(m.length)out.push(...m);else out.push({path:[sb],files:[],vacio:true,ic:IC[sb]})});
   mine.filter(g=>!subs.includes(g.path[0])).forEach(g=>{g.ic=IC[g.path[0]];out.push(g)});
   return {pt:{titulo:bq.titulo,icon:bq.icon,sub:bq.sub},gs:out,k}});
  gs=[].concat(...PARTS.map(x=>x.gs))}
 else if(PARTS){const rest=PARTS.find(x=>x.pt.resto)||PARTS[PARTS.length-1];
  gs.forEach(g=>g.files.forEach(f=>{const d=PARTS.find(x=>x.pt.archivos&&x.pt.archivos.includes(f.h))||rest;let t=d.gs.find(y=>y.path.join('|')===g.path.join('|'));if(!t){t={path:g.path,files:[]};d.gs.push(t)}t.files.push(f)}));
  PARTS.forEach((x,k)=>{x.gs=ordenar(x.gs,L);x.k=k});
  /* a parte máis recente vai arriba; para ver a orde normal, poñer partesOrden:'normal' no layout */
  if(L.partesOrden!=='normal')PARTS.reverse();
  gs=[].concat(...PARTS.map(x=>x.gs))}
 else gs=ordenar(gs,L);
 // quitar el primer nivel si todos los grupos lo comparten (p. ej. «1º y 2º»)
 document.documentElement.style.setProperty('--cc',`var(${I.col})`);document.title=I.name+' · Recursos de aula';
 html+=`<header class="coursehead"><div class="hero"><div>${ALUM?'':`<a class="back" href="${ROOT}index.html">← Todos os recursos</a><br>`}<span class="kicker">Recursos de aula · Lengua y Literatura</span><h1>${I.name}</h1><p class="lead">${I.desc}</p><div class="stats">${stat(count(cat),'recursos')}${stat(gs.length,gs.length===1?'apartado':'apartados')}</div></div>
 <div class="bigicon"><div class="disc"></div><div class="disc2"></div><span class="orb float" style="width:22px;height:22px;top:10%;right:16%"></span><span class="orb float2" style="width:14px;height:14px;bottom:14%;left:12%"></span><span class="orb float" style="width:10px;height:10px;top:30%;left:6%;background:#fff"></span><span class="emo float">${I.icon}</span></div></div>${WAVE}</header>`;
 const chipsG=PARTS?`<span class="chipgrupo" style="--cc:var(${I.col})">${L.evaluacion?`<a class="chipev" href="#ev">${L.evaluacion}</a>`:''}${PARTS.map(x=>x.gs.length?`<a class="chip chipparte${x.k+1}" style="--cc:var(${I.col})" href="#p${x.k}">${x.pt.icon||''} ${x.pt.titulo}</a>`:'').join('')}</span>`:gs.map((g,i)=>`<a class="chip" style="--cc:var(${I.col})" href="#g${i}">${g.path.length?g.path[g.path.length-1]:'General'}</a>`).join('');
 html+=`<div class="toolbar"><div class="searchrow"><label class="search">🔎<input id="q" type="search" placeholder="Buscar en ${I.name}…" autocomplete="off"></label><span id="count"></span></div><nav class="chips">${topChips.join('')}${chipsG}${finChips.join('')}</nav></div>`;
 const gh=gs.map((g,i)=>groupHTML(g,I.name,g.ic).replace(/^<div class="group([^"]*)">/,`<div class="group$1" id="g${i}">`));
 const last=g=>g.path[g.path.length-1];
 function bodyOf(a,b){let o='';for(let i=a;i<b;i++){const par=(L.juntos||[]).find(p=>p[0]===last(gs[i]));
  if(par&&gs[i+1]&&i+1<b&&par[1]===last(gs[i+1])){o+=`<div class="pair">${gh[i]}${gh[i+1]}</div>`;i++}else o+=gh[i]}return o}
 let body='';
 if(PARTS){let a=0;PARTS.forEach(x=>{const b=a+x.gs.length;if(b>a)body+=`<div class="parte parte${x.k+1}" id="p${x.k}"><div class="partetag"><span class="pic">${x.pt.icon||''}</span><span><b>${x.pt.titulo}</b>${x.pt.sub?`<small>${x.pt.sub}</small>`:''}</span></div>${bodyOf(a,b)}</div>`;a=b})}
 else body=bodyOf(0,gs.length);
 if(L.evaluacion)body=`<div class="eval" id="ev"><h2 class="evaltag">${L.evaluacion}</h2>${body}</div>`;
 html+=`<main><section class="cat" style="--cc:var(${I.col})">${top}${body}${pie}</section></main>`;
}else{
 let total=DATA.reduce((a,c)=>a+count(c),0);
 html+=`<header><div class="hero"><div><span class="kicker">Materiais interactivos</span><h1>Recursos <span>de aula</span></h1><p class="lead">Presentacións, actividades, unidades didácticas, obradoiros e xogos para traballar na clase e repasar na casa. Escolle o teu curso ou busca directamente o que necesitas.</p><div class="stats">${stat(total,'recursos')}${stat(DATA.length,'apartados')}${stat('100&nbsp;%','interactivos')}</div></div>${HERO}</div>${WAVE}</header>`;
 html+=`<div class="toolbar"><div class="searchrow"><label class="search">🔎<input id="q" type="search" placeholder="Busca un recurso: «sintaxis», «Turing», «bingo»…" autocomplete="off"></label><span id="count"></span></div></div>`;
 html+=`<main><div id="coursesBlock"><h2 class="sectiontitle">Escolle o teu curso ou apartado</h2><div class="courses">${DATA.map(c=>{const I=info(c);const n=count(c);return `<a class="course" style="--cc:var(${I.col})" href="${catDir(c)}/index.html"><span class="arrow">↗</span><span class="ci">${I.icon}</span><h3>${I.name}</h3><span>${n} recurso${n>1?'s':''}</span></a>`}).join('')}</div></div>
 <h2 class="sectiontitle" id="allTitle">Todos os recursos</h2>`;
 DATA.forEach(c=>{const I=info(c);const gs=ordenar(groups(c,[],[]),I.layout||{});html+=`<section class="cat" style="--cc:var(${I.col})"><div class="cathead"><a class="caticon" href="${catDir(c)}/index.html" style="text-decoration:none">${I.icon}</a><div><h2>${I.name}</h2><span class="n">${count(c)} recursos · <a href="${catDir(c)}/index.html" style="color:var(--cc)">${['PROYECTOS COMPETENCIALES','TUTORÍA DE CONVIVENCIA'].includes(c.n)?'abrir páxina do apartado':'abrir página del apartado'} ↗</a></span></div></div>${gs.map(g=>groupHTML(g,I.name)).join('')}</section>`});
 html+='</main>';
}
html+='<div class="empty" id="empty">No hay ningún recurso con esa búsqueda. 🙈</div><footer>Recursos de aula · Lengua Castellana y Literatura</footer>';
app.innerHTML=html;
/* destacados que se abren en una ventana superpuesta (recordatorio de fechas) */
document.querySelectorAll('[data-ventana]').forEach(b=>{
 const url=b.dataset.ventana;
 let ov=null;
 function cerrar(){if(!ov)return;ov.remove();ov=null;document.body.style.overflow='';b.focus()}
 function abrir(){ov=document.createElement('div');ov.className='vmodal';ov.innerHTML=`<div class="vbox" role="dialog" aria-modal="true" aria-label="${b.dataset.titulo}"><button type="button" class="vcerrar" aria-label="Cerrar">✕</button><iframe src="${url}" title="${b.dataset.titulo}"></iframe></div>`;
  ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.vcerrar'))cerrar()});document.body.appendChild(ov);document.body.style.overflow='hidden';ov.querySelector('.vcerrar').focus()}
 b.addEventListener('click',abrir);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')cerrar()});
 /* la tarjeta muestra la próxima cita, leída del propio recordatorio */
 const fr=document.createElement('iframe');fr.src=url;fr.setAttribute('aria-hidden','true');fr.tabIndex=-1;fr.style.cssText='position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;border:0;left:-9999px';
 fr.onload=()=>{try{setTimeout(()=>{const p=fr.contentDocument.querySelector('.proxima .txt');if(p){const t=p.cloneNode(true);const e=t.querySelector('.eti');if(e)e.remove();b.querySelector('.fsub').innerHTML='📣 Próxima: '+t.innerHTML}fr.remove()},300)}catch(e){fr.remove()}};
 document.body.appendChild(fr)});
const q=document.getElementById('q'),cnt=document.getElementById('count');const all=document.querySelectorAll('.card').length;
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function filter(){const v=norm(q.value.trim());let shown=0;
 document.querySelectorAll('.card').forEach(c=>{const ok=!v||norm(c.dataset.t).includes(v);c.classList.toggle('hide',!ok);if(ok)shown++});
 document.querySelectorAll('.group,div.feature,div.parte').forEach(g=>g.classList.toggle('hide',g.classList.contains('vacio')?!!v:(!g.querySelector('.card:not(.hide)')&&!(g.classList.contains('parte')&&!v&&g.querySelector('.vacio')))));
 document.querySelectorAll('section.cat').forEach(s=>s.classList.toggle('hide',!s.querySelector('.card:not(.hide)')&&!(!v&&s.querySelector('.vacio'))));
 const cb=document.getElementById('coursesBlock');if(cb)cb.classList.toggle('hide',!!v);
 document.getElementById('empty').style.display=shown?'none':'block';cnt.textContent=v?`${shown} resultado${shown===1?'':'s'}`:`${all} recursos`}
q.addEventListener('input',filter);filter();
/* que os saltos dos botóns non queden tapados pola barra fixa */
const tbEl=document.querySelector('.toolbar');const setTb=()=>{if(tbEl)document.documentElement.style.setProperty('--tb',tbEl.offsetHeight+'px')};setTb();addEventListener('resize',setTb);
/* Volver ao panel desde os recursos: o panel garda a súa dirección (con ?alumnado se a leva) e a posición do scroll;
   o botón «⌂ Panel» de cada recurso volve exactamente a esta páxina e ao mesmo sitio */
const AQUI=location.href.split('#')[0];
try{const m=AQUI.split('?')[0].match(/([^\/]+)\/(index\.html)?$/);if(m&&PAGE.mode==='course')localStorage.setItem('panel:'+m[1],AQUI)}catch(e){}
const SK='scroll:'+AQUI;const gardar=()=>{try{sessionStorage.setItem(SK,String(Math.round(scrollY)))}catch(e){}};
addEventListener('pagehide',gardar);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')gardar()});
document.addEventListener('click',e=>{if(e.target.closest('a[href]'))gardar()},true);
try{const y=+sessionStorage.getItem(SK);if(y&&!location.hash){if('scrollRestoration' in history)history.scrollRestoration='manual';requestAnimationFrame(()=>scrollTo(0,y));setTimeout(()=>scrollTo(0,y),250)}}catch(e){}
})();
/* Recursos con las soluciones ya liberadas para todos: etiqueta «✅ Con soluciones» */
(function(){const R=(window.PAGE&&PAGE.root)||'';
  fetch(R+'assets/soluciones_liberadas.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{const L=Object.keys(j);if(!L.length)return;
    const marca=()=>document.querySelectorAll('a.card[href],.card.par').forEach(c=>{if(c.querySelector('.solok'))return;
      const hs=c.matches('a')?[c.getAttribute('href')]:[...c.querySelectorAll('a.parlink')].map(a=>a.getAttribute('href'));
      if(hs.some(h=>h&&L.some(k=>h.split('?')[0].endsWith(k)))){const b=document.createElement('span');b.className='solok';b.textContent='✅ Con soluciones';const t=c.querySelector('b');if(t&&t.parentElement!==c)t.insertAdjacentElement('afterend',b);else c.appendChild(b)}});
    marca();new MutationObserver(marca).observe(document.body,{childList:true,subtree:true})}).catch(()=>{});
})();
