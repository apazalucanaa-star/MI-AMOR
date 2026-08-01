// ============================================================
//  Setup.gs — Inicialización de Google Sheets
//  "Para Ti, Mi Amor" — Ejecutar UNA SOLA VEZ
//
//  INSTRUCCIONES:
//  1. Abre Google Sheets → Extensiones → Apps Script
//  2. Pega este archivo junto con Code.gs
//  3. Selecciona la función "crearEstructuraHoja"
//  4. Haz clic en ▶ Ejecutar
//  5. Luego ejecuta "insertarDatosDemostracion" para ver ejemplos
// ============================================================

// ── COLUMNAS DE LA TABLA ────────────────────────────────────
// Estas son las 8 columnas de la base de datos:
// id | seccion | titulo | contenido | imagen_url | fecha | orden | activo

var COLUMNAS = [
  'id',
  'seccion',
  'titulo',
  'contenido',
  'imagen_url',
  'fecha',
  'orden',
  'activo'
];

var NOMBRE_HOJA = 'Contenido';

// ── CREAR ESTRUCTURA DE LA HOJA ─────────────────────────────
function crearEstructuraHoja() {
  var ss    = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(NOMBRE_HOJA);

  // Si ya existe, preguntar antes de recrear
  if (sheet) {
    var respuesta = Browser.msgBox(
      '⚠ La hoja "' + NOMBRE_HOJA + '" ya existe.',
      '¿Deseas limpiarla y recrear la estructura? (Los datos existentes se perderán)',
      Browser.Buttons.YES_NO
    );
    if (respuesta !== 'yes') {
      Browser.msgBox('Operación cancelada. La hoja no fue modificada.');
      return;
    }
    sheet.clear();
  } else {
    sheet = ss.insertSheet(NOMBRE_HOJA);
  }

  // ── Escribir cabeceras ──────────────────────────────────
  sheet.getRange(1, 1, 1, COLUMNAS.length).setValues([COLUMNAS]);

  // ── Estilos de cabecera ─────────────────────────────────
  var headerRange = sheet.getRange(1, 1, 1, COLUMNAS.length);
  headerRange
    .setBackground('#C06080')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold')
    .setFontSize(11)
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle');

  // ── Congelar primera fila ───────────────────────────────
  sheet.setFrozenRows(1);
  sheet.setRowHeight(1, 38);

  // ── Anchos de columna ───────────────────────────────────
  sheet.setColumnWidth(1, 140);  // id
  sheet.setColumnWidth(2, 110);  // seccion
  sheet.setColumnWidth(3, 200);  // titulo
  sheet.setColumnWidth(4, 380);  // contenido
  sheet.setColumnWidth(5, 300);  // imagen_url
  sheet.setColumnWidth(6, 120);  // fecha
  sheet.setColumnWidth(7,  80);  // orden
  sheet.setColumnWidth(8,  80);  // activo

  // ── Validación de datos: columna "seccion" ──────────────
  var seccionRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['mensaje', 'poema', 'galeria'], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, 2, 1000, 1).setDataValidation(seccionRule);

  // ── Validación de datos: columna "activo" ───────────────
  var activoRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['TRUE', 'FALSE'], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, 8, 1000, 1).setDataValidation(activoRule);

  // ── Color de filas alternas (zebra) ─────────────────────
  var zebraRange = sheet.getRange(2, 1, 1000, COLUMNAS.length);
  zebraRange.setBackground('#FFF5F7');

  // ── Borde exterior ──────────────────────────────────────
  headerRange.setBorder(true, true, true, true, true, true, '#C06080',
    SpreadsheetApp.BorderStyle.SOLID_MEDIUM);

  // ── Activar la hoja ─────────────────────────────────────
  ss.setActiveSheet(sheet);

  Logger.log('✅ Hoja "' + NOMBRE_HOJA + '" creada correctamente con ' + COLUMNAS.length + ' columnas.');
  Browser.msgBox(
    '✅ ¡Listo!',
    'La hoja "' + NOMBRE_HOJA + '" fue creada correctamente.\n\n' +
    'Columnas: ' + COLUMNAS.join(', ') + '\n\n' +
    'Ahora puedes ejecutar "insertarDatosDemostracion" para ver ejemplos,\n' +
    'o ir directamente a desplegar el script como Web App.',
    Browser.Buttons.OK
  );
}

// ── INSERTAR DATOS DE DEMOSTRACIÓN ─────────────────────────
function insertarDatosDemostracion() {
  var ss    = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(NOMBRE_HOJA);

  if (!sheet) {
    Browser.msgBox('❌ Error', 'Primero ejecuta "crearEstructuraHoja".', Browser.Buttons.OK);
    return;
  }

  var hoy = Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd');

  // Datos de ejemplo
  // [id, seccion, titulo, contenido, imagen_url, fecha, orden, activo]
  var datos = [
    // MENSAJES
    [
      Date.now() + 1,
      'mensaje',
      'Porque eres mi luz',
      'Cada mañana que abro los ojos, lo primero que pienso eres tú. Tu sonrisa ilumina los días más grises y convierte cada momento en algo especial.',
      '',
      hoy,
      1,
      'TRUE'
    ],
    [
      Date.now() + 2,
      'mensaje',
      'Gracias por existir',
      'Gracias por esas risas que nos dan dolor de barriga, por los abrazos que no quiero soltar, por hacer de lo ordinario algo extraordinario.',
      '',
      hoy,
      2,
      'TRUE'
    ],
    [
      Date.now() + 3,
      'mensaje',
      'Mi lugar favorito',
      'Mi lugar favorito en el mundo no es un lugar, es estar a tu lado. Contigo en cualquier rincón del universo ya es el paraíso.',
      '',
      hoy,
      3,
      'TRUE'
    ],

    // POEMAS
    [
      Date.now() + 4,
      'poema',
      'A tu manera',
      'Hay palabras que no caben\nen ningún diccionario,\nlas que guardo solo para ti\ncuando el mundo está callado.\n\nEres el verso que no planeé,\nel poema que me escribió el alma.',
      '',
      '',
      1,
      'TRUE'
    ],
    [
      Date.now() + 5,
      'poema',
      'Eternamente',
      'Si el tiempo fuera un río\ny yo pudiera detenerlo,\nelegiría siempre este instante:\ntú, yo, y este silencio nuestro.',
      '',
      '',
      2,
      'TRUE'
    ],

    // GALERÍA
    [
      Date.now() + 6,
      'galeria',
      'Nuestro primer viaje',
      '',
      'https://picsum.photos/seed/amor1/400/400',
      '2023-08-15',
      1,
      'TRUE'
    ],
    [
      Date.now() + 7,
      'galeria',
      'Una tarde perfecta',
      '',
      'https://picsum.photos/seed/amor2/400/400',
      '2023-11-20',
      2,
      'TRUE'
    ],
    [
      Date.now() + 8,
      'galeria',
      'Sonriendo juntos',
      '',
      'https://picsum.photos/seed/amor3/400/400',
      '2024-01-05',
      3,
      'TRUE'
    ],
  ];

  sheet.getRange(2, 1, datos.length, COLUMNAS.length).setValues(datos);

  Logger.log('✅ ' + datos.length + ' registros de demostración insertados.');
  Browser.msgBox(
    '✅ ¡Datos insertados!',
    datos.length + ' registros de demostración agregados:\n' +
    '• 3 mensajes románticos\n' +
    '• 2 poemas\n' +
    '• 3 fotos de galería\n\n' +
    'Ahora despliega el script como Web App (Desplegar → Administrar despliegues).',
    Browser.Buttons.OK
  );
}

// ── LIMPIAR TODOS LOS DATOS (mantiene cabeceras) ────────────
function limpiarDatos() {
  var ss    = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(NOMBRE_HOJA);
  if (!sheet) { Logger.log('Hoja no encontrada'); return; }

  var lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.deleteRows(2, lastRow - 1);
    Logger.log('✅ Datos limpiados. Cabeceras conservadas.');
  } else {
    Logger.log('ℹ La hoja ya está vacía.');
  }
}
