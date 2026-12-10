# Etapa 1 — Lista de aceptación antes de publicar

Esta rama **no está publicada**. Las modificaciones de `main` deben ocurrir únicamente tras aprobación explícita.

## Verificación realizada sobre el código
- [x] Están presentes la navegación y los scripts de consentimiento en las doce páginas HTML.
- [x] No se identificó la carga directa de GA4 en etiquetas HTML de las páginas.
- [x] Se retiraron los bloques antiguos que cargaban GA4 al entrar.
- [x] Se retiró la suscripción que mostraba éxito sin comprobar el resultado.
- [x] Se diferenciaron la reserva de 50 minutos y la entrevista introductoria de 20 minutos.
- [x] Se corrigieron tres desbalances estructurales de HTML y se añadió DOCTYPE a Blog.
- [x] Se añadió la página de honorarios para que no aparezca un enlace de menú sin destino.
- [x] Los reproductores Spotify usan carga voluntaria.
- [x] Los archivos de JavaScript y CSS están presentes en la rama.

## Comprobaciones manuales pendientes (NO marcar como superadas)
- [ ] Abrir en móvil y escritorio y revisar que Inicio, Sobre mí, Migración, Recursos, Blog, Contacto, Privacidad y Honorarios se vean correctamente.
- [ ] Abrir «Ver horarios disponibles» y confirmar que Calendly ofrece la consulta **paga de 50 minutos**, con precio correcto.
- [ ] Abrir «Reservar entrevista gratuita» y confirmar llamada **gratuita de 20 minutos** en Google Calendar.
- [ ] Confirmar que el enlace de WhatsApp +45 71 67 92 43 es el contacto profesional vigente.
- [ ] Probar el correo con el cliente de email, sin enviar contenido clínico.
- [ ] En una sesión de navegación privada, rechazar estadísticas: no debe cargarse GA4.
- [ ] En otra sesión, aceptar estadísticas: debe cargarse una única instancia de GA4.
- [ ] Cambiar preferencias después de aceptar, y volver a navegar: no deben enviarse nuevos eventos analíticos.
- [ ] Activar un reproductor Spotify y comprobar que únicamente se carga después del clic.
- [ ] Confirmar si conviene recuperar el perfil directo de It's Complicated; por ahora el enlace apunta al directorio de Buenos Aires.
- [ ] Aprobar política de privacidad con una revisión adecuada a los países de atención.
- [ ] Definir fuente del tipo de cambio EUR/USD/ARS y consecuencias de cancelaciones tardías dentro del pack de 60 días.
- [ ] Validar navegación con teclado, contraste y ausencia de errores JavaScript.
- [ ] Confirmar si se necesita restaurar un sistema de newsletter seguro antes de eliminar definitivamente esa funcionalidad.

## Aprobación
No fusionar el pull request ni desplegar sin permiso expreso de Lucila.
