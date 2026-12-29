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
- [ ] Abrir «Ver horarios disponibles» y confirmar que Calendly ofrece la consulta **paga de 50 minutos**, con precio correcto (el enlace no pudo inspeccionarse por herramienta web).
- [ ] Abrir «Reservar entrevista gratuita» y confirmar llamada **gratuita de 20 minutos** en Google Calendar (enlace no inspeccionable por herramienta web).
- [x] Lucila confirmó que WhatsApp +45 71 67 92 43 sigue siendo su número profesional. Falta comprobar apertura del enlace desde móvil.
- [ ] Probar el correo con el cliente de email, sin enviar contenido clínico.
- [ ] En una sesión de navegación privada, rechazar estadísticas: no debe cargarse GA4.
- [ ] En otra sesión, aceptar estadísticas: debe cargarse una única instancia de GA4.
- [ ] Cambiar preferencias después de aceptar, y volver a navegar: no deben enviarse nuevos eventos analíticos.
- [ ] Activar un reproductor Spotify y comprobar que únicamente se carga después del clic.
- [ ] Confirmar si conviene recuperar el perfil directo de It's Complicated; por ahora el enlace apunta al directorio de Buenos Aires.
- [ ] Aprobar política de privacidad con una revisión adecuada a los países de atención.
- [x] Lucila confirmó que los importes finales en USD/ARS se comunican individualmente al momento del pago, sin fuente de conversión pública automática.
- [x] Lucila confirmó que pueden admitirse excepciones a la cancelación con menos de 36 horas según circunstancias. No se presume un cobro automático por cancelación tardía; el criterio de cada situación se aclara antes de contratar.
- [ ] Verificar que ambas condiciones sean visibles, comprensibles y coherentes con las condiciones informadas al reservar.
- [ ] Validar navegación con teclado, contraste y ausencia de errores JavaScript.
- [ ] Confirmar si se necesita restaurar un sistema de newsletter seguro antes de eliminar definitivamente esa funcionalidad.

## Estado de verificación de la rama
- Se comprobó la presencia de enlaces y los textos aprobados en el código.
- No se ha ejecutado una prueba interactiva de navegador ni reservas reales.
- Es importante comprobar la carga de estadísticas y terceros mediante las herramientas de red del navegador, incluyendo al revocar consentimiento.

## Aprobación
No fusionar el pull request ni desplegar sin permiso expreso de Lucila.

## Ajustes solicitados en pruebas de Codespaces — 10 diciembre 2026
- [x] El aviso explica cookies opcionales; botones «Solo necesarias» y «Permitir cookies de análisis». El pie ofrece «Configurar cookies».
- [x] «¿Para quién está pensada?» cambió a «¿Qué dificultades podemos trabajar?» para orientar el contenido a los malestares.
- [x] Se retiró el segundo botón de reserva que duplicaba la llamada a la acción en Sobre mí.
- [x] Se preparó la carga de insignia oficial de It's Complicated tras clic explícito, en lugar del enlace genérico al directorio.
- [x] Spotify se identifica como tal en el cuadro previo a la carga, con botón «Escuchar en Spotify».
- [x] La página Honorarios utiliza un diseño de tarjetas y secciones visuales, no solo texto centrado.
- [x] Se eliminó «no se utiliza aquí una cotización automática», se retiró Australia y se confirmó transferencia en Europa/EE. UU. o Payoneer con 5 % de recargo.
- [x] Condiciones de cancelación y reprogramación separadas en condiciones.html, con acceso desde los pies de página junto a privacidad.
- [ ] Probar en Codespaces, después de actualizar con `git pull --ff-only`, la insignia oficial, contraste, mobile, la página Honorarios y el reproductor Spotify.
- [ ] Verificar que la insignia oficial no falle al cargar por la URL del proveedor; requiere acción voluntaria del visitante para evitar cargas externas de terceros no solicitadas.
- [ ] Validar jurídicamente el texto de Condiciones de atención antes de publicar.

## Ronda visual aprobada — contacto A, cierre B y novedades del blog
- [x] Terapia online presenta tres tarjetas sobre privacidad, facilidad de horarios y alternativa presencial en CABA.
- [x] Contacto ahora tiene estructura editorial en dos columnas y cuatro opciones (consulta paga, intro gratuita, WhatsApp y email).
- [x] Se quitó el botón suelto del final de Contacto y Blog.
- [x] Recursos termina con una banda petrol con una sola acción de WhatsApp.
- [x] El bloque se titula «Novedades del blog» y recupera un formulario visible.
- [x] El formulario solicita la inscripción mediante correo: **no** envía información automáticamente al sistema de newsletter ni afirma que se realizó el alta. Hace falta un proveedor verificable o conectar un backend con respuesta confirmada si se desea inscripción automática.
- [x] Contacto incorpora la línea para CABA Salud Mental Responde 0800-333-1665, además de 911 y 0800-999-0091.
- [x] Se corrigió específicamente el contraste del texto de la tarjeta azul petróleo de Honorarios.
- [x] Revisión estática de trece páginas: balance de elementos HTML relevantes y enlaces locales sin errores detectados.
- [ ] QA visual real en Codespaces de los nuevos módulos y pruebas en celular.
- [ ] Probar la apertura del cliente de correo desde el formulario de suscripción. Si se requiere suscripción directa, diseñar y verificar el envío a un backend autorizado.
- [ ] Verificar dimensiones, foco de teclado y contraste con pruebas en navegador.

## Diagnóstico newsletter y corrección de anchura — 10/12/2026
- [x] Se revisó el newsletter original en `main`: `fetch` POST con `mode: "no-cors"` al antiguo Google Apps Script, y luego escondía formulario y mostraba éxito sin esperar confirmación.
- [x] Se conserva el formulario de Novedades en el borrador; actualmente prepara un correo de solicitud, **no añade suscriptores automáticamente**. El endpoint antiguo ya no está activo en la página de pruebas.
- [ ] Para recuperar una inscripción realmente automática: revisar el `Code.gs` del Apps Script existente, su despliegue y permisos, y confirmar destino Sheets. No es posible verificar la recepción ni arreglar el backend revisando únicamente el HTML del sitio.
- [ ] Elegir integración verificable con confirmación real de alta y política de baja: proveedor de newsletter con formulario oficial o rediseñar backend Apps Script tras acceder al código.
- [x] Se corrigió el conflicto de CSS que forzaba el nuevo bloque de tres tarjetas de Sobre mí a ocupar solo la segunda columna.
- [x] Se ampliaron los contenedores de las páginas interiores y se estandarizaron episodios y recursos descargables.
- [x] Se corrigió la estructura HTML inválida del listado del impacto emocional de migrar.
- [x] Revisión estática de las trece páginas tras cambios: sin desbalances de etiquetas principales detectados.
- [ ] Confirmar los estilos de Sobre mí, Migración y Recursos en vista previa real y móvil.


## Revisión visual 10-12-2026 (rama de pruebas)
- Inicio: eliminado el recuadro "¿Todavía no estás segura o seguro?"; se conserva el enlace de llamada gratuita en Contacto y Honorarios.
- Sobre mí: jerarquía visual mejorada y seis tarjetas descriptivas en #dificultades; comprobar comportamiento responsive y animaciones.
- Migración: tarjetas de experiencias de adaptación, duelo y CTA a /online-therapy.html#dificultades. Spotify vuelve a iframe oficial; Instagram se activa con clic.
- Honorarios: mensaje de contacto, "Sin cargo", transferencias SEPA/ACH y eliminación de frase sobre conversión.
- Recursos: nueva cabecera de podcast, Spotify oficial, alineación de descargables y CTA WhatsApp específico.
- Blog: proporciones ajustadas e iframe de Google Apps Script; **bloqueado hasta activar explícitamente HtmlService.XFrameOptionsMode.ALLOWALL y desplegar nueva versión en el proyecto original de Apps Script**. Verificar desde Codespace; no asumir que el iframe funciona solo por existir en HTML.
- Contacto: modalidad Palermo/Balvanera, tarjetas más redondeadas, pie horizontal y urgencias de tono diferenciado.
- Pendiente: verificar cargas de Instagram y Spotify en navegador real y revisar la privacidad de contenido de terceros antes de publicar.
- Pendiente: no fusionar PR #1 ni actualizar web pública sin aprobación.

## Corrección visual 11-12-2026 (sin publicar)
- Sobre mí: centrar cabecera de temas; eliminar tres tarjetas redundantes anteriores; nueva sección de tres tarjetas Google Meet/ES-EN/migración.
- Blog: fondo de artículos a ancho total, grilla interior centrada y tarjetas proporcionadas; eliminado el texto "abrilo directamente". **El formulario incrustado está bloqueado por política de iframe hasta modificar doGet() en el proyecto Apps Script original con setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL) y actualizar el deployment existente. No declarar esta parte validada antes de prueba real.**
- Recursos: se sobreescriben reglas de contraste del CTA para garantizar blanco sobre verde y se ajusta escala.
- Contacto: las cuatro tarjetas pasan a ser filas horizontales con icono a la izquierda y flecha a la derecha, en lugar de una grilla cuadrada.
- Validación estática: conteos de etiquetas HTML emparejados para estas cuatro páginas. Pendiente navegador desktop y móvil y revisión final de diseño.

## 11-12-2026: revisión con capturas (pendiente validación en navegador)
- Blog: grilla centrada y banda full-width, CSS con selectores específicos; nueva URL de CSS evita caché de navegador.
- Contacto: tarjetas reestructuradas por CSS como lista de cuatro rectángulos horizontales.
- Honorarios: eliminado el pequeño aside de la cabecera; mensaje integrado en CTA final.
- Migración: prioridad de especificidad para padding real de los elementos de la lista.
- **BLOQUEO IMPORTANTE:** informes de Google Issue Tracker #532894622 y #532860188 de julio de 2026 indican que el iframe de Apps Script puede ser bloqueado aun con HtmlService.XFrameOptionsMode.ALLOWALL. El iframe actual NO está validado ni debe considerarse solución. Recomendación: sustituir por formulario embebible de Google Forms conectado a datos controlados, o un backend compatible con CORS y respuesta verificable, tras autorización explícita del usuario. No afirmar éxito de suscripción si no hay confirmación del servidor. No hacer deploy de la web hasta resolverlo.

## Auditoría de tipografía · 11-12-2026 · rama de pruebas

**Alcance revisado:** `index.html`, `online-therapy.html`, `migration-therapy.html`, `honorarios.html`, `resources.html`, `blog.html`, `contact.html` y `css/styles.css`.

**Hallazgos del código antes de la corrección:**
- Hoja global con ~692 bloques CSS y reglas históricas superpuestas (base original Georgia, luego Arial en `body`; diversos `font` y `font-size` por sección).
- En Inicio, títulos de sección `clamp(1.85rem,3.3vw,3rem)`, párrafos `1.055rem`, tarjetas `1.65rem`; en interiores, títulos de sección `clamp(1.8rem,3.1vw,2.9rem)`.
- Sobre mí: encabezado de `Tu próximo paso` hasta `3.8rem` y párrafo hasta `1.48rem`, frente a `1.42rem` para H3 de las seis tarjetas de dificultades y hasta `1.6rem` para H3 de los pasos de terapia online.
- Blog: títulos de las tarjetas se reescalaban desde varios selectores, uno posterior a `1.75rem`; Recursos y Contacto tenían valores específicos distintos.
- Uso mixto de tamaños fijos `px`/`rem` y `clamp()`, además de `font` shorthand de alta especificidad. El tamaño de headings según rol era inconsistente.

**Sistema unificado implementado al final de CSS:**
- Fuentes: títulos Georgia; párrafos, interfaz y labels Arial/Helvetica.
- Hero / h1: `clamp(2.75rem,4.5vw,4.4rem)`.
- Encabezados de sección / CTA: `clamp(2rem,3vw,2.9rem)`.
- Encabezados de tarjetas: `clamp(1.32rem,1.75vw,1.55rem)`.
- Párrafos: `1rem`, 1.7 de interlineado; introducciones `clamp(1.06rem,1.35vw,1.13rem)`.
- Metadatos: `.89rem`; kicker en mayúsculas `.77rem`, negrita, tracking `.15em`.
- Variables para móviles <=640px; botón primario y contraste de CTA preservados.
- Se renovó `?v=20261211-type-system` en todos los HTML para invalidar la caché del CSS.
- Eliminado badge duplicado de It’s Complicated de Inicio, conservado en Sobre mí.

**Verificaciones realizadas:** balance estático de etiquetas HTML `div`, `section`, `main`, `article`, `form` correcto en las siete páginas; versión de CSS idéntica en todas. **Pendiente:** abrir en vista previa desktop y móvil, medir con DevTools los valores computed de los títulos y tarjetas, revisar saltos de línea y contrastes. No publicar ni fusionar sin aprobación.
