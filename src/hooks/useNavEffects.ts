// @ts-nocheck — feature logic migrated verbatim from the single-file build;
// typed React boundary is this hook. See README 'Architecture notes'.
import { useEffect } from "react";

export function useNavEffects(reduced: boolean, fine: boolean): void {
  useEffect(() => {
/* reveal variants + stagger (assigned before observing) */
(function(){
  var variants=["rv-left","rv-zoom","rv-right","rv-blur"], vi=0;
  document.querySelectorAll(".reveal").forEach(function(el){
    if(!el.classList.contains("route")&&!el.classList.contains("postcard-zone")){
      el.classList.add(variants[vi++%variants.length]);
    }
  });
  var staggerSel=".grid .reveal,.stats .reveal,.skill-grid .reveal,.ach .reveal,.timeline .reveal,.arena-grid .reveal";
  var groups={};
  document.querySelectorAll(staggerSel).forEach(function(el){
    var key=el.parentNode.className;
    groups[key]=(groups[key]||0)+1;
    el.style.transitionDelay=((groups[key]-1)%4)*90+"ms";
  });
})();

/* reveal on scroll + counters */
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(!en.isIntersecting)return;
    en.target.classList.add("in"); io.unobserve(en.target);
    setTimeout(function(){en.target.style.transitionDelay="";},1100);
    en.target.querySelectorAll("[data-count]").forEach(function(el){
      var target=parseFloat(el.getAttribute("data-count")), dec=parseInt(el.getAttribute("data-dec")||"0",10);
      if(reduced){el.textContent=target.toFixed(dec);return;}
      var t0=null;
      function step(ts){ if(!t0)t0=ts; var p=Math.min((ts-t0)/1400,1);
        el.textContent=(target*(1-Math.pow(1-p,3))).toFixed(dec);
        if(p<1)requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
  });
},{threshold:.05,rootMargin:"0px 0px 14% 0px"});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});
/* safety net: nothing stays hidden if observation is missed */
setTimeout(function(){
  document.querySelectorAll(".reveal:not(.in)").forEach(function(el){
    if(el.getBoundingClientRect().top<window.innerHeight)el.classList.add("in");
  });
},3500);

/* redacted facts: tap to reveal (touch) */
document.querySelectorAll(".redact").forEach(function(el){
  el.addEventListener("click",function(){el.classList.toggle("open");});
});

/* scroll progress + active nav/rail + parallax + timeline draw */
var progress=document.getElementById("progress");
var sections=["story","about","works","toolkit","arena","journey","wins","contact"];
var parallaxEls=Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
var heroInner=document.querySelector(".hero-inner"), heroEl=document.querySelector(".hero");
var timelineEl=document.querySelector(".timeline"), toTopEl=document.getElementById("toTop");
var marqueeEl=document.querySelector(".marquee"), lastScrollY=window.scrollY||0;
function onScroll(){
  var h=document.documentElement;
  var max=h.scrollHeight-h.clientHeight;
  var pct=max>0?(h.scrollTop/max*100):0;
  progress.style.width=pct+"%";
  if(toTopEl){
    toTopEl.style.setProperty("--p",pct);
    toTopEl.classList.toggle("show",h.scrollTop>720);
  }
  if(!reduced){
    var vh=window.innerHeight;
    parallaxEls.forEach(function(el){
      var r=el.parentNode.getBoundingClientRect();
      if(r.bottom<-80||r.top>vh+80)return;
      var speed=parseFloat(el.getAttribute("data-parallax"))||0.15;
      var offset=(r.top+r.height/2-vh/2)*-speed;
      el.style.transform="translateY("+offset.toFixed(1)+"px) scale(1.07)";
    });
    if(heroInner&&heroEl&&h.scrollTop<heroEl.offsetHeight){
      heroInner.style.transform="translateY("+(h.scrollTop*0.16).toFixed(1)+"px)";
      heroInner.style.opacity=Math.max(0.12,1-h.scrollTop/(heroEl.offsetHeight*0.92));
    }else if(heroInner){heroInner.style.transform="";heroInner.style.opacity="";}
    if(marqueeEl){
      var delta=h.scrollTop-lastScrollY;
      var skew=Math.max(-2.2,Math.min(2.2,delta*0.045));
      marqueeEl.style.transform="skewY("+skew.toFixed(2)+"deg)";
    }
  }
  lastScrollY=h.scrollTop;
  if(timelineEl){
    var tr=timelineEl.getBoundingClientRect();
    var tp=(window.innerHeight*0.72-tr.top)/Math.max(tr.height,1);
    timelineEl.style.setProperty("--tlp",Math.max(0,Math.min(1,tp)).toFixed(3));
  }
  var current="story";
  sections.forEach(function(id){
    var el=document.getElementById(id);
    if(el&&el.getBoundingClientRect().top<window.innerHeight*.45)current=id;
  });
  document.querySelectorAll("#pillnav a").forEach(function(a){
    a.classList.toggle("active",a.getAttribute("href")==="#"+current);
  });
  document.querySelectorAll("#rail a").forEach(function(a){
    a.classList.toggle("active",a.getAttribute("href")==="#"+current);
  });
}
var scrollTicking=false;
window.addEventListener("scroll",function(){
  if(scrollTicking)return; scrollTicking=true;
  requestAnimationFrame(function(){onScroll();scrollTicking=false;});
},{passive:true});
window.addEventListener("resize",onScroll,{passive:true});
onScroll();

/* cursor label */
if(fine&&!reduced){
  var cur=document.getElementById("cursor"), tag=document.getElementById("cursorTag");
  var cx=innerWidth/2, cy=innerHeight/2, tx=cx, ty=cy;
  document.addEventListener("pointermove",function(e){
    tx=e.clientX; ty=e.clientY; cur.style.opacity="1";
    var t=e.target.closest("[data-cursor]");
    if(t){tag.textContent=t.getAttribute("data-cursor");cur.classList.add("show-tag");}
    else cur.classList.remove("show-tag");
  });
  (function loop(){
    cx+=(tx-cx)*.22; cy+=(ty-cy)*.22;
    cur.style.transform="translate("+cx+"px,"+cy+"px)";
    requestAnimationFrame(loop);
  })();
}

/* portrait foam bubbles + tilt */
(function(){
  var foam=document.querySelector(".portrait .foam");
  if(foam&&!reduced){
    for(var i=0;i<14;i++){
      var b=document.createElement("i"), sz=4+Math.random()*9;
      b.style.width=sz+"px"; b.style.height=sz+"px";
      b.style.left=(4+Math.random()*90)+"%";
      b.style.animationDelay=(Math.random()*4.5)+"s";
      b.style.animationDuration=(3.6+Math.random()*2.4)+"s";
      foam.appendChild(b);
    }
  }
  var portrait=document.getElementById("portrait");
  if(portrait&&fine&&!reduced){
    portrait.addEventListener("pointermove",function(e){
      var r=portrait.getBoundingClientRect();
      var rx=((e.clientY-r.top)/r.height-.5)*-9, ry=((e.clientX-r.left)/r.width-.5)*11;
      portrait.style.animation="none";
      portrait.style.transform="rotate(-1deg) rotateX("+rx+"deg) rotateY("+ry+"deg) translateY(-6px)";
    });
    portrait.addEventListener("pointerleave",function(){
      portrait.style.animation=""; portrait.style.transform="";
    });
  }
})();
  }, [reduced, fine]);
}
