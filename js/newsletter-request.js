/* Suscripción por correo: no registra datos sin una confirmación del destinatario. */
(function(){
"use strict";
function init(){
 const form=document.getElementById("newsletter-form");
 if(!form)return;
 const input=form.querySelector('input[type="email"]');
 const status=document.getElementById("newsletter-status");
 form.addEventListener("submit",function(e){
   e.preventDefault();
   if(!input.checkValidity()){input.reportValidity();return;}
   const email=input.value.trim();
   const subject="Solicitud de suscripción — Novedades del blog";
   const body="Hola, quisiera recibir novedades del blog de Lucila Bruzzo.\n\nMi dirección de correo: "+email+"\n\nConfirmo que solicito esta suscripción.\n\nGracias.";
   const link="mailto:lucilabruzzo@gmail.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
   status.textContent="Se abrirá tu correo con el mensaje preparado. Revisalo y envialo para solicitar la suscripción; todavía no estás inscripto/a.";
   window.location.href=link;
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();