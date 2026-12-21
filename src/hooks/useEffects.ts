// @ts-nocheck — feature logic migrated verbatim from the single-file build;
// typed React boundary is this hook. See README 'Architecture notes'.
import { useEffect } from "react";

export function useEffects(reduced: boolean, fine: boolean): void {
  useEffect(() => {
/* ---------- animation layer ---------- */
(function(){
  /* hero foam bubbles rising through the wave */
  var foam=document.getElementById("heroFoam");
  if(foam&&!reduced){
    var count=window.innerWidth<700?12:22;
    for(var i=0;i<count;i++){
      var b=document.createElement("i"),sz=3+Math.random()*8;
      b.style.width=sz+"px";b.style.height=sz+"px";
      b.style.left=(Math.random()*98)+"%";
      b.style.animationDuration=(7+Math.random()*8)+"s";
      b.style.animationDelay=(-Math.random()*12)+"s";
      foam.appendChild(b);
    }
  }
  /* chip + heatmap cascade delays */
  document.querySelectorAll(".skill-col").forEach(function(col){
    col.querySelectorAll(".chips span").forEach(function(chip,j){
      chip.style.setProperty("--d",(j*55)+"ms");
    });
  });
  document.querySelectorAll(".heatmap i").forEach(function(cell,j){
    cell.style.setProperty("--d",Math.min(j*3,900)+"ms");
  });
  /* route: clear entrance delays once the boat lands, so hover stays responsive */
  var route=document.getElementById("route");
  if(route){
    var routeIO=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting)return;
        routeIO.disconnect();
        setTimeout(function(){
          route.querySelectorAll(".route-stop").forEach(function(s){s.style.transitionDelay="0s";});
        },2900);
      });
    },{threshold:.25});
    routeIO.observe(route);
  }
  /* chapter labels scramble in */
  if(!reduced&&"IntersectionObserver" in window){
    var chapIO=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting)return;
        chapIO.unobserve(en.target);
        var el=en.target,text=el.getAttribute("data-text")||el.textContent,frame=0,total=20;
        el.setAttribute("data-text",text);
        var iv=setInterval(function(){
          frame++;
          var done=Math.floor(text.length*frame/total),out="";
          for(var k=0;k<text.length;k++){
            out+=k<done||text[k]===" "||text[k]==="—"?text[k]:glyphs[Math.floor(Math.random()*glyphs.length)];
          }
          el.textContent=out;
          if(frame>=total){clearInterval(iv);el.textContent=text;}
        },36);
      });
    },{threshold:.6});
    document.querySelectorAll(".chapter").forEach(function(el){chapIO.observe(el);});
  }
  /* back to top */
  var toTop=document.getElementById("toTop");
  if(toTop)toTop.addEventListener("click",function(){
    window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});
  });
  if(!fine||reduced)return;
  /* magnetic buttons */
  document.querySelectorAll(".btn,.socials a,.iconbtn,.resumebtn,#toTop").forEach(function(el){
    el.addEventListener("pointermove",function(e){
      var r=el.getBoundingClientRect();
      var dx=(e.clientX-r.left-r.width/2)/r.width, dy=(e.clientY-r.top-r.height/2)/r.height;
      el.style.transform="translate("+(dx*10).toFixed(1)+"px,"+(dy*8-2).toFixed(1)+"px)";
    });
    el.addEventListener("pointerleave",function(){el.style.transform="";});
  });
  /* gentle tilt for panels (project cards already tilt harder) */
  document.querySelectorAll(".stat,.skill-col,.ach>div,.arena-panel").forEach(function(el){
    el.addEventListener("pointermove",function(e){
      var r=el.getBoundingClientRect();
      var px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
      el.style.transform="perspective(950px) rotateX("+((py-.5)*-4).toFixed(2)+"deg) rotateY("+((px-.5)*5).toFixed(2)+"deg) translateY(-3px)";
    });
    el.addEventListener("pointerleave",function(){el.style.transform="";});
  });
  /* cursor foam trail + soft spotlight */
  var canvas=document.getElementById("trail"),spot=document.getElementById("spotlight");
  if(!canvas)return;
  var ctx=canvas.getContext("2d"),parts=[],lastX=-99,lastY=-99,running=false;
  var sx=innerWidth/2,sy=innerHeight/2,tx2=sx,ty2=sy;
  function resize(){canvas.width=innerWidth;canvas.height=innerHeight;}
  resize();window.addEventListener("resize",resize,{passive:true});
  var trailColors=["rgba(127,208,255,","rgba(234,242,248,","rgba(255,176,31,","rgba(61,139,219,"];
  function loop(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    parts=parts.filter(function(p){
      p.x+=p.vx;p.y+=p.vy;p.vy-=0.035;p.life-=0.022;p.r*=0.985;
      if(p.life<=0)return false;
      ctx.beginPath();ctx.arc(p.x,p.y,Math.max(p.r,0.4),0,7);
      ctx.fillStyle=p.c+(p.life*0.75)+")";ctx.fill();
      return true;
    });
    sx+=(tx2-sx)*0.09;sy+=(ty2-sy)*0.09;
    if(spot)spot.style.transform="translate("+sx+"px,"+sy+"px)";
    if(parts.length||Math.abs(tx2-sx)>1||Math.abs(ty2-sy)>1){requestAnimationFrame(loop);}
    else running=false;
  }
  function kick(){if(!running){running=true;requestAnimationFrame(loop);}}
  document.addEventListener("pointermove",function(e){
    if(e.pointerType!=="mouse"&&e.pointerType!=="pen")return;
    tx2=e.clientX;ty2=e.clientY;
    if(spot)spot.style.opacity="1";
    var dx=e.clientX-lastX,dy=e.clientY-lastY;
    if(dx*dx+dy*dy>180&&parts.length<80){
      lastX=e.clientX;lastY=e.clientY;
      parts.push({x:e.clientX+(Math.random()-.5)*10,y:e.clientY+(Math.random()-.5)*10,
        vx:(Math.random()-.5)*0.7,vy:-0.35-Math.random()*0.7,
        r:2.2+Math.random()*4.6,life:1,
        c:trailColors[Math.floor(Math.random()*trailColors.length)]});
    }
    kick();
  },{passive:true});
  document.addEventListener("pointerleave",function(){if(spot)spot.style.opacity="0";});
})();
  }, [reduced, fine]);
}
