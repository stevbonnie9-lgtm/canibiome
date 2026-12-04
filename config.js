/* ============================================================
   CONFIGURACIÓN DE CANIBIOME
   Este es el ÚNICO archivo que necesitas editar para conectar
   las estadísticas. Pasos completos en README.md
   ============================================================ */
window.CANIBIOME_CONFIG = {
  // 1) URL de tu Google Apps Script (termina en /exec).
  //    Ahí se guardan visitas, clics y registros en tu Google Sheet.
  //    Mientras esté vacío, la web funciona pero NO guarda nada
  //    (los eventos solo se ven en la consola del navegador).
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbxMkk8QSsZL-Qfj2idcOKoaaeoo7OANpLHufQIHmIqkFKzJ0M4LyZ2lbP7-e8IN2g-FXQ/exec",

  // 2) OPCIONAL: código de GoatCounter (ej. "canibiome" si tu panel
  //    es https://canibiome.goatcounter.com). Da un segundo panel con
  //    países, dispositivos y filtro de bots. Déjalo vacío si no lo usas.
  GOATCOUNTER_CODE: ""
};
