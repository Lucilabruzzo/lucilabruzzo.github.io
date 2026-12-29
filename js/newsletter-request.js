/* Formulario del blog (GitHub Pages) + Apps Script.
 * Nunca comunicar éxito hasta leer un recibo emitido por el servidor.
 * La API JSONP no incluye datos personales; únicamente un token efímero y estado.
 */
(function(){
 "use strict";
 const ENDPOINT="https://script.google.com/macros/s/AKfycbzof7enlYACl-CQL-ID919y7AZ958QLr32NnCVvOxdETX81KCKtmZDMvbghjiQ_WEPKhg/exec";
 const VALID=/^[a-f0-9]{32}$/;
 function receiptId(){
   const bytes=new Uint8Array(16);
   if(!window.crypto||!window.crypto.getRandomValues)throw new Error("No se puede crear una solicitud segura.");
   window.crypto.getRandomValues(bytes);
   return Array.from(bytes,x=>x.toString(16).padStart(2,"0")).join("");
 }
 function getStatus(receipt){
   return new Promise(function(resolve,reject){
     if(!VALID.test(receipt))return reject(new Error("Recibo inválido"));
     const previous=window.newsletterReceiptCallback;
     const script=document.createElement("script");
     let done=false;
     const timer=window.setTimeout(()=>finish(new Error("Sin respuesta del servidor")),6500);
     function finish(error,result){
       if(done)return;
       done=true;window.clearTimeout(timer);
       script.remove();
       if(previous===undefined)delete window.newsletterReceiptCallback;
       else window.newsletterReceiptCallback=previous;
       if(error)reject(error);else resolve(result);
     }
     window.newsletterReceiptCallback=function(result){
       if(!result||result.receipt!==receipt)return finish(new Error("Respuesta inesperada"));
       finish(null,result.status);
     };
     script.onerror=function(){finish(new Error("No se pudo consultar el resultado"));};
     script.src=ENDPOINT+"?receipt="+encodeURIComponent(receipt)+"&cache="+Date.now();
     document.head.appendChild(script);
   });
 }
 async function confirm(receipt){
   for(let attempt=0;attempt<9;attempt++){
     await new Promise(resolve=>window.setTimeout(resolve,attempt===0?800:1350));
     try{
       const status=await getStatus(receipt);
       if(status!=="pending")return status;
     }catch(_){ /* Reintentar sin afirmar éxito. */ }
   }
   return "unknown";
 }
 function init(){
   const form=document.getElementById("newsletter-form");
   if(!form)return;
   const submit=form.querySelector('button[type="submit"]');
   const status=document.getElementById("newsletter-status");
   form.addEventListener("submit",async function(event){
     event.preventDefault();
     if(!form.reportValidity())return;
     if(submit.disabled)return;
     submit.disabled=true;
     status.textContent="Estamos registrando tu suscripción…";
     status.dataset.state="pending";
     try{
       const receipt=receiptId();
       const data=new URLSearchParams({
         receipt:receipt,
         nombre:form.elements.nombre.value.trim(),
         email:form.elements.email.value.trim(),
         consentimiento:form.elements.consentimiento.checked?"true":"false"
       });
       await fetch(ENDPOINT,{method:"POST",mode:"no-cors",body:data,redirect:"follow"});
       // El POST opaco no demuestra éxito. Consultar por recibo sin exponer correo/nombre.
       const result=await confirm(receipt);
       if(result==="success"){
         status.dataset.state="success";
         status.textContent="¡Gracias! Tu suscripción quedó registrada.";
         document.dispatchEvent(new Event("lb:newsletter-subscribed"));
         form.reset();
       } else if(result==="exists"){
         status.dataset.state="info";
         status.textContent="Este correo ya figura en la lista. Si querés modificar la suscripción, escribime.";
       } else if(result==="error"){
         status.dataset.state="error";
         status.textContent="No pudimos registrar la suscripción. Revisá tus datos e intentá nuevamente.";
       } else {
         status.dataset.state="error";
         status.textContent="No pudimos confirmar el registro. Antes de volver a intentarlo, consultá si llegó el correo de bienvenida o escribime.";
       }
     }catch(_){
       status.dataset.state="error";
       status.textContent="No pudimos confirmar el registro. Revisá tu conexión o escribime.";
     }finally{submit.disabled=false;}
   });
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();