/**
 * Novedades del blog: formulario alojado en Google Apps Script.
 * Este archivo es una propuesta para revisar ANTES de reemplazar el proyecto activo.
 *
 * Se preservan las primeras cuatro columnas del sistema anterior:
 * A Nombre, B Email, C Fecha, D Bienvenida.
 * E Consentimiento, F Origen, G Estado.
 */
const NEWSLETTER_SHEET = "Sheet1";
const WELCOME_DELAY_HOURS = 3;

/**
 * El formulario HTML sigue disponible en /exec para pruebas y compatibilidad.
 * El sitio estático consulta únicamente un recibo opaco mediante JSONP.
 * No se exponen nombres ni direcciones de correo en esta consulta.
 */
function doGet(e) {
  const receipt = String(e && e.parameter && e.parameter.receipt || "");
  if (/^[a-f0-9]{32}$/.test(receipt)) {
    const value = CacheService.getScriptCache().get("newsletter:" + receipt);
    let status = "pending";
    if (value === "success" || value === "exists" || value === "error") status = value;
    return ContentService
      .createTextOutput("window.newsletterReceiptCallback(" + JSON.stringify({receipt:receipt, status:status}) + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return HtmlService.createHtmlOutputFromFile("Formulario")
    .setTitle("Novedades del blog · Lucila Bruzzo");
}

/**
 * Recepción del formulario integrado en GitHub Pages.
 * Es un POST simple; la lectura del resultado se hace por recibo JSONP.
 * No usar fetch(no-cors) como prueba de éxito.
 */
function doPost(e) {
  const p = e && e.parameter || {};
  const receipt = String(p.receipt || "");
  if (!/^[a-f0-9]{32}$/.test(receipt)) {
    return ContentService.createTextOutput("Invalid receipt").setMimeType(ContentService.MimeType.TEXT);
  }
  let status;
  try {
    const result = registrarSuscripcion({
      nombre: p.nombre,
      email: p.email,
      consentimiento: p.consentimiento === "true"
    });
    status = result && result.status === "success" ? "success" : "exists";
  } catch (err) {
    console.error("No se pudo registrar la suscripción:", err);
    status = "error";
  }
  CacheService.getScriptCache().put("newsletter:" + receipt, status, 600);
  return ContentService.createTextOutput(JSON.stringify({received:true}))
    .setMimeType(ContentService.MimeType.JSON);
}

function hojaNewsletter_() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  if (!libro) throw new Error("Este Apps Script debe estar vinculado a la planilla de suscripciones.");
  const hoja = libro.getSheetByName(NEWSLETTER_SHEET);
  if (!hoja) throw new Error("No existe la pestaña " + NEWSLETTER_SHEET + ".");
  return hoja;
}

function registrarSuscripcion(datos) {
  const nombre = String(datos && datos.nombre || "").trim();
  const email = String(datos && datos.email || "").trim().toLowerCase();
  const consent = datos && datos.consentimiento === true;

  if (nombre.length < 2 || nombre.length > 80) throw new Error("Revisá el nombre ingresado.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) throw new Error("Revisá el correo electrónico.");
  if (!consent) throw new Error("Para suscribirte, necesitamos tu autorización para enviarte novedades.");

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const hoja = hojaNewsletter_();
    const last = hoja.getLastRow();
    if (last >= 2) {
      const values = hoja.getRange(2, 2, last - 1, 1).getValues();
      if (values.some(row => String(row[0] || "").trim().toLowerCase() === email)) {
        return {status: "exists", message: "Este correo ya figura en nuestra lista. Si querés modificar tu suscripción, escribime."};
      }
    }
    // Evita que el nombre se interprete como fórmula de Sheets.
    const safeName = /^[=+@\-]/.test(nombre) ? "'" + nombre : nombre;
    hoja.appendRow([safeName, email, new Date(), "", "Sí", "Web / formulario Apps Script", "Activo"]);
    return {status: "success", message: "Recibimos tu solicitud de suscripción. Gracias por sumarte."};
  } finally {
    lock.releaseLock();
  }
}

function enviarBienvenida() {
  const hoja = hojaNewsletter_();
  const ultima = hoja.getLastRow();
  if (ultima < 2) return;
  const filas = hoja.getRange(2, 1, ultima - 1, 7).getValues();
  const ahora = new Date();

  for (let i = 0; i < filas.length; i++) {
    const [nombre, email, fecha, enviado, consentimiento, origen, estado] = filas[i];
    // Registros antiguos deben ser revisados antes de incluirlos en envíos.
    if (consentimiento !== "Sí" || estado !== "Activo" || enviado) continue;
    if (!(fecha instanceof Date) || isNaN(fecha.getTime())) continue;
    if ((ahora - fecha) / 3600000 < WELCOME_DELAY_HOURS) continue;
    if (MailApp.getRemainingDailyQuota() < 1) return;

    const asunto = "Bienvenida a este tiempo-espacio 🌿";
    const mensaje =
      "Hola " + nombre + ",\n\n" +
      "Gracias por suscribirte a las novedades del blog.\n\n" +
      "Compartiré artículos y recursos sobre psicología, procesos emocionales y migración.\n\n" +
      "Si querés dejar de recibir mensajes, respondé a este correo solicitando la baja.\n\n" +
      "Hasta pronto,\nLucila";

    MailApp.sendEmail({to: String(email), subject: asunto, body: mensaje, replyTo: "lucilabruzzo@gmail.com", name: "Lucila Bruzzo"});
    hoja.getRange(i + 2, 4).setValue("Enviado");
  }
}
