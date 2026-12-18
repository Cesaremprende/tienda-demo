// Datos de EJEMPLO. Todo lo marcado "por confirmar" debe verificarse con el proveedor y con una muestra antes de vender.
const PRODUCTS = [
  {
    id: 'barra-luz', code: '01', name: 'Barra de luz para monitor', section: 'Innovación', universe: 'dark', accent: '#C4E326', price: 119,
    use: 'Se coloca sobre el borde del monitor para iluminar el escritorio.',
    toCheck: 'Grosor de monitor compatible, tipo de alimentación y regulación de brillo: por confirmar.',
    notDoes: 'No reemplaza la luz principal de toda la habitación.'
  },
  {
    id: 'soporte-plegable', code: '02', name: 'Soporte y carga plegable', section: 'Innovación', universe: 'dark', accent: '#C4E326', price: 95,
    use: 'Mantiene el celular a la vista y, según el modelo, lo carga sin cable.',
    toCheck: 'Compatibilidad con tu celular y tu funda, y la potencia de carga: por confirmar. Si trae adaptador, también por confirmar.',
    notDoes: 'No funciona como batería de respaldo ni carga laptops.'
  },
  {
    id: 'miniimpresora', code: '03', name: 'Miniimpresora térmica', section: 'Innovación', universe: 'dark', accent: '#C4E326', price: 89,
    use: 'Imprime notas, listas y etiquetas en papel térmico, sin tinta.',
    toCheck: 'Aplicación, conexión, ancho de papel y si incluye un rollo: por confirmar. El cable de la foto puede no venir incluido.',
    notDoes: 'No imprime a color ni reemplaza una impresora de documentos A4.'
  },
  {
    id: 'luz-sensor', code: '04', name: 'Luz con sensor de movimiento', section: 'Virales', universe: 'light', accent: '#F26A1B', price: 49,
    use: 'Da luz de paso al detectar movimiento en clósets, pasillos o escaleras.',
    toCheck: 'Alcance del sensor, tiempo de encendido, tipo de carga y forma de fijación: por confirmar.',
    notDoes: 'No ilumina una habitación completa ni se debe usar a la intemperie sin confirmar su resistencia al agua.'
  },
  {
    id: 'organizador-cables', code: '05', name: 'Organizador de cables magnético', section: 'Virales', universe: 'light', accent: '#F26A1B', price: 35,
    use: 'Mantiene las puntas de los cables a mano en el borde del escritorio.',
    toCheck: 'Grosor de cable admitido, tipo de fijación y cantidad de piezas: por confirmar.',
    notDoes: 'No oculta regletas grandes ni repara cables dañados.'
  }
];
const DISTRICTS = ['Ate','Barranco','Breña','Chorrillos','Jesús María','La Molina','La Victoria','Lima (Cercado)','Lince','Los Olivos','Magdalena del Mar','Miraflores','Pueblo Libre','San Borja','San Isidro','San Juan de Lurigancho','San Juan de Miraflores','San Luis','San Miguel','Santa Anita','Santiago de Surco','Surquillo','Villa El Salvador','Otro distrito'];
