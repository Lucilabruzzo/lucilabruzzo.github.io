/* Spotify: se muestra el reproductor oficial solicitado. Instagram requiere activación explícita. */
document.addEventListener("DOMContentLoaded",function(){
 document.querySelectorAll("iframe[data-embed-src]").forEach(function(frame){
   const src=frame.getAttribute("data-embed-src");
   if(src && /^https:\/\/open\.spotify\.com\/embed\//.test(src)) {
     frame.src=src;
     frame.removeAttribute("data-embed-src");
     frame.setAttribute("title",frame.getAttribute("title")||"Reproductor de Spotify");
   }
 });
 document.querySelectorAll("blockquote.instagram-media").forEach(function(post){
   const parent=post.parentElement;
   if(!parent)return;
   const btn=document.createElement("button");
   btn.type="button";btn.className="lb-instagram-activate";
   btn.textContent="Ver publicación de Instagram";
   post.hidden=true;parent.insertBefore(btn,post);
   btn.addEventListener("click",function(){
     post.hidden=false;btn.remove();
     if(window.instgrm && window.instgrm.Embeds){window.instgrm.Embeds.process();return;}
     const script=document.createElement("script");script.src="https://www.instagram.com/embed.js";script.async=true;document.body.appendChild(script);
   });
 });
});
