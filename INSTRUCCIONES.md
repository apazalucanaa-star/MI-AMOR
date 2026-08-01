# 📖 Guía de Configuración — "Para Ti, Mi Amor"

## Archivos del Proyecto

| Archivo | Descripción |
|---|---|
| `index.html` | Página principal del SPA |
| `style.css` | Estilos (día/noche, animaciones) |
| `app.js` | Lógica del frontend |
| `Code.gs` | API de Google Apps Script |
| `Setup.gs` | Script de inicialización de la hoja |

---

## PASO 1 — Crear Google Sheets y Apps Script

1. Ve a [sheets.google.com](https://sheets.google.com) y crea una hoja nueva.
2. Nómbrala como quieras (ej: **"Para Ti Mi Amor - DB"**).
3. En el menú, ve a **Extensiones → Apps Script**.
4. Se abre el editor de scripts.

---

## PASO 2 — Agregar los scripts

En el editor de Apps Script:

1. **Renombra** el archivo `Código.gs` existente a `Code.gs`  
   (haz clic en los tres puntos al lado del nombre → Cambiar nombre)

2. **Pega** todo el contenido de [`Code.gs`](./Code.gs) en ese archivo.

3. Haz clic en **"+"** para crear un nuevo archivo de script:
   - Nómbralo `Setup`
   - Pega todo el contenido de [`Setup.gs`](./Setup.gs)

4. Haz clic en 💾 **Guardar** (Ctrl + S).

---

## PASO 3 — Inicializar la hoja de cálculo

1. En el editor de Apps Script, selecciona la función **`crearEstructuraHoja`** en el menú desplegable.
2. Haz clic en ▶ **Ejecutar**.
3. La primera vez te pedirá **autorización** → haz clic en "Revisar permisos" → elige tu cuenta → "Permitir".
4. Aparecerá un mensaje de confirmación ✅.

> **Opcional:** Ejecuta también `insertarDatosDemostracion` para ver ejemplos en el sitio.

La hoja quedará con estas **8 columnas**:

| `id` | `seccion` | `titulo` | `contenido` | `imagen_url` | `fecha` | `orden` | `activo` |
|---|---|---|---|---|---|---|---|
| ID único | mensaje / poema / galeria | Título | Texto del mensaje | URL de foto | yyyy-mm-dd | 1, 2, 3... | TRUE/FALSE |

---

## PASO 4 — Desplegar como Web App

1. En el editor de Apps Script, haz clic en el botón azul **"Desplegar"** → **"Nuevo despliegue"**.
2. Configura:
   - **Tipo**: Aplicación web
   - **Descripción**: v1
   - **Ejecutar como**: Yo *(tu cuenta de Google)*
   - **Quién tiene acceso**: **Cualquier persona**
3. Haz clic en **"Desplegar"**.
4. Copia la **URL de la aplicación web** que aparece (empieza con `https://script.google.com/macros/s/...`).

> ⚠️ Si haces cambios en el script, debes crear un **nuevo despliegue** para que los cambios surtan efecto.

---

## PASO 5 — Conectar el frontend con el backend

1. Abre `index.html` en tu navegador.
2. Haz clic en el botón ✏️ **Editar** (esquina superior derecha).
3. Ve a la pestaña **⚙ Config**.
4. Pega la URL del Apps Script en el campo **"URL del Google Apps Script"**.
5. Haz clic en **"Guardar URL"**.
6. Haz clic en **"Probar"** — deberías ver ✅ **Conectado**.
7. Recarga la página — el contenido ahora vendrá de Google Sheets.

---

## Cómo agregar fotos a la galería

Las imágenes se referencian por URL. Opciones recomendadas:

### Opción A — Google Drive (recomendada)
1. Sube la foto a Google Drive.
2. Haz clic derecho → **"Compartir"** → **"Cualquier persona con el enlace"** → Visor.
3. Copia el ID del archivo de la URL:  
   `https://drive.google.com/file/d/**AQUI_EL_ID**/view`
4. Usa esta URL en el campo imagen:  
   `https://drive.google.com/uc?export=view&id=AQUI_EL_ID`

### Opción B — Imgur (fácil)
1. Ve a [imgur.com](https://imgur.com) y sube tu foto.
2. Copia la URL directa de la imagen (termina en `.jpg` o `.png`).

---

## Uso del Editor

Con el panel de edición (botón ✏️ **Editar**) puedes:

| Acción | Descripción |
|---|---|
| **⚙ Config** | Configurar URL del script y personalizar la portada |
| **💌 Mensajes** | Crear, editar, eliminar y ordenar mensajes románticos |
| **📜 Poemas** | Gestionar poemas con formato de versos |
| **🖼 Galería** | Agregar/editar fotos con URL |

> Cada tarjeta del sitio también tiene botones de **editar ✏** y **eliminar ✕** al pasar el cursor.

---

## Modo sin conexión (Demo)

Si no configuras la URL del script, el sitio funciona igual con **datos de ejemplo** guardados localmente. Los cambios que hagas en el editor se reflejan en pantalla de forma inmediata, pero **no se guardarán** en Google Sheets hasta que configures la conexión.

---

## Soporte de navegadores

✅ Chrome · ✅ Firefox · ✅ Edge · ✅ Safari · ✅ Móviles

---

*Hecho con 💕 — Para ti, mi amor*
