// @ts-nocheck — feature logic migrated verbatim from the single-file build;
// typed React boundary is this hook. See README 'Architecture notes'.
import { useEffect } from "react";

export function useProjects(reduced: boolean, fine: boolean): void {
  useEffect(() => {
/* project filter + tilt + spotlight */
var filters=document.getElementById("filters");
filters.addEventListener("click",function(e){
  var btn=e.target.closest("button"); if(!btn)return;
  Array.prototype.forEach.call(filters.children,function(b){b.classList.toggle("on",b===btn);});
  var f=btn.getAttribute("data-f");
  document.querySelectorAll("#projectGrid .card").forEach(function(card){
    var show=f==="all"||card.getAttribute("data-cat").split(" ").indexOf(f)>-1;
    card.classList.toggle("hide",!show);
    if(show&&!reduced){card.style.opacity="0";card.style.transform="translateY(16px)";
      requestAnimationFrame(function(){requestAnimationFrame(function(){
        card.style.transition="opacity .5s,transform .5s";card.style.opacity="";card.style.transform="";});});}
  });
});
if(fine&&!reduced){
  document.querySelectorAll(".card").forEach(function(card){
    card.addEventListener("pointermove",function(e){
      var r=card.getBoundingClientRect();
      var px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
      card.style.setProperty("--cx",px*100+"%"); card.style.setProperty("--cy",py*100+"%");
      card.style.transform="perspective(900px) rotateX("+((py-.5)*-6)+"deg) rotateY("+((px-.5)*7)+"deg) translateY(-4px)";
    });
    card.addEventListener("pointerleave",function(){card.style.transform="";});
  });
}
  }, [reduced, fine]);
}
