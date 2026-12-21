// @ts-nocheck — feature logic migrated verbatim from the single-file build;
// typed React boundary is this hook. See README 'Architecture notes'.
import { useEffect } from "react";

export function useThemeBell(reduced: boolean, fine: boolean): void {
  useEffect(() => {
/* hanging rope + bell theme pull: drag down past the threshold to ring + flip */
var themeBtn=document.getElementById("themeBtn");
var PULL_MAX=118, PULL_TRIGGER=54;
var bellRaf=0, suppressClickUntil=0, audioCtx=null;
function setPull(px,tilt){
  themeBtn.style.setProperty("--pull",px.toFixed(1)+"px");
  themeBtn.style.setProperty("--tilt",tilt.toFixed(2)+"deg");
  themeBtn.classList.toggle("near",px>PULL_TRIGGER-16);
}
function bellDing(light){
  try{
    var AC=window.AudioContext||window.webkitAudioContext;
    if(!AC) return;
    if(!audioCtx) audioCtx=new AC();
    if(audioCtx.state==="suspended") audioCtx.resume();
    var t=audioCtx.currentTime;
    (light?[1568,2093,2637]:[1175,1568,2093]).forEach(function(f,i){
      var o=audioCtx.createOscillator(), g=audioCtx.createGain();
      o.type="sine"; o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,t);
      g.gain.exponentialRampToValueAtTime(0.055/(i+1),t+0.012);
      g.gain.exponentialRampToValueAtTime(0.0001,t+0.95-i*0.18);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.stop(t+1);
    });
  }catch(e){}
}
function ringAndFlip(){
  var html=document.documentElement;
  var next=html.getAttribute("data-theme")==="dark"?"light":"dark";
  html.setAttribute("data-theme",next);
  themeBtn.setAttribute("aria-pressed",next==="light"?"true":"false");
  themeBtn.setAttribute("aria-label","Pull the bell to switch to "+(next==="light"?"dark":"light")+" theme");
  themeBtn.classList.add("used");
  themeBtn.classList.remove("ringing");
  void themeBtn.offsetWidth; /* restart swing + sound-wave rings */
  themeBtn.classList.add("ringing");
  bellDing(next==="light");
  if(navigator.vibrate) navigator.vibrate(14);
  setTimeout(function(){themeBtn.classList.remove("ringing");},1050);
}
function springBack(fromPull,fromTilt){
  cancelAnimationFrame(bellRaf);
  if(reduced || (Math.abs(fromPull)<0.5 && Math.abs(fromTilt)<0.2)){
    setPull(0,0); themeBtn.classList.remove("settling","near"); return;
  }
  themeBtn.classList.add("settling");
  var start=performance.now();
  function frame(now){
    var t=(now-start)/1000, decay=Math.exp(-5.4*t);
    setPull(fromPull*decay*Math.cos(13*t), fromTilt*decay*Math.cos(11*t));
    if(t<1.15){ bellRaf=requestAnimationFrame(frame); }
    else{ setPull(0,0); themeBtn.classList.remove("settling","near"); }
  }
  bellRaf=requestAnimationFrame(frame);
}
function autoPull(){ /* tap / keyboard: rope dips, bell rings, springs back */
  cancelAnimationFrame(bellRaf);
  themeBtn.classList.add("settling");
  if(reduced){ ringAndFlip(); themeBtn.classList.remove("settling"); return; }
  var start=performance.now(), flipped=false;
  function frame(now){
    var t=(now-start)/170;
    if(t<1){ setPull(38*(1-Math.pow(1-t,3)), 3.5*t); bellRaf=requestAnimationFrame(frame); }
    else{
      if(!flipped){ flipped=true; ringAndFlip(); }
      springBack(38,3.5);
    }
  }
  bellRaf=requestAnimationFrame(frame);
}
themeBtn.addEventListener("click",function(e){
  if(e.detail!==0 && performance.now()<suppressClickUntil) return; /* drag already handled it */
  autoPull();
});
var drag=null;
themeBtn.addEventListener("pointerdown",function(e){
  if(e.button!==undefined && e.button>0) return;
  cancelAnimationFrame(bellRaf);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,pull:0,tilt:0,moved:0,triggered:false};
  themeBtn.classList.remove("settling");
  themeBtn.classList.add("grabbing");
  try{ themeBtn.setPointerCapture(e.pointerId); }catch(err){}
});
themeBtn.addEventListener("pointermove",function(e){
  if(!drag || e.pointerId!==drag.id) return;
  var dx=e.clientX-drag.x, dy=e.clientY-drag.y;
  drag.moved=Math.max(drag.moved,Math.hypot(dx,dy));
  /* rope stretches with resistance past the trigger point */
  drag.pull=dy<=0 ? Math.max(dy*0.35,-14)
    : dy<=PULL_TRIGGER ? dy
    : PULL_TRIGGER+(dy-PULL_TRIGGER)*0.45;
  drag.pull=Math.min(drag.pull,PULL_MAX);
  drag.tilt=Math.max(-11,Math.min(11,dx*0.09));
  setPull(drag.pull,drag.tilt);
  if(!drag.triggered && dy>=PULL_TRIGGER){
    drag.triggered=true;
    ringAndFlip(); /* theme flips the moment the pull crosses the threshold */
  }
});
function endDrag(e){
  if(!drag || (e.pointerId!==undefined && e.pointerId!==drag.id)) return;
  var wasDrag=drag.moved>=8;
  var pull=drag.pull, tilt=drag.tilt;
  drag=null;
  themeBtn.classList.remove("grabbing");
  if(wasDrag){
    suppressClickUntil=performance.now()+400;
    springBack(pull,tilt); /* elastic spring-back, overshoots then settles */
  }else{
    setPull(0,0); /* plain tap: the click handler runs the auto-pull */
  }
}
themeBtn.addEventListener("pointerup",endDrag);
themeBtn.addEventListener("pointercancel",endDrag);
  }, [reduced, fine]);
}
