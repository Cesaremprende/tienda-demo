const layers=[
 [
  ['Cuerpo y pinza','Material por confirmar','La pinza sostiene la barra sobre el borde del monitor. Comprueba el grosor del marco.'],
  ['Módulo LED','Material por confirmar','Los puntos de luz se distribuyen a lo largo de la pantalla para iluminar la mesa.'],
  ['Difusor','Material por confirmar','Suaviza los puntos luminosos para repartir la luz sobre el teclado.']
 ],
 [
  ['Superficie de apoyo','Material por confirmar','La cara circular mantiene el teléfono apoyado sobre el centro de carga.'],
  ['Bobina','Material por confirmar','Transfiere energía por inducción a teléfonos compatibles. Una funda muy gruesa puede interferir.'],
  ['Brazo plegable','Material por confirmar','La bisagra permite ajustar la inclinación y plegar el soporte para transportarlo.']
 ],
 [
  ['Tapa','Material por confirmar','Protege el rollo y se abre para cambiar el papel.'],
  ['Rollo','Material por confirmar','El calor oscurece el recubrimiento del papel para crear texto o dibujos.'],
  ['Cabezal y rodillo','Material por confirmar','El rodillo hace avanzar el papel mientras el cabezal calienta puntos individuales.']
 ],
 [
  ['Difusor','Material por confirmar','La cubierta translúcida reparte la luz de los diodos en una franja continua.'],
  ['LED y sensor','Material por confirmar','El sensor infrarrojo detecta movimiento y activa la luz cuando está oscuro.'],
  ['Carcasa','Material por confirmar','La base protege el circuito y sirve de apoyo para el montaje magnético.']
 ],
 [
  ['Clips','Material por confirmar','Cada clip sujeta un cable y permite retirarlo de la base.'],
  ['Imanes','Material por confirmar','Mantienen cada clip en su sitio y permiten separarlo al tirar del cable.'],
  ['Base','Material por confirmar','Fija el conjunto sobre una superficie lisa y limpia.']
 ]
]
function exploded(i){
 if(!layers[i])return `<figure class="plain"><img alt="${products[i].name}" src="${art(i)}" ${dims(i)} decoding="async"></figure>`
 return `<section class="explorer"><div class="model" id="model" style="--sheet:url(layers${i}.webp)">
 ${layers[i].map(([name],j)=>`<button aria-label="${name}" class="slice" style="--row:${j}" onclick="inspectPart(${i},${j})"><span>${j+1}</span></button>`).join('')}
 <img class="whole" alt="${products[i].name}" src="${art(i)}" ${dims(i)} decoding="async"></div>
 <div class="partText"><button class="outline" id="assemble" onclick="assemble()">Ver armado</button>
 <div class="tabs">${layers[i].map(([name],j)=>`<button onclick="inspectPart(${i},${j})">${j+1}. ${name}</button>`).join('')}</div>
 <div id="partInfo" aria-live="polite"></div><p class="note">Despiece conceptual: las piezas y materiales reales están por confirmar con el proveedor.</p></div></section>`
}
function assemble(){
 const closed=$('model').classList.toggle('closed')
 $('assemble').textContent=closed?'Separar piezas':'Ver armado'
}
function inspectPart(i,j){
 if($('model').classList.contains('closed'))assemble()
 document.querySelectorAll('.tabs button,.slice').forEach((b,k)=>b.setAttribute('aria-pressed',k%3===j))
 const [name,material,description]=layers[i][j]
 $('partInfo').innerHTML=`<h3>${name}</h3><b>${material}</b><p>${description}</p>`
}
