const WHATSAPP = '' // número con código de país, sin espacios ni signos. Ej: '51999999999'
const TIENDA = 'WEB-ON'
const $=id=>document.getElementById(id)
const modal=document.querySelector('dialog')
const products=PRODUCTS
const groups=[[1,0,2],[3,4],[3,4,1,2,0]]
products.forEach((p,i)=>{if(i>=5){groups[p.section==='Virales'?1:0].push(i);groups[2].push(i)}})
const needs=['Iluminar el teclado','Cargar el celular','Imprimir apuntes','Iluminar un pasillo','Ordenar los cables']
const need=i=>products[i].need||needs[i]||products[i].name
const checks=['¿Tu monitor es plano y tienes un puerto USB libre? (medidas por confirmar)','¿Tu celular admite carga inalámbrica? (compatibilidad por confirmar)','¿Puedes usar Bluetooth en tu celular? (papel y app por confirmar)','¿Tienes una superficie limpia donde fijarla? (fijación por confirmar)','¿Tus cables son delgados y tienes una superficie lisa? (grosor por confirmar)']
let current,group,zone='',payment='',accepted=false
const PAGO_DEFECTO='A coordinar por WhatsApp'
const PROMO={enabled:true} // OJO: oferta de ejemplo. Ponla en false si no vas a aplicar ese 10% con tu margen real
const track=(name,data={})=>{(window.dataLayer=window.dataLayer||[]).push({event:name,...data})}
function loadState(){
 const fb={qty:products.map(()=>0),stars:[]}
 try{
  const raw=JSON.parse(localStorage.getItem('webon1')||'null')
  if(!Array.isArray(raw?.qty)||!Array.isArray(raw?.stars))return fb
  return{qty:products.map((_,i)=>Number.isSafeInteger(raw.qty[i])&&raw.qty[i]>0?raw.qty[i]:0),stars:[...new Set(raw.stars.filter(i=>Number.isInteger(i)&&i>=0&&i<products.length))]}
 }catch{return fb}
}
let state=loadState()
function sync(){
 const nBolsa=state.qty.reduce((a,b)=>a+b,0)
 $('count').textContent=nBolsa
 try{localStorage.webon1=JSON.stringify(state)}catch{}
}
function show(html){
 modal.classList.remove('studio','basket')
 document.querySelector('article').innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
modal.addEventListener('click',e=>{if(e.target!==modal)return;const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()})
function rows(ids){
 return ids.map(i=>`<button class="line" onclick="detail(${i})"><img src="${art(i)}" ${dims(i)} alt="" loading="lazy" decoding="async"><span>${products[i].name}</span>S/ ${products[i].price}</button>`).join('')||'<p>Sin resultados. Prueba con “luz” o “cables”.</p>'
}
function searchPanel(){
 show('<h2>Buscar</h2><input type="search" id="query" aria-label="Buscar productos" placeholder="Producto o necesidad"><div id="matches" style="display:grid"></div>')
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 $('query').oninput=()=>{$('matches').innerHTML=rows(products.map((p,i)=>i).filter(i=>normalize(products[i].name+' '+need(i)).includes(normalize($('query').value.trim()))))}
 $('query').oninput()
 $('query').focus()
}
function saved(){
 show('<h2>Guardados</h2>'+(state.stars.length?rows(state.stars):'<p>Guarda una pieza desde su ficha para volver a verla aquí.</p><button class="primary" onclick="guide()">Encontrar una pieza</button>'))
}
function guide(){
 show('<small>Guía</small><h2>¿Qué quieres resolver?</h2>'+products.map((p,i)=>`<button class="line" onclick="detail(${i})">${need(i)}</button>`).join(''))
}
function detail(i){
 const p=products[i]
 track('view_item',{item:p.id})
 show(`<small>${p.section} · Ficha de muestra</small><h2>${p.name}</h2>${exploded(i)}
 <p class="note">${p.note||'Imagen referencial generada con IA. Te mostramos fotos del producto real antes de que compres.'}</p>
 <p>${p.use}</p><div class="actions"><button class="primary" onclick="change(${i},1)">Agregar · S/ ${p.price}</button><button class="outline" id="save"></button></div>
 <h3>¿Te sirve?</h3><p>${checks[i]||'¿Esto resuelve lo que buscas? Revisa abajo qué confirmar y sus límites.'}</p><div class="actions"><button class="outline" onclick="answer(true)">Sí</button><button class="outline" onclick="answer(false)">No o tengo dudas</button></div>
 <p id="result" aria-live="polite"></p><h3>Qué revisar</h3><p>${p.toCheck}</p><h3>Sus límites</h3><p>${p.notDoes}</p><h3>Preguntas frecuentes</h3>${FAQ.map(([q,r])=>`<details><summary>${q}</summary><p>${r}</p></details>`).join('')}<div class="actions"><button class="outline" onclick="shareLink(${i})">Copiar enlace de esta ficha</button><button class="outline" onclick="guide()">Ver otras necesidades</button></div>`)
 modal.classList.add("studio")
 if(layers[i])inspectPart(i,0)
 const mark=()=>$('save').textContent=state.stars.includes(i)?'Quitar de guardados':'Guardar'
 mark()
 $('save').onclick=()=>{state.stars=state.stars.includes(i)?state.stars.filter(j=>j!==i):[...state.stars,i];sync();mark()}
}
const FAQ=[['¿Cuánto demora la entrega?','Se confirma por WhatsApp según disponibilidad. Todavía no prometemos plazos que no podamos cumplir.'],['¿Cuánto cuesta el envío?','Depende del distrito. Lo cotizamos por WhatsApp antes de que pagues.'],['¿Puedo cambiarlo o devolverlo?','Habrá una política de cambios y devoluciones publicada antes de vender (borrador por completar).'],['¿Las fotos son del producto real?','Son referenciales. Antes de venderte, confirmamos el modelo y te mostramos fotos reales.']]
function shareLink(i){const u=location.href.split('#')[0]+'#p='+products[i].id;navigator.clipboard?.writeText(u).then(()=>{$('save').textContent='Enlace copiado'},()=>{prompt('Copia este enlace',u)})}
function openFromHash(){const m=location.hash.match(/^#p=(.+)$/);const i=m?products.findIndex(p=>p.id===decodeURIComponent(m[1])):-1;if(i>=0)detail(i)}
addEventListener('hashchange',openFromHash)
function answer(ok){
 $('result').textContent=ok?'Parece que cumples lo básico. Los datos técnicos siguen por confirmar: revisa también los límites del producto.':'Antes de comprar, confirma los requisitos indicados abajo.'
}
function change(i,d){
 if(d>0)track('add_to_cart',{item:products[i].id,price:products[i].price})
 state.qty[i]=Math.max(0,state.qty[i]+d)
 sync()
 bag()
}
function bag(){
 const items=products.map((p,i)=>i).filter(i=>state.qty[i])
 if(!items.length){show('<h2>Tu bolsa está vacía</h2><button class="primary" onclick="modal.close()">Seguir explorando</button>');modal.classList.add('basket');return}
 const subtotal=items.reduce((s,i)=>s+products[i].price*state.qty[i],0)
 const discount=PROMO.enabled&&items.length>=2?subtotal/10:0
 const total=(subtotal-discount).toFixed(2)
 const options=(list,value,ph)=>`<option value="">${ph}</option>`+list.map(x=>`<option ${x===value?'selected':''}>${x}</option>`).join('')
 show(`<h2>Tu bolsa</h2>${items.map(i=>`<div class="line"><span>${products[i].name}<br>S/ ${products[i].price*state.qty[i]}</span><button class="outline" aria-label="Quitar una unidad" onclick="change(${i},-1)">−</button>${state.qty[i]}<button class="outline" aria-label="Sumar una unidad" onclick="change(${i},1)">+</button></div>`).join('')}
 <label>Distrito<select onchange="zone=this.value">${options(DISTRICTS,zone,'Elige tu distrito')}</select></label>
 <label>Forma de pago preferida (opcional)<select onchange="payment=this.value">${options(['Yape / Plin','Contra entrega','Tarjeta'],payment,PAGO_DEFECTO)}</select></label><p>Los medios de pago se confirman por WhatsApp: todavía no se cobra en esta página.</p>
 <p>Productos S/ ${subtotal}<br>${discount?"Oferta de ejemplo 10% · −S/ "+discount.toFixed(2)+"<br>":""}Envío: por cotizar</p><h3>Subtotal S/ ${total}</h3>
 <label class="consent"><input type="checkbox" id="accept" ${accepted?'checked':''} onchange="accepted=this.checked"> <span>Acepto los <a href="#" onclick="policy('Términos y condiciones',true);return false">Términos</a> y he leído la <a href="#" onclick="policy('Privacidad',true);return false">Política de privacidad</a>.</span></label>
 <p id="problem" role="alert" style="color:#ff8a5c"></p>
 <button id="prepare" class="primary">Preparar pedido para WhatsApp</button><p>Demo: no cobra ni envía nada automáticamente.</p>`)
 modal.classList.add('basket')
 track('begin_checkout',{items:items.map(i=>products[i].id)})
 $('prepare').onclick=()=>{
 if(!zone){$('problem').textContent='Elige tu distrito.';return}
 if(!$('accept').checked){$('problem').textContent='Para preparar el pedido, acepta los Términos y la Política de privacidad.';return}
 const text=['Hola, '+TIENDA+'. Quisiera cotizar este pedido de ejemplo:',...items.map(i=>state.qty[i]+' × '+products[i].name),...(discount?['Oferta de ejemplo: S/ '+discount.toFixed(2)]:[]),'Subtotal: S/ '+total,'Envío: por cotizar','Distrito: '+zone,'Pago preferido: '+(payment||PAGO_DEFECTO),'Acepté los Términos y la Política de privacidad ('+new Date().toLocaleString('es-PE')+')'].join('\n')
 track('whatsapp_click',{items:items.map(i=>products[i].id)})
 if(WHATSAPP){window.open('https://wa.me/'+WHATSAPP.replace(/\D/g,'')+'?text='+encodeURIComponent(text),'_blank','noopener');return}
 show('<h2>Pedido de ejemplo</h2><p>Falta configurar el número de WhatsApp. Por ahora puedes copiar el texto.</p><textarea readonly rows="9" id="message" aria-label="Resumen"></textarea><button id="copy" class="primary">Copiar mensaje</button><button class="outline" onclick="bag()">Editar bolsa</button>')
 $('message').value=text
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('message').value);$('copy').textContent='Copiado'}catch{$('message').select();$('copy').textContent='Copia el texto seleccionado'}}
 }
}
function policy(t,volver){show(politicaHTML(t,volver))}
sync()
const headlines=['Luz para tu <i>escritorio.</i>','Carga a tu <i>altura.</i>','Tus ideas en <i>papel.</i>','Luz a tu <i>paso.</i>','Cada cable en <i>su lugar.</i>']
const descriptions=['Ilumina el teclado desde el borde de tu monitor y libera espacio en la mesa.','Apoya el celular, ajusta el ángulo y cárgalo mientras trabajas.','Imprime una nota o un dibujo desde tu celular con papel térmico, sin tinta.','Una barra que se enciende al detectar movimiento. Para ese pasillo que cruzas a oscuras.','Sujeta las puntas con imanes y tenlas a mano cuando vuelvas al escritorio.']
const money=n=>'S/ '+n.toFixed(2).replace(/\.00$/,'')
const art=i=>products[i].image||i+'.webp'
const dims=i=>{const s=products[i].img||(i===1?[1800,1013]:[627,627]);return 'width="'+s[0]+'" height="'+s[1]+'"'}
const stage=$('stage')
let playing=false
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let timer,unit,lastIndex=0,walkEnd
function measure(){
 unit=Math.max(230,innerHeight*.45)
 $('trail').style.height=stage.offsetHeight+(reduced?0:unit*(groups[group].length-1))+'px'
}
window.addEventListener('resize',measure)
window.addEventListener('scroll',()=>{
 if(reduced||modal.open)return
 const distance=58-$('trail').getBoundingClientRect().top
 const end=groups[group].length-1
 const progress=Math.min(end,Math.max(0,distance/unit))
 const index=Math.round(progress)
 if(index!==lastIndex){
  lastIndex=index
  featureProduct(index)
 }
 if(distance>0&&distance<unit*end){
  moveWalker(progress/end)
  schedule()
 }
},{passive:true})
function moveWalker(fraction){
 $('walker').style.left=fraction*100+'%'
 $('walker').classList.add('moving')
 clearTimeout(walkEnd)
 walkEnd=setTimeout(()=>$('walker').classList.remove('moving'),950)
}
function selectSlide(index){
 if(!reduced&&window.scrollY>0){
  lastIndex=index
  window.scrollTo({top:$('trail').offsetTop-58+unit*index,behavior:'instant'})
 }
 featureProduct(index)
}
function schedule(){
 clearTimeout(timer)
 $('pause').textContent=playing?'Ⅱ':'▶'
 $('pause').setAttribute('aria-label',playing?'Pausar carrusel':'Reproducir carrusel')
 if(playing)timer=setTimeout(()=>{
  if(stage.getBoundingClientRect().top>120||document.hidden||modal.open||stage.getBoundingClientRect().bottom<120||stage.matches(':focus-within')&&document.activeElement!==$('pause'))schedule()
  else step(1)
 },6500)
}
function togglePlay(){playing=!playing;schedule()}
function mode(n,go=true){
 group=n
 lastIndex=0
 measure()
 document.body.classList.toggle('light',n!==0)
 document.querySelectorAll('nav button').forEach((b,i)=>{
  const selected=[2,0,1][i]===n
  b.classList.toggle('active',selected)
  b.setAttribute('aria-pressed',selected)
 })
 $('thumbs').innerHTML=groups[n].map((i,k)=>`<button aria-label="${products[i].name}" onclick="selectSlide(${k})"><img alt="" src="${art(i)}" ${dims(i)}></button>`).join('')
 buildOrbit()
 featureProduct(0)
 catalog(n)
 if($('duos'))$('duos').innerHTML=[[3,4,'Orden y luz'],[1,0,'Escritorio equipado']].map(([a,b,name])=>{
  const sum=products[a].price+products[b].price
  return `<div class="pack"><div class="pair">${[a,b].map(i=>`<button onclick="detail(${i})" aria-label="${products[i].name}"><img alt="" src="${art(i)}" ${dims(i)} loading="lazy" decoding="async"></button>`).join('')}</div><div><h3>${name}</h3><p>${products[a].name} + ${products[b].name}</p><del>${money(sum)}</del> · Ahorras ${money(sum/10)}<br><button class="primary" onclick="combo(${a},${b})">Agregar combo · ${money(sum*.9)}</button></div></div>`
 }).join('')
 if(go)window.scrollTo({top:$('trail').offsetTop-58,behavior:'instant'})
}
function combo(a,b){state.qty[a]++;change(b,1)}
function catalog(n){
 $('title').textContent='Catálogo'
 $('filters').innerHTML=['Innovación','Virales','Todos'].map((name,i)=>`<button class="outline ${i===n?'active':''}" onclick="catalog(${i})">${name}</button>`).reverse().join('')
 $('cards').innerHTML=groups[n].map(i=>`<div><button class="card" onclick="detail(${i})"><img src="${art(i)}" ${dims(i)} alt="" loading="lazy" decoding="async"><b>${products[i].name}</b></button><button class="outline" onclick="change(${i},1)">Agregar · S/ ${products[i].price}</button></div>`).join('')
}
function featureProduct(k){
 current=groups[group][k]
 const p=products[current]
 document.body.classList.toggle('light',p.universe==='light')
 positionOrbit(k)
 moveWalker(groups[group].length>1?k/(groups[group].length-1):0)

 if(headlines[current]!==undefined)$('headline').innerHTML=headlines[current];else $('headline').textContent=p.name
 $('label').textContent=p.section+' / '+p.name
 $('intro').textContent=descriptions[current]||p.use
 $('buy').textContent='Agregar a la bolsa · S/ '+p.price
 $('position').textContent='0'+(k+1)+' / 0'+groups[group].length
 Array.from($('thumbs').children).forEach((b,j)=>b.setAttribute('aria-pressed',j===k))
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(const id of ['headline','intro'])$(id).animate([{opacity:0,translate:'16px 0'},{opacity:1,translate:'0 0'}],{duration:550,easing:'ease-out'})
 }
 schedule()
}
function step(d){
 const list=groups[group]
 selectSlide((list.indexOf(current)+d+list.length)%list.length)
}
document.addEventListener('keydown',e=>{
 if(!modal.open&&stage.getBoundingClientRect().top<120&&stage.getBoundingClientRect().bottom>100&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowLeft'?-1:1)
})
const orbit=$('orbit')
let dragStart=null,dragDistance=0
function buildOrbit(){
 orbit.innerHTML=groups[group].map((i,j)=>`<button aria-label="${products[i].name}" onclick="openSlide(${j},event)"><img draggable="false" alt="" src="${art(i)}" ${dims(i)}></button>`).join('')
}
function openSlide(index,event){
 if(event.detail&&Math.abs(dragDistance)>12)return
 if(groups[group][index]===current)detail(current)
 else selectSlide(index)
}
function positionOrbit(index){
 const length=groups[group].length
 Array.from(orbit.children).forEach((card,j)=>{
  let offset=j-index
  if(offset>length/2)offset-=length
  if(offset< -length/2)offset+=length
  card.style.setProperty('--offset',offset)
  card.style.setProperty('--depth',Math.abs(offset))
  card.setAttribute('aria-current',offset===0)
 })
}
orbit.addEventListener('pointerdown',e=>{
 dragStart=e.clientX
 dragDistance=0
 e.target.closest('button')?.setPointerCapture(e.pointerId)
})
orbit.addEventListener('pointermove',e=>{
 if(dragStart===null)return
 dragDistance=e.clientX-dragStart
 orbit.style.translate=Math.max(-90,Math.min(90,dragDistance/2))+'px'
})
function release(e){
 if(dragStart===null)return
 dragStart=null
 orbit.style.translate=''
 if(e.type==='pointerup'&&Math.abs(dragDistance)>38)step(dragDistance<0?1:-1)
}
orbit.addEventListener('pointerup',release)
orbit.addEventListener('pointercancel',release)
function enter(){
 show('<h2>Mi cuenta</h2><p>Sesión de invitado en este navegador. No hay cuentas reales en la demo.</p><button class="outline" onclick="saved()">Mis guardados · '+state.stars.length+'</button><button class="primary" onclick="bag()">Mi bolsa · '+$('count').textContent+'</button>')
}
mode(2,false)
if(!PROMO.enabled){document.querySelector('.offer')?.remove();$('packs')?.remove()}
const waBtn=$('wa')
if(WHATSAPP){waBtn.hidden=false;waBtn.href='https://wa.me/'+WHATSAPP.replace(/\D/g,'')+'?text='+encodeURIComponent('Hola, '+TIENDA+'. Tengo una consulta sobre un producto.');waBtn.onclick=()=>track('whatsapp_click',{from:'floating'})}
openFromHash()
