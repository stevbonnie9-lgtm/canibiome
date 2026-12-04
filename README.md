# CaniBiome BioBites · Sitio web + estadísticas

Sitio público y gratuito (GitHub Pages) con medición de:
- **Cuántas personas entran** a la web (visitantes únicos, sesiones, vistas)
- **Cuántas dan clic al producto** ("Ver detalles", "Me interesa", ficha técnica, calculadora, guía)
- **Cuántas se registran** (con nombre, perro y correo guardados en tu Google Sheet)
- De dónde vienen (Instagram, WhatsApp, QR…) y si usan móvil o computadora

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La web (las 4 pantallas en una sola página) |
| `config.js` | **Único archivo que editas**: aquí va la URL de tu Apps Script |
| `estadisticas.html` | Tu panel de estadísticas (protegido con clave) |
| `apps-script/Code.gs` | Código que pegas en Google Sheets (no se sube a GitHub, aunque no pasa nada si se sube) |
| `img/` | Carpeta para las imágenes (ver paso 4) |

---

## Paso 1 · Crear la Google Sheet que guarda todo (10 min)

1. Entra a <https://sheets.new> con tu cuenta de Google. Ponle nombre, por ejemplo **CaniBiome Estadísticas**.
2. Menú **Extensiones → Apps Script**.
3. Borra lo que aparece y **pega todo el contenido de `apps-script/Code.gs`**.
4. En la línea `const CLAVE_PANEL = 'cambia-esta-clave';` pon una clave tuya (ej. `biobites2026`). Guarda (💾).
5. Arriba, en el selector de funciones, elige **`configurar`** y pulsa **Ejecutar**.
   Google pedirá permisos: *Revisar permisos → tu cuenta → Configuración avanzada → Ir a (no seguro) → Permitir*.
   Es normal: el script es tuyo. Al terminar verás las hojas **Resumen**, **Eventos** y **Registros**.
6. **Implementar → Nueva implementación** → ⚙️ tipo **Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
   - Pulsa **Implementar** y **copia la URL** (termina en `/exec`).

## Paso 2 · Conectar la web

Abre `config.js` y pega la URL:

```js
APPS_SCRIPT_URL: "https://script.google.com/macros/s/XXXXXXXX/exec",
```

## Paso 3 · Publicar gratis en GitHub Pages (10 min)

1. Crea una cuenta en <https://github.com> (si no tienes).
2. Botón **New repository** → nombre `canibiome` → **Public** → *Create repository*.
3. Clic en **uploading an existing file** y arrastra: `index.html`, `config.js`, `estadisticas.html`, `README.md` y la carpeta `img`. → **Commit changes**.
4. En el repositorio: **Settings → Pages** → *Source: Deploy from a branch* → Branch **main**, carpeta **/(root)** → **Save**.
5. En 1–2 minutos tu web estará en:
   - Web: `https://TU-USUARIO.github.io/canibiome/`
   - Panel: `https://TU-USUARIO.github.io/canibiome/estadisticas.html`

Para cambiar algo después: abre el archivo en GitHub → ✏️ editar → *Commit changes*. Se actualiza solo en ~1 minuto.

## Paso 4 · Imágenes (importante)

Las imágenes del diseño vienen de enlaces temporales de Google (Stitch) que **pueden dejar de funcionar**.
La web ya intenta cargar primero estas imágenes locales, así que guárdalas en la carpeta `img/` con estos nombres exactos:

| Archivo | Dónde aparece |
|---|---|
| `img/logo.png` | Logo del encabezado |
| `img/hero.jpg` | Foto grande del inicio |
| `img/producto.jpg` | Foto del producto |
| `img/confirmacion.jpg` | Foto de la confirmación |

(Abre la versión actual de la web, clic derecho sobre cada imagen → *Guardar imagen como…*). Mientras no estén, se usan los enlaces originales.

---

## Cómo ver las estadísticas

- **Panel**: abre `estadisticas.html`, escribe tu `CLAVE_PANEL` → ves embudo, visitas por día, fuentes, clics y últimos registros.
- **Google Sheet**: hoja **Resumen** (totales automáticos), **Registros** (lista completa de interesados, descargable a Excel) y **Eventos** (cada clic con fecha y hora).

### Medir de dónde viene la gente
Comparte enlaces con `?src=`:
- Instagram: `https://TU-USUARIO.github.io/canibiome/?src=instagram`
- WhatsApp: `…/?src=whatsapp`
- Código QR impreso: `…/?src=qr-clinica`

### No contarte a ti mismo
Abre una vez en **cada dispositivo de tu equipo**: `https://TU-USUARIO.github.io/canibiome/?notrack=1`
Verás una etiqueta roja "Modo prueba" y tus visitas ya no se cuentan. Para volver a contarte: `?notrack=0`.

---

## Qué se mide exactamente

| Evento | Cuándo ocurre |
|---|---|
| `page_view` | Se abre una pantalla (inicio, producto, registro, confirmacion) |
| `click_ver_detalles` | Botón "Ver detalles de la solución" |
| `click_menu` | Menú inferior (detalle = a dónde fue) |
| `click_ficha_tecnica` | Abre la ficha técnica |
| `uso_calculadora` | Mueve la calculadora de porción (detalle = peso) |
| `abrir_guia_vet` | Abre la guía veterinaria |
| `click_me_interesa` | Botón "Me interesa" |
| `inicio_formulario` | Empieza a escribir en el formulario |
| `registro` | Envía el formulario (también se guarda en "Registros") |

"Personas" = navegadores distintos (identificador anónimo guardado en el navegador). Si alguien entra desde el celular y luego desde la computadora cuenta como 2; si borra datos del navegador, también.

## Si cambias `Code.gs` más adelante
**Implementar → Administrar implementaciones → ✏️ → Versión: Nueva versión → Implementar.**
Así la URL `/exec` no cambia y no tienes que tocar `config.js`.

## Opcional · GoatCounter (segundo panel, gratis)
Si quieres además países, navegadores y filtro de bots: crea una cuenta en <https://www.goatcounter.com>, elige un código (ej. `canibiome`) y ponlo en `GOATCOUNTER_CODE` dentro de `config.js`.
