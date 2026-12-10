# Newsletter — propuesta de reparación (NO desplegada)

## Diagnóstico de la implementación anterior
La web enviaba un POST a Apps Script mediante `fetch(..., {mode:"no-cors"})` y mostraba «Gracias por suscribirte» de inmediato, aun si fallaba la solicitud. `doPost()` guardaba en la pestaña activa y `enviarBienvenida()` leía en `Sheet1`.

## Solución propuesta
Alojar el formulario en la aplicación HTML de Apps Script. `google.script.run` permite respuestas explícitas de éxito y error dentro de esa aplicación. El formulario de GitHub Pages **no puede llamar directamente a `google.script.run`**.

### Instalación manual tras aprobar
1. Crear una copia de seguridad de la hoja y del Apps Script anterior.
2. Confirmar que la hoja se llama **Sheet1** y que contiene columnas A Nombre, B Email, C Fecha, D Bienvenida. Agregar las columnas E Consentimiento, F Origen y G Estado.
3. Sustituir `Code.gs` por el contenido de este directorio y crear archivo HTML llamado **Formulario** con `Formulario.html`.
4. En Apps Script, probar `registrarSuscripcion` y `enviarBienvenida` con un correo propio; revisar la pestaña Sheet1 antes de aprobar el despliegue.
5. Instalar activador temporal para `enviarBienvenida` (por ejemplo, cada hora), y verificar que no exista otro activador duplicado. Las tres horas son un mínimo de espera y el envío real dependerá del horario de ejecución.
6. Implementar como **Web app** ejecutada como propietario, accesible a visitantes según las opciones de su cuenta. Solo publicar cuando estén confirmados permisos, límites, datos personales y control de abuso.
7. Copiar la URL de despliegue `/exec` y sustituir en GitHub Pages la acción actual de correo por un enlace a la aplicación alojada en Google. Esto **no** se ha implementado ni publicado, porque aún no hay URL de despliegue verificada.
8. Verificar apertura desde un navegador sin sesión de Google, alta en la hoja, duplicados, respuesta real y bienvenida.
9. Diseñar procedimiento de baja y actualizar política de privacidad antes de publicar.

**Limitación importante**: sin otra infraestructura, el formulario alojado por Apps Script se abrirá en una página externa para confirmar el registro. No se debe asumir que podrá incrustarse como iframe: las restricciones del navegador y del servidor pueden impedirlo. Un formulario totalmente integrado en el dominio requiere un proveedor de newsletter con formulario verificable o un backend propio.

**Seguridad**: esta versión básica valida email y consentimiento, pero no incluye protección antispam avanzada, confirmación de propiedad del email (doble opt-in) ni baja autogestionada. Esas mejoras son recomendables antes de la publicación.
