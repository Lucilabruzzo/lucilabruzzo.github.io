/* GA4: interacciones agregadas sin datos clínicos ni personales.
 * La medición solo funciona si la persona aceptó las cookies de análisis.
 */
(function(){
  "use strict";
  function record(name,params){
    try{
      if(localStorage.getItem("lb_analytics_consent_v1")!=="accept")return;
      if(typeof window.gtag!=="function")return;
      window.gtag("event",name,params);
    }catch(_){}
  }
  document.addEventListener("click",function(e){
    var link=e.target.closest("a[href]");
    if(!link)return;
    var href=link.getAttribute("href")||"";
    var low=href.toLowerCase(),page=location.pathname||"/";
    var base={page_section:page};
    if(low.includes("calendar.app.google/vzuvih9qziclutuh9")){
      record("booking_click",Object.assign({booking_type:"free_consultation",booking_provider:"google_calendar"},base));
    }else if(low.includes("calendar.app.google/kkpyyd1t2495b9rpa")){
      record("booking_click",Object.assign({booking_type:"first_interview",booking_provider:"google_calendar"},base));
    }else if(low.startsWith("https://wa.me/")||low.startsWith("https://api.whatsapp.com/")){
      record("contact_click",Object.assign({contact_channel:"whatsapp"},base));
    }else if(low.startsWith("mailto:")){
      record("contact_click",Object.assign({contact_channel:"email"},base));
    }else if(low.includes("drive.google.com/file/") && page.includes("resources")){
      var heading=link.closest(".lb-download-card")?.querySelector("h3");
      record("resource_click",Object.assign({resource_name:(heading?.textContent||"recurso").trim().slice(0,90)},base));
    }else if(link.classList.contains("read-more") && low.includes("blog/")){
      record("blog_article_click",Object.assign({article_path:low.split("?")[0].slice(0,150)},base));
    }
  });
  document.addEventListener("lb:newsletter-subscribed",function(){
    record("newsletter_signup",{page_section:"/blog.html"});
  });
})();
