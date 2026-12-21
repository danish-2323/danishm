// @ts-nocheck — feature logic migrated verbatim from the single-file build;
// typed React boundary is this hook. See README 'Architecture notes'.
import { useEffect } from "react";
import { MARQUEE_WORDS, ROLES, NOTEBOOK_PROBLEMS, MODE_SUBTITLES } from "../data/content";

export function useHero(reduced: boolean, fine: boolean): void {
  useEffect(() => {
/* marquee */
var words=MARQUEE_WORDS;
var half=words.map(function(w){return "<span>"+w+" <b>✦</b></span>"}).join("");
document.getElementById("mq").innerHTML=half+half;

/* wave spotlight follows pointer (hover to view) */
function spotlight(el){
  function move(e){
    var r=el.getBoundingClientRect();
    var x=((e.clientX-r.left)/r.width*100), y=((e.clientY-r.top)/r.height*100);
    el.style.setProperty("--mx",x+"%"); el.style.setProperty("--my",y+"%");
    if(e.pointerType==="touch") el.classList.add("touched");
  }
  el.addEventListener("pointermove",move);
  el.addEventListener("pointerdown",move);
}
spotlight(document.querySelector(".hero"));
spotlight(document.querySelector(".contact"));

/* scramble role text */
var roles=ROLES;
var scr=document.getElementById("scramble"), ri=0;
var glyphs="!<>-_\\/[]{}—=+*^?#01";
function scrambleTo(text){
  if(reduced){scr.textContent=text;return;}
  var frame=0, total=26;
  var iv=setInterval(function(){
    frame++;
    var done=Math.floor(text.length*frame/total), out="";
    for(var i=0;i<text.length;i++){
      out+= i<done||text[i]===" " ? text[i] : glyphs[Math.floor(Math.random()*glyphs.length)];
    }
    scr.textContent=out;
    if(frame>=total){clearInterval(iv);scr.textContent=text;}
  },34);
}
setInterval(function(){ri=(ri+1)%roles.length;scrambleTo(roles[ri]);},3400);

/* notebook problems */
var problems=NOTEBOOK_PROBLEMS;
var nb=document.getElementById("notebook"), nbP=document.getElementById("nbProblem"),
    nbS=document.getElementById("nbSolution"), nbI=document.getElementById("nbIdx"),
    nbDots=document.getElementById("nbDots"), pi=0;
problems.forEach(function(_,i){var d=document.createElement("i");if(i===0)d.className="on";nbDots.appendChild(d);});
function showProblem(i){
  pi=(i+problems.length)%problems.length;
  nbP.textContent=problems[pi].p; nbS.innerHTML=problems[pi].s;
  nbI.textContent="#00"+(pi+1);
  Array.prototype.forEach.call(nbDots.children,function(d,j){d.className=j===pi?"on":"";});
}
showProblem(0);
function nextProblem(){
  if(!reduced){nb.classList.remove("flip");void nb.offsetWidth;nb.classList.add("flip");}
  setTimeout(function(){showProblem(pi+1);},reduced?0:240);
}
nb.addEventListener("click",nextProblem);
nb.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();nextProblem();}});
if(fine&&!reduced){
  nb.addEventListener("pointermove",function(e){
    var r=nb.getBoundingClientRect();
    var rx=((e.clientY-r.top)/r.height-.5)*-10, ry=((e.clientX-r.left)/r.width-.5)*12;
    nb.style.transform="rotate(2.5deg) rotateX("+rx+"deg) rotateY("+ry+"deg)";
  });
  nb.addEventListener("pointerleave",function(){nb.style.transform="";});
}

/* mode toggle SDE / AI-ML */
var heroSub=document.getElementById("heroSub");
var subs=MODE_SUBTITLES;
var mS=document.getElementById("modeSde"), mA=document.getElementById("modeAi");
function setMode(ai){
  mS.classList.toggle("on",!ai); mA.classList.toggle("on",ai);
  mS.innerHTML=ai?"SDE":"<i>●</i> SDE"; mA.innerHTML=ai?"<i>●</i> AI-ML":"AI-ML";
  heroSub.innerHTML=ai?subs.ai:subs.sde;
  roles=ai?["AI / ML Builder","NLP Engineer","OpenCV Tinkerer","Researcher","Problem Solver"]
           :["Full-Stack Developer","AI / ML Builder","Hackathon Team Leader","Problem Solver","Researcher"];
  ri=0; scrambleTo(roles[0]);
}
mS.addEventListener("click",function(){setMode(false);});
mA.addEventListener("click",function(){setMode(true);});
  }, [reduced, fine]);
}
