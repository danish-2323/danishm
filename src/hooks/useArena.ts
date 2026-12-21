// @ts-nocheck — feature logic migrated verbatim from the single-file build;
// typed React boundary is this hook. See README 'Architecture notes'.
import { useEffect } from "react";
import { BADGES, FEATURED } from "../data/badges";
import { HEATMAP_LEVELS, HEATMAP_START } from "../data/stats";

export function useArena(reduced: boolean, fine: boolean): void {
  useEffect(() => {
/* ---------- badge coins (exact profile data, checked 19 Dec 2026) ---------- */
function makeCoin(badge,small){
  var cell=document.createElement("div"); cell.className="coin-cell";
  var btn=document.createElement("button"); btn.type="button";
  btn.className="coin"+(small?" small":"");
  btn.setAttribute("aria-label",badge[0]+", earned "+badge[1]+". Activate to toss the coin.");
  btn.setAttribute("data-cursor","toss it");
  btn.innerHTML='<span class="coin-inner">'+
    '<span class="coin-face front"><img src="'+badge[2]+'" alt="" loading="lazy" /></span>'+
    '<span class="coin-face back"><span><b>'+badge[0].replace(" LeetCoding Challenge","").replace(" Badge","")+'</b><span>EARNED<br/>'+badge[1].toUpperCase()+'</span></span></span>'+
    '</span>';
  var name=document.createElement("div"); name.className="coin-name"; name.textContent=badge[0];
  var date=document.createElement("div"); date.className="coin-date"; date.textContent=badge[1];
  cell.appendChild(btn); cell.appendChild(name); cell.appendChild(date);
  var deg=0, inner=btn.querySelector(".coin-inner");
  btn.addEventListener("click",function(){
    deg+=900; /* 2.5 slow spins, lands on the other face */
    inner.style.transform="rotateY("+deg+"deg)";
    if(!reduced){
      btn.classList.remove("tossing");void btn.offsetWidth;btn.classList.add("tossing");
      var burst=document.createElement("span");burst.className="burst";burst.setAttribute("aria-hidden","true");
      var colors=["#ffb01f","#ff5a1f","#7fd0ff","#eaf2f8"];
      for(var i=0;i<14;i++){
        var p=document.createElement("i"),ang=(i/14)*Math.PI*2+Math.random()*.5,dist=52+Math.random()*46;
        p.style.setProperty("--x",(Math.cos(ang)*dist).toFixed(0)+"px");
        p.style.setProperty("--y",(Math.sin(ang)*dist-16).toFixed(0)+"px");
        p.style.setProperty("--c",colors[i%colors.length]);
        burst.appendChild(p);
      }
      btn.appendChild(burst);
      setTimeout(function(){burst.remove();},850);
    }
  });
  return cell;
}
(function(){
  var row=document.getElementById("featuredCoins");
  FEATURED.forEach(function(b){row.appendChild(makeCoin(b,false));});
  var grid=document.getElementById("allCoins");
  BADGES.forEach(function(b){grid.appendChild(makeCoin(b,true));});
  var toggle=document.getElementById("badgeToggle");
  toggle.addEventListener("click",function(){
    var open=grid.hasAttribute("hidden");
    if(open){grid.removeAttribute("hidden");toggle.textContent="Hide the full badge wall ↑";toggle.setAttribute("aria-expanded","true");}
    else{grid.setAttribute("hidden","");toggle.textContent="Show all 23 LeetCode badges ↓";toggle.setAttribute("aria-expanded","false");}
  });
})();

/* GitHub contribution heatmap — exact levels, 14 Dec 2025 → 19 Dec 2026 */
(function(){
  var levels=HEATMAP_LEVELS;
  var heat=document.getElementById("heatmap"); if(!heat)return;
  var start=new Date(HEATMAP_START);
  for(var i=0;i<levels.length;i++){
    var cell=document.createElement("i");
    cell.setAttribute("data-l",levels[i]);
    var d=new Date(start.getTime()+i*86400000);
    cell.title=d.toISOString().slice(0,10)+" · level "+levels[i];
    heat.appendChild(cell);
  }
})();
  }, [reduced, fine]);
}
