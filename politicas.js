// BORRADORES. No son asesoría legal: un abogado o contador debe revisarlos antes de vender.
// Todo lo que está entre ⟦ ⟧ es un dato que falta y se muestra resaltado en la web.
// Completa primero EMPRESA; los textos se rellenan solos.
const EMPRESA = {
  nombre: '',      // razón social o nombre con el que vendes
  ruc: '',
  direccion: '',   // dirección comercial
  correo: '',
  horario: '',     // ej. lunes a sábado, 9 a 18 h
  plazoCambio: '', // ej. 7 días calendario desde la entrega
  plazoRespuesta: '' // ej. 2 días hábiles
}
const f = (v, pista) => v ? v : '⟦COMPLETAR: ' + pista + '⟧'
const POLITICAS = {
  'Cambios y devoluciones': () => [
    ['Quién puede pedirlo', 'Quien recibió un producto con falla de fábrica o distinto al que pidió. ⟦COMPLETAR: otros casos que aceptes, según la política de tu proveedor⟧'],
    ['Plazo', 'Hasta ' + f(EMPRESA.plazoCambio, 'plazo en días desde la entrega') + '.'],
    ['Cómo pedirlo', 'Escríbenos por WhatsApp con tu número de pedido y fotos o un video corto del problema.'],
    ['Qué pasa después', 'Revisamos tu caso y te respondemos en ' + f(EMPRESA.plazoRespuesta, 'tiempo de respuesta') + '. Si corresponde, cambiamos el producto o devolvemos el dinero al mismo medio de pago.'],
    ['Costo del envío del cambio', '⟦COMPLETAR: quién lo paga en cada caso⟧'],
    ['Lo que no cubre', 'Daños por mal uso o golpes después de la entrega. ⟦COMPLETAR: otras exclusiones⟧'],
  ],
  'Privacidad': () => [
    ['Qué datos pedimos', 'Nombre, distrito, dirección de entrega y teléfono, para coordinar y entregar tu pedido. La forma de pago preferida es opcional.'],
    ['Para qué los usamos', 'Solo para confirmar tu pedido, coordinar el envío y atender cambios o reclamos. ⟦COMPLETAR: si vas a escribirles para ofrecer otros productos, debe ser con su permiso aparte⟧'],
    ['Quién los recibe', 'La persona que atiende la tienda y, si hace falta para entregarte el pedido, el servicio de reparto. Los mensajes viajan por WhatsApp, que tiene sus propias condiciones.'],
    ['En tu dispositivo', 'La bolsa y tus productos guardados se almacenan en tu navegador para que no se pierdan. Puedes borrarlos limpiando los datos del sitio.'],
    ['Cookies y rastreo', 'Hoy esta página no usa cookies de publicidad ni de analítica, y sus tipografías se cargan desde el mismo sitio, sin contactar a terceros. ⟦COMPLETAR: actualizar este párrafo si agregas analítica o un píxel de anuncios⟧'],
    ['Cuánto tiempo los guardamos', '⟦COMPLETAR: plazo y motivo; confírmalo con tu contador por las obligaciones tributarias⟧'],
    ['Tus derechos', 'Puedes pedir ver, corregir o borrar tus datos escribiendo a ' + f(EMPRESA.correo, 'correo de contacto') + '.'],
    ['Registro de datos personales', '⟦COMPLETAR: consulta con un abogado si tu tienda debe inscribir su banco de datos⟧'],
  ],
  'Términos y condiciones': () => [
    ['Quién vende', f(EMPRESA.nombre, 'nombre o razón social') + ', RUC ' + f(EMPRESA.ruc, 'RUC') + '.'],
    ['Precios', 'Los precios están en soles. ⟦COMPLETAR: indica si incluyen IGV⟧ El costo de envío se te informa antes de pagar.'],
    ['Cómo se confirma un pedido', 'Armar la bolsa no es una compra. El pedido se confirma por WhatsApp cuando acordamos disponibilidad, envío y pago.'],
    ['Entregas', 'Los plazos son estimados y se confirman por distrito. ⟦COMPLETAR: plazos reales⟧'],
    ['Imágenes', 'Las imágenes son referenciales y algunas fueron generadas con inteligencia artificial. Antes de comprar te mostramos fotos del producto real.'],
    ['Garantía y reclamos', 'Rigen la política de Cambios y devoluciones y el Libro de Reclamaciones. ⟦COMPLETAR: garantía real de cada producto⟧'],
    ['Ley aplicable', 'Leyes de Perú. ⟦COMPLETAR: revisión legal⟧'],
  ],
  'Libro de Reclamaciones': () => [
    ['Cómo presentar un reclamo', '⟦COMPLETAR: enlace o formulario de tu Libro de Reclamaciones virtual. Pregunta a tu abogado o contador cómo debe ofrecerse en una tienda online⟧'],
    ['Contacto', f(EMPRESA.correo, 'correo de contacto')],
  ],
  'Contacto': () => [
    ['Empresa', f(EMPRESA.nombre, 'nombre o razón social')],
    ['RUC', f(EMPRESA.ruc, 'RUC')],
    ['Dirección comercial', f(EMPRESA.direccion, 'dirección')],
    ['Correo', f(EMPRESA.correo, 'correo')],
    ['WhatsApp', (typeof WHATSAPP !== 'undefined' && WHATSAPP) ? '+' + WHATSAPP : '⟦COMPLETAR: WhatsApp (se define en app.js)⟧'],
    ['Horario de atención', f(EMPRESA.horario, 'horario')],
  ]
}
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const marca = s => esc(s).replace(/⟦(.*?)⟧/g, '<mark>[$1]</mark>')
function politicaHTML(t, volver) {
  const sec = POLITICAS[t]
  if (!sec) return '<p>' + esc(t) + '</p>'
  return '<h2>' + esc(t) + '</h2><p class="note"><mark>Borrador.</mark> Lo resaltado falta por completar y un profesional debe revisarlo antes de vender.</p>' +
    sec().map(([h, x]) => '<h3>' + esc(h) + '</h3><p>' + marca(x) + '</p>').join('') +
    (volver ? '<button class="primary" onclick="bag()">Volver a la bolsa</button> ' : '') + '<button class="outline" onclick="modal.close()">Cerrar</button>'
}
