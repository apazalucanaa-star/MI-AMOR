// ============================================================
//  Code.gs — API Principal para "Para Ti, Mi Amor"
//  Google Apps Script — Web App
//
//  Despliegue: Ejecutar → Desplegar como aplicación web
//  - Ejecutar como: Yo (tu cuenta)
//  - Acceso: Cualquier persona
// ============================================================

// ── CONFIGURACIÓN ──────────────────────────────────────────
var SHEET_NAME = 'Contenido'; // Nombre de la hoja en Google Sheets

// ── CABECERAS CORS ─────────────────────────────────────────
function setCorsHeaders(output) {
  return output
    .setMimeType(ContentService.MimeType.JSON)
    .addHeader('Access-Control-Allow-Origin',  '*')
    .addHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    .addHeader('Access-Control-Allow-Headers', 'Content-Type');
}

// ── RESPUESTA JSON ──────────────────────────────────────────
function jsonResponse(data) {
  return setCorsHeaders(
    ContentService.createTextOutput(JSON.stringify(data))
  );
}

// ── GET — Leer datos ────────────────────────────────────────
function doGet(e) {
  try {
    var action = e && e.parameter ? (e.parameter.action || 'getAll') : 'getAll';

    // Ping para probar conexión
    if (action === 'ping') {
      return jsonResponse({ success: true, message: 'Conectado ✓' });
    }

    // getAll — devuelve todos los registros separados por sección
    if (action === 'getAll') {
      var all    = getAllRows();
      var result = { success: true, mensajes: [], poemas: [], galeria: [] };
      all.forEach(function(row) {
        var sec = (row.seccion || '').toLowerCase();
        if      (sec === 'mensaje') result.mensajes.push(row);
        else if (sec === 'poema')   result.poemas.push(row);
        else if (sec === 'galeria') result.galeria.push(row);
      });
      return jsonResponse(result);
    }

    // getBySection — filtra por sección
    if (action === 'getBySection') {
      var seccion = e.parameter.seccion || '';
      var rows    = getAllRows().filter(function(r) {
        return (r.seccion || '').toLowerCase() === seccion.toLowerCase();
      });
      return jsonResponse({ success: true, data: rows });
    }

    return jsonResponse({ success: false, error: 'Acción no reconocida: ' + action });

  } catch (err) {
    return jsonResponse({ success: false, error: err.toString() });
  }
}

// ── POST — Crear / Actualizar / Eliminar ────────────────────
function doPost(e) {
  try {
    var body    = JSON.parse(e.postData.contents);
    var action  = body.action || '';
    var data    = body.data   || {};

    if      (action === 'create') return jsonResponse(createRow(data));
    else if (action === 'update') return jsonResponse(updateRow(data));
    else if (action === 'delete') return jsonResponse(deleteRow(data));
    else if (action === 'ping')   return jsonResponse({ success: true });
    else return jsonResponse({ success: false, error: 'Acción desconocida: ' + action });

  } catch (err) {
    return jsonResponse({ success: false, error: err.toString() });
  }
}

// ── OBTENER TODOS LOS REGISTROS ─────────────────────────────
function getAllRows() {
  var sheet  = getSheet();
  var data   = sheet.getDataRange().getValues();
  var headers= data[0];
  var rows   = [];

  for (var i = 1; i < data.length; i++) {
    var row = {};
    headers.forEach(function(h, j) {
      row[h] = data[i][j];
    });
    // Convertir activo a booleano
    row.activo = (row.activo === true || row.activo === 'TRUE' || row.activo === 1);
    if (!row.id) continue; // Ignorar filas vacías
    rows.push(row);
  }
  return rows;
}

// ── CREAR FILA ──────────────────────────────────────────────
function createRow(data) {
  var sheet   = getSheet();
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];

  // Generar ID si no viene
  if (!data.id) {
    data.id = Date.now();
  }
  if (!data.fecha) {
    data.fecha = Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd');
  }

  var row = headers.map(function(h) {
    return data.hasOwnProperty(h) ? data[h] : '';
  });

  sheet.appendRow(row);
  return { success: true, id: data.id, message: 'Creado correctamente' };
}

// ── ACTUALIZAR FILA ─────────────────────────────────────────
function updateRow(data) {
  var sheet   = getSheet();
  var values  = sheet.getDataRange().getValues();
  var headers = values[0];
  var idCol   = headers.indexOf('id');

  for (var i = 1; i < values.length; i++) {
    // Comparar como string para evitar problemas de tipo
    if (String(values[i][idCol]) === String(data.id)) {
      headers.forEach(function(h, j) {
        if (data.hasOwnProperty(h)) {
          sheet.getRange(i + 1, j + 1).setValue(data[h]);
        }
      });
      return { success: true, message: 'Actualizado correctamente' };
    }
  }
  return { success: false, error: 'Registro no encontrado con id: ' + data.id };
}

// ── ELIMINAR FILA ───────────────────────────────────────────
function deleteRow(data) {
  var sheet   = getSheet();
  var values  = sheet.getDataRange().getValues();
  var headers = values[0];
  var idCol   = headers.indexOf('id');

  for (var i = 1; i < values.length; i++) {
    if (String(values[i][idCol]) === String(data.id)) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Eliminado correctamente' };
    }
  }
  return { success: false, error: 'Registro no encontrado con id: ' + data.id };
}

// ── OBTENER HOJA ────────────────────────────────────────────
function getSheet() {
  var ss    = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    throw new Error('No se encontró la hoja "' + SHEET_NAME + '". Ejecuta primero crearEstructuraHoja().');
  }
  return sheet;
}
