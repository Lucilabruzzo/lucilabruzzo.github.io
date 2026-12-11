/* Consentimiento mínimo para estadísticas opcionales, sin cookies previas. */
(function () {
  "use strict";
  const KEY="lb_analytics_consent_v1", ID="G-D1Y4N6KXMT";
  function read(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function save(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function deleteAnalyticsCookies(){
    document.cookie.split(";").map(x=>x.trim().split("=")[0]).filter(x=>/^_ga(?:_|$)/.test(x)).forEach(name=>{
      [undefined,location.hostname,"."+location.hostname].forEach(domain=>{
        document.cookie=name+"=; Max-Age=0; Path=/; SameSite=Lax"+(domain?"; Domain="+domain:"");
      });
    });
  }
  let started=false;
  function enable(){
    if(started)return;started=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    window.gtag("js",new Date());
    window.gtag("config",ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
    const sc=document.createElement("script");
    sc.async=true;sc.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(ID);
    document.head.appendChild(sc);
  }
  function init(){
    const root=document.createElement("section");
    root.className="lb-cookie-banner";
    root.setAttribute("aria-label","Preferencias de privacidad");
    const link=(location.pathname.includes("/blog/")?"../":"")+"privacy.html";
    root.innerHTML='<div><strong>Tu privacidad importa.</strong><p>Este sitio utiliza cookies opcionales para analizar visitas y mejorar su funcionamiento. Podés elegir si permitirlas. <a href="'+link+'">Política de privacidad</a>.</p></div><div class="lb-cookie-actions"><button type="button" data-consent="reject">Solo necesarias</button><button type="button" data-consent="accept">Permitir cookies de análisis</button></div>';
    document.body.appendChild(root);
    root.addEventListener("click",e=>{
      const b=e.target.closest("button[data-consent]");if(!b)return;
      const value=b.getAttribute("data-consent");save(value);root.hidden=true;
      if(value==="accept")enable();else{deleteAnalyticsCookies();if(started)location.reload();}
    });
    const footer=document.querySelector("footer");
    if(footer){const b=document.createElement("button");b.className="lb-cookie-settings";b.type="button";b.textContent="Configurar cookies";b.addEventListener("click",()=>{root.hidden=false;root.querySelector("button").focus()});footer.appendChild(b);}
    const stored=read();
    if(stored==="accept"){root.hidden=true;enable();}
    else if(stored==="reject")root.hidden=true;
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
