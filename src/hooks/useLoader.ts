// @ts-nocheck — feature logic migrated verbatim from the single-file build;
// typed React boundary is this hook. See README 'Architecture notes'.
import { useEffect } from "react";

export function useLoader(reduced: boolean, fine: boolean): void {
  useEffect(() => {
/* loading page: percentage pill over the giant role marquee, opens at 100% */
(function(){
  var pre=document.getElementById("preloader"),pct=document.getElementById("prePct"),
      status=document.getElementById("preStatus");
  if(!pre)return;
  if(reduced){pre.remove();return;}
  document.body.classList.add("loading");
  var done=false,opened=false,t0=null;
  var lines=[[0,"Preparing portfolio"],[35,"Loading projects"],
             [70,"Loading credentials"],[100,"Ready"]];
  function setPct(v){
    pct.textContent=v+"%";
    pre.style.setProperty("--load",v+"%");
    lines.forEach(function(l){if(v>=l[0])status.textContent=l[1];});
  }
  function open(){
    if(opened)return;opened=true;done=true;
    setPct(100);
    setTimeout(function(){
      pre.classList.add("done");
      document.body.classList.remove("loading");
      setTimeout(function(){pre.remove();},700);
    },380);
  }
  function step(ts){
    if(done)return;
    if(!t0)t0=ts;
    var p=Math.min((ts-t0)/1900,1);
    var e=p<0.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
    setPct(Math.round(e*100));
    if(p<1)requestAnimationFrame(step);else open();
  }
  requestAnimationFrame(step);
  pre.addEventListener("pointerdown",open);
  setTimeout(open,4200);
})();

/* orb cursor over interactive elements */
if(fine){
  document.addEventListener("pointerover",function(e){
    document.body.classList.toggle("cursor-hot",
      !!(e.target.closest&&e.target.closest("a,button,[data-cursor],.card,.coin")));
  },{passive:true});
}

/* subtle scroll-velocity skew on the marquee */
(function(){
  var mq=document.querySelector(".marquee"),lastY=window.scrollY,skew=0,raf=0;
  function decay(){
    skew*=0.88;
    if(mq&&!reduced)mq.style.transform="skewX("+skew.toFixed(2)+"deg)";
    if(Math.abs(skew)>0.05)raf=requestAnimationFrame(decay);else raf=0;
  }
  window.addEventListener("scroll",function(){
    var y=window.scrollY,d=y-lastY;lastY=y;
    skew=Math.max(-4,Math.min(4,skew+d*0.03));
    if(!raf)raf=requestAnimationFrame(decay);
  },{passive:true});
})();
  }, [reduced, fine]);
}
