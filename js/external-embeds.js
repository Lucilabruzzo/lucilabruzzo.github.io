/* Los reproductores externos se cargan solo tras un clic. */
document.addEventListener("DOMContentLoaded",function(){
  document.querySelectorAll("iframe[data-embed-src]").forEach(function(frame){
    const url=frame.getAttribute("data-embed-src"), box=document.createElement("div");
    box.className="lb-embed-prompt";
    const p=document.createElement("p");p.textContent="Escuchá este episodio de mi podcast. El reproductor de Spotify se carga cuando lo activás.";;
    const b=document.createElement("button");b.type="button";b.textContent="Escuchar en Spotify";
    b.addEventListener("click",function(){frame.src=url;frame.hidden=false;box.remove()});
    box.append(p,b);frame.hidden=true;frame.before(box);
  });
});
