/* =====================================================================
   MétricaEC · datos y lógica compartidos por el sitio y el cotizador
   Demo de John Navarro
   ===================================================================== */
const WA_JOHN = '593979398860';
const IVA = 0.15;
const IMG_DIR = 'imagenes/';

/* ---------- marca: el visitante puede probar el sitio con su negocio ---------- */
const ACCENTS = {
  azul:    {n:'Azul',     c:'#0071E3', soft:'#E8F1FD'},
  verde:   {n:'Verde',    c:'#1E8A5A', soft:'#E5F5EC'},
  coral:   {n:'Coral',    c:'#D2552B', soft:'#FCEEE7'},
  lavanda: {n:'Lavanda',  c:'#6A4FC8', soft:'#EFEBFB'},
  grafito: {n:'Grafito',  c:'#3A3A3C', soft:'#F0F0F2'},
  turquesa:{n:'Turquesa', c:'#0E8193', soft:'#E2F4F6'}
};
const BRAND_KEY = 'demo-marca-v1';
const BRAND_DEFAULT = {name:'MétricaEC', accent:'azul', custom:false};
function getBrand(){
  try { return {...BRAND_DEFAULT, ...JSON.parse(localStorage.getItem(BRAND_KEY))}; } catch(e){ return {...BRAND_DEFAULT}; }
}
function setBrand(b){ try { localStorage.setItem(BRAND_KEY, JSON.stringify(b)); } catch(e){} applyBrand(); }
function resetBrand(){ try { localStorage.removeItem(BRAND_KEY); } catch(e){} applyBrand(); }
function applyBrand(){
  const b = getBrand(), a = ACCENTS[b.accent] || ACCENTS.azul;
  document.documentElement.style.setProperty('--accent', a.c);
  document.documentElement.style.setProperty('--accent-soft', a.soft);
  document.querySelectorAll('[data-brand]').forEach(el => el.textContent = b.name);
  document.querySelectorAll('[data-brand-initial]').forEach(el => el.textContent = (b.name.trim()[0] || 'M').toUpperCase());
  document.title = document.title.replace(/^[^·]+·/, b.name + ' ·');
  document.documentElement.classList.toggle('custom-brand', !!b.custom);
}

/* ---------- catálogo de ejemplo ---------- */
const CATS = [
  {id:'com', n:'Comerciales',  s:'Tiendas, mercados y panaderías'},
  {id:'ind', n:'Industriales', s:'Bodegas, despachos y agro'},
  {id:'pre', n:'Precisión',    s:'Laboratorios y joyerías'},
  {id:'comp',n:'Componentes',  s:'Celdas, indicadores e impresoras'},
  {id:'acc', n:'Accesorios',   s:'Baterías, cables y patas'},
  {id:'serv',n:'Servicios',    s:'Mantenimiento e instalación'}
];
const PRODUCTS = [
  {id:'P01',c:'com', n:'Balanza de mostrador 30 kg',            d:'Doble display (precio, peso y total), plato inoxidable, batería recargable', p:85,  img:'01-mostrador'},
  {id:'P02',c:'com', n:'Balanza colgante digital 50 kg',        d:'Gancho inferior, display LCD, función tara', p:28,  img:'02-colgante'},
  {id:'P03',c:'ind', n:'Balanza tipo grúa 1.000 kg',            d:'Carcasa de aluminio, display LED rojo, control remoto', p:320, img:'03-grua'},
  {id:'P04',c:'ind', n:'Balanza de plataforma 500 kg',          d:'Plataforma de acero, indicador en columna, ruedas para moverla', p:690, img:'04-plataforma'},
  {id:'P05',c:'ind', n:'Transpaleta con balanza 2.000 kg',      d:'Pesa mientras transporta, indicador en el manubrio', p:1450,img:'05-tarima'},
  {id:'P06',c:'ind', n:'Báscula de piso 3.000 kg',              d:'1,5 × 1,5 m, perfil bajo, rampa de acceso incluida', p:1350,img:'06-piso'},
  {id:'P07',c:'pre', n:'Balanza de precisión 600 g',            d:'Lectura de 0,01 g, calibración interna', p:210, img:'07-precision'},
  {id:'P08',c:'pre', n:'Balanza analítica 220 g',               d:'Lectura de 0,0001 g, cámara cortaviento de vidrio', p:1350,img:'08-analitica'},
  {id:'P09',c:'comp',n:'Celda de carga tipo viga 500 kg',       d:'Acero niquelado, IP67, cable de 5 m', p:95,  img:'09-celda-viga'},
  {id:'P10',c:'comp',n:'Celda de carga tipo S 1.000 kg',        d:'Tracción y compresión, cable de 3 m', p:110, img:'10-celda-s'},
  {id:'P11',c:'comp',n:'Indicador digital de pesaje',           d:'Display LED, batería recargable', p:120, img:'11-indicador'},
  {id:'P12',c:'comp',n:'Indicador con impresora de tickets',    d:'Impresora térmica integrada', p:340, img:'12-indicador-impresora'},
  {id:'P13',c:'comp',n:'Impresora térmica de etiquetas',        d:'Etiquetas adhesivas con peso, fecha y código', p:380, img:'13-impresora-etiquetas'},
  {id:'P14',c:'acc', n:'Cable convertidor RS232 a USB',         d:'Conecta la balanza al computador', p:25,  img:'14-rs232'},
  {id:'P15',c:'acc', n:'Patas niveladoras (juego de 4)',        d:'Acero con base de goma, rosca M16', p:40,  img:'15-patas'},
  {id:'P16',c:'acc', n:'Batería recargable 4 V',                d:'4 Ah, sellada, para balanzas comerciales', p:9,   img:'16-bateria-4v'},
  {id:'P17',c:'acc', n:'Batería recargable 6 V',                d:'4,5 Ah, sellada, para colgantes y de plataforma', p:14,  img:'17-bateria-6v'},
  {id:'P18',c:'acc', n:'Adaptador de corriente 6 V',            d:'Plug cilíndrico, 1 A', p:10, img:'18-adaptador'},
  {id:'P19',c:'acc', n:'Adaptador de corriente 9 V',            d:'Plug cilíndrico, 1 A', p:10, img:'18-adaptador'},
  {id:'P20',c:'acc', n:'Adaptador de corriente 12 V',           d:'Plug cilíndrico, 1,5 A', p:12, img:'18-adaptador'},
  {id:'P21',c:'acc', n:'Juego de pesas patrón 1 g – 2 kg',      d:'Acero inoxidable, estuche con pinza', p:260, img:'19-pesas-patron'},
  {id:'S01',c:'serv',n:'Mantenimiento preventivo',              d:'Limpieza, nivelación y verificación con pesas de referencia', p:35, img:''},
  {id:'S02',c:'serv',n:'Instalación y verificación en sitio',   d:'Armado, nivelación y prueba con pesas patrón', p:60, img:''},
  {id:'S03',c:'serv',n:'Software de pesaje a medida',           d:'Registra las pesadas en el computador e imprime tickets', p:250, img:''}
];
const ICON = {
  com:'<svg viewBox="0 0 40 40" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="22" width="28" height="9" rx="2"/><line x1="20" y1="22" x2="20" y2="12"/><rect x="12" y="6" width="16" height="6" rx="2"/></svg>',
  ind:'<svg viewBox="0 0 40 40" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="26" width="32" height="6" rx="2"/><line x1="10" y1="26" x2="10" y2="18"/><line x1="30" y1="26" x2="30" y2="18"/><rect x="14" y="10" width="12" height="8" rx="2"/></svg>',
  pre:'<svg viewBox="0 0 40 40" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="24" height="24" rx="3"/><circle cx="20" cy="20" r="6"/></svg>',
  comp:'<svg viewBox="0 0 40 40" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="22" height="22" rx="3"/><line x1="14" y1="16" x2="26" y2="16"/><line x1="14" y1="21" x2="26" y2="21"/><line x1="14" y1="26" x2="20" y2="26"/></svg>',
  acc:'<svg viewBox="0 0 40 40" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="14" width="20" height="14" rx="3"/><line x1="12" y1="14" x2="12" y2="11"/><line x1="18" y1="14" x2="18" y2="11"/><path d="M28 18h4v6h-4"/></svg>',
  serv:'<svg viewBox="0 0 40 40" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M24 8a7 7 0 0 0-6 10L8 28l4 4 10-10a7 7 0 0 0 10-6l-4 4-4-1-1-4z"/></svg>',
  medida:'<svg viewBox="0 0 40 40" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="24" width="32" height="7" rx="2"/><path d="M4 18h32M4 15v6M36 15v6"/><rect x="15" y="6" width="10" height="7" rx="2"/></svg>'
};

/* ---------- utilidades ---------- */
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '$' + (Math.round(n*100)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const money0 = n => '$' + Math.round(n).toLocaleString('en-US');
const r2 = n => Math.round(n*100)/100;
const r5 = n => Math.round(n/5)*5;
const uid = () => Math.random().toString(36).slice(2,9);
const kg = n => (+n).toLocaleString('es-EC') + ' kg';

/* Las imágenes pueden venir como .jpeg, .jpg o .png: se prueban en ese orden. */
const IMG_EXT = ['.jpeg','.jpg','.png'];
function imgTag(name, cat){
  if(!name) return ICON[cat] || ICON.medida;
  return `<img src="${IMG_DIR}${name}${IMG_EXT[0]}" alt="" loading="lazy" data-cat="${cat}" data-ext="0" onerror="imgFail(this)">`;
}
function imgFail(el){
  const i = +el.dataset.ext + 1;
  if(i < IMG_EXT.length){ el.dataset.ext = i; el.src = el.src.replace(/\.(jpeg|jpg|png)$/, IMG_EXT[i]); return; }
  el.outerHTML = ICON[el.dataset.cat] || ICON.medida;
}
function waLink(number, text){ return `https://wa.me/${number}?text=${encodeURIComponent(text)}`; }
function waJohnURL(){
  const b = getBrand();
  const extra = b.custom ? ` Lo probé con el nombre de mi negocio, ${b.name}.` : '';
  return waLink(WA_JOHN, `Hola John, vi el sitio de ejemplo de MétricaEC y quiero algo así para mi negocio.${extra}`);
}
function waNumber(tel){
  let d = (tel||'').replace(/\D/g,'');
  if(d.length===10 && d[0]==='0') d = '593' + d.slice(1);
  return d;
}

/* =====================================================================
   Configurador de balanzas a medida
   ===================================================================== */
const CELLS = [50,100,200,300,500,1000,1500,2000,2500,5000];
const CAPS  = [60,150,300,500,1000,1500,2000,3000,5000];
const TIPOS = {
  plataforma:{n:'Plataforma', sub:'Bodegas y despachos · 4 celdas', img:'04-plataforma'},
  mesa:      {n:'De mesa',    sub:'Mostradores y producción · 1 celda', img:'01-mostrador'},
  piso:      {n:'De piso',    sub:'Cargas pesadas con carretilla · 4 celdas', img:'06-piso'}
};
const INDICADORES = {
  basico:   {n:'Indicador digital básico',            s:'Básico',            d:'Muestra el peso y la tara', p:120, img:'11-indicador'},
  tickets:  {n:'Indicador con impresora de tickets',  s:'Imprime tickets',   d:'Un comprobante por cada pesada', p:340, img:'12-indicador-impresora'},
  etiquetas:{n:'Indicador + impresora de etiquetas',  s:'Imprime etiquetas', d:'Etiquetas adhesivas con peso y fecha', p:500, img:'13-impresora-etiquetas'}
};
const EXTRAS = [
  {id:'rs232',    n:'Salida RS232 + cable USB',             s:'Para conectar la balanza al computador', p:45},
  {id:'software', n:'Software de pesaje para PC',           s:'Registra cada pesada, guarda el historial e imprime', p:250},
  {id:'bateria',  n:'Batería recargable',                   s:'Pesa sin enchufe hasta 40 horas', p:30},
  {id:'patas',    n:'Patas niveladoras',                    s:'Para pisos irregulares', p:40},
  {id:'rampa',    n:'Rampa de acceso',                      s:'Para subir carretillas y transpaletas', p:0, only:'piso'},
  {id:'instal',   n:'Instalación y verificación en sitio',  s:'Con pesas patrón y acta de entrega', p:60}
];
function cfgDefault(tipo='plataforma'){
  const base = {plataforma:{L:100,W:100,cap:1000}, mesa:{L:40,W:40,cap:60}, piso:{L:150,W:150,cap:3000}}[tipo];
  return {tipo, ...base, mat:'pintado', ind:'basico', ex:{patas:tipo!=='mesa', rampa:tipo==='piso', instal:tipo!=='mesa'}};
}
function niceStep(x){
  const e = Math.pow(10, Math.floor(Math.log10(x)));
  for(const m of [1,2,5,10]) if(m*e >= x - 1e-12) return +(m*e).toPrecision(6);
}
function fmtRes(kgv){ return kgv < 1 ? Math.round(kgv*1000) + ' g' : kgv + ' kg'; }

function calcCfg(c){
  const out = {items:[], warns:[], ok:true};
  const L = +c.L||0, W = +c.W||0, cap = +c.cap||0;
  const area = L*W/10000;
  const n = c.tipo === 'mesa' ? 1 : 4;
  const need = cap*1.5/n;
  const capCelda = CELLS.find(x => x >= need);
  out.n = n; out.need = need; out.capCelda = capCelda;
  out.res = niceStep(cap/3000);
  out.div = Math.round(cap/out.res);

  if(L < 20 || W < 20) { out.warns.push('Las medidas mínimas son 20 × 20 cm.'); out.ok = false; }
  if(L > 300 || W > 300) { out.warns.push('Más de 3 m de lado: se cotiza con planos aparte.'); out.ok = false; }
  if(!capCelda){ out.warns.push('Esa capacidad necesita celdas especiales: se cotiza aparte.'); out.ok = false; }
  if(c.tipo === 'mesa' && (L > 60 || W > 60)) out.warns.push('Con más de 60 cm de lado, una sola celda pesa mal en las esquinas. Conviene la de plataforma.');
  if(c.tipo === 'mesa' && cap > 300) out.warns.push('Para más de 300 kg conviene la de plataforma, con 4 celdas.');
  if(c.tipo === 'piso' && cap < 500) out.warns.push('Las de piso se justifican desde 500 kg. Para menos, mire la de plataforma.');
  if(!out.ok) { out.total = 0; return out; }

  const tipoN = TIPOS[c.tipo].n.toLowerCase();
  let est = c.tipo === 'mesa' ? 60 + area*200 + cap*0.10 : 120 + area*240 + cap*0.07 + (c.tipo==='piso' ? area*60 : 0);
  const reforz = (L > 200 || W > 200);
  if(reforz) est *= 1.15;
  if(c.mat === 'inox') est *= 1.7;
  est = r5(est);
  out.items.push({n:`Estructura ${c.mat==='inox'?'de acero inoxidable':'de acero pintado'} ${L}×${W} cm${reforz?' (reforzada)':''}`, p:est});

  const tipoCelda = n === 1 ? 'monopunto' : (capCelda <= 2500 ? 'tipo viga' : 'de doble viga');
  const pc = r5(n === 1 ? 40 + capCelda*0.12 : (capCelda <= 2500 ? 70 + capCelda*0.03 : 160 + capCelda*0.02));
  out.tipoCelda = tipoCelda;
  out.items.push({n:`${n} celda${n>1?'s':''} de carga ${tipoCelda} de ${kg(capCelda)}`, p:pc*n});
  if(n === 4) out.items.push({n:'Caja sumadora de celdas', p:35});
  out.items.push({n:INDICADORES[c.ind].n, p:INDICADORES[c.ind].p});
  for(const e of EXTRAS){
    if(!c.ex[e.id] || (e.only && e.only !== c.tipo)) continue;
    out.items.push({n:e.n, p: e.id === 'rampa' ? r5(120 + W*0.5) : e.p});
  }
  out.items.push({n:'Armado, ajuste y prueba en taller', p:50 + n*10});
  out.total = out.items.reduce((s,i)=>s+i.p,0);
  out.name = `Balanza ${tipoN} a medida ${L}×${W} cm · ${kg(cap)}`;
  const extrasTxt = EXTRAS.filter(e => c.ex[e.id] && (!e.only || e.only===c.tipo)).map(e=>e.n);
  out.desc = [c.mat==='inox'?'Acero inoxidable':'Acero pintado', `${n} celda${n>1?'s':''} ${tipoCelda} de ${kg(capCelda)}`, `resolución ${fmtRes(out.res)}`, INDICADORES[c.ind].n, ...extrasTxt].join(' · ');
  return out;
}

/* ---------- cédula y RUC (solo avisa, no bloquea) ---------- */
function idCheck(raw){
  const v = (raw||'').replace(/\s|-/g,'');
  if(!v) return {cls:'', msg:''};
  if(!/^\d+$/.test(v)) return {cls:'bad', msg:'Solo números'};
  if(v === '9999999999999') return {cls:'ok', msg:'Consumidor final'};
  if(v.length !== 10 && v.length !== 13) return {cls:'warn', msg:'La cédula tiene 10 dígitos y el RUC 13'};
  const prov = +v.slice(0,2), d3 = +v[2], d = v.split('').map(Number);
  if(!((prov>=1 && prov<=24) || prov===30)) return {cls:'warn', msg:'Los dos primeros dígitos no son una provincia válida'};
  const mod10 = () => { let s=0; for(let i=0;i<9;i++){ let x=d[i]*(i%2===0?2:1); if(x>9) x-=9; s+=x; } return (10 - s%10)%10 === d[9]; };
  if(v.length === 10){
    if(d3 >= 6) return {cls:'warn', msg:'El tercer dígito no corresponde a una cédula'};
    return mod10() ? {cls:'ok', msg:'Cédula válida'} : {cls:'warn', msg:'El dígito verificador no cuadra. Revísela.'};
  }
  if(d3 < 6){
    if(v.slice(10) === '000') return {cls:'warn', msg:'El RUC no puede terminar en 000'};
    return mod10() ? {cls:'ok', msg:'RUC de persona natural válido'} : {cls:'warn', msg:'El dígito verificador no cuadra. Revíselo.'};
  }
  if(d3 === 9){
    const c=[4,3,2,7,6,5,4,3,2]; let s=0; for(let i=0;i<9;i++) s+=d[i]*c[i];
    let k = 11 - s%11; if(k===11) k=0;
    return (k === d[9] && v.slice(10)==='001') ? {cls:'ok', msg:'RUC de sociedad válido'} : {cls:'warn', msg:'El verificador no cuadra. Los RUC nuevos a veces no lo cumplen: confírmelo en el SRI.'};
  }
  if(d3 === 6){
    const c=[3,2,7,6,5,4,3,2]; let s=0; for(let i=0;i<8;i++) s+=d[i]*c[i];
    let k = 11 - s%11; if(k===11) k=0;
    return k === d[8] ? {cls:'ok', msg:'RUC de entidad pública válido'} : {cls:'warn', msg:'El dígito verificador no cuadra'};
  }
  return {cls:'warn', msg:'El tercer dígito no es válido'};
}

/* =====================================================================
   Señales de demo: que nadie confunda este ejemplo con una empresa real
   ===================================================================== */
const PORTAFOLIO = '../../index.html';
function demoChrome(page){
  const isSite = page === 'sitio', isCont = page === 'contable';
  const pill = document.createElement('div');
  pill.className = 'demo-pill';
  pill.setAttribute('role','note');
  pill.innerHTML = `
    <span class="dot">DEMO</span>
    <span class="txt">${isSite ? 'Sitio de ejemplo · empresa ficticia' : isCont ? 'Programa contable de ejemplo · datos de prueba' : 'Cotizador de ejemplo · datos de prueba'}</span>
    ${isSite ? `<button class="opt-b" onclick="openBrand()">Pruébalo con tu negocio</button>`
             : `<a class="opt-b" href="index.html">Ver el sitio de ejemplo</a>`}
    <a class="home" href="${PORTAFOLIO}">← Portafolio de John</a>`;
  document.body.appendChild(pill);
  document.body.classList.add('has-pill');

  const key = 'demo-bienvenida-' + page;
  try { if(sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch(e){}
  const v = document.createElement('div');
  v.className = 'veil';
  v.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="wl-t"><div class="welcome">
    <span class="badge-demo">● Estás viendo una demo</span>
    <h2 id="wl-t">${isSite ? 'MétricaEC no existe.' : isCont ? 'Así se lleva la administración.' : 'Así trabaja el vendedor.'}</h2>
    <p>${isSite
      ? 'Es una empresa de balanzas inventada. John Navarro le hizo este sitio para mostrarte cómo podría verse el de tu negocio. Todo funciona: navégalo como si fueras su cliente.'
      : isCont
      ? 'Este es un programa a medida para MétricaEC, una empresa inventada. Facturas, cobros y gastos generan sus asientos contables solos, y los reportes salen al instante. Los datos son de prueba y las facturas no se envían al SRI: puedes tocar todo.'
      : 'Este es el programa interno de MétricaEC, una empresa inventada. Con él se arma una cotización en minutos, se envía por WhatsApp y se le da seguimiento. Los clientes y los precios son de prueba: puedes tocar todo.'}</p>
    <div class="acts">
      <button class="btn primary lg" data-close>Explorar la demo</button>
      ${isSite ? `<button class="btn soft" data-brand-open>Verlo con el nombre de mi negocio</button>` : ''}
      <a class="btn" href="${PORTAFOLIO}" style="background:none;color:var(--text-2)">Volver al portafolio de John</a>
    </div></div></div>`;
  const close = () => { v.remove(); document.body.style.overflow = ''; };
  v.addEventListener('click', e => {
    if(e.target === v || e.target.hasAttribute('data-close')) close();
    if(e.target.hasAttribute('data-brand-open')){ close(); openBrand(); }
  });
  document.addEventListener('keydown', function esc(e){ if(e.key === 'Escape'){ close(); document.removeEventListener('keydown', esc); } });
  document.body.appendChild(v);
  document.body.style.overflow = 'hidden';
}

/* ---------- aviso flotante ---------- */
let __toastT;
function toast(m){
  let el = document.querySelector('.toast');
  if(!el){ el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role','status'); document.body.appendChild(el); }
  el.textContent = m; el.classList.add('show');
  clearTimeout(__toastT); __toastT = setTimeout(()=>el.classList.remove('show'), 2200);
}
