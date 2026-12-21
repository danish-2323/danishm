// @ts-nocheck — feature logic migrated verbatim from the single-file build;
// typed React boundary is this hook. See README 'Architecture notes'.
import { useEffect } from "react";
import { buildMailLinks } from "../lib/mail";

export function useContact(reduced: boolean, fine: boolean): void {
  useEffect(() => {
/* ---------- postcard → paper rocket ---------- */
(function(){
  var form=document.getElementById("postcard"); if(!form)return;
  var rocket=document.getElementById("rocket"),trail=document.getElementById("rocketTrail"),
      again=document.getElementById("pcAgain"),err=document.getElementById("pcError"),
      done=document.getElementById("pcDone"),mailLink=document.getElementById("pcMailLink"),
      gmailLink=document.getElementById("pcGmailLink");
  form.addEventListener("submit",function(e){
    e.preventDefault();
    if(form.classList.contains("fold"))return;
    var msg=document.getElementById("pcMsg").value.trim();
    var name=document.getElementById("pcName").value.trim();
    var email=document.getElementById("pcEmail").value.trim();
    if(!msg||!name){
      err.textContent="Write a message and your name first — the rocket needs a sender.";
      err.style.display="block";return;
    }
    if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      err.textContent="That email looks incomplete — check it so dansk can reply.";
      err.style.display="block";return;
    }
    err.style.display="none";
    var links=buildMailLinks(name,email,msg); var mailto=links.mailto;
    /* Real links the visitor taps themselves: a delayed programmatic mailto
       click loses the user-gesture permission inside sandboxed frames and
       in-app webviews, so the mail app often never opens. These anchors
       carry the same filled-in letter and always work on a direct tap —
       Gmail covers devices with no default mail app set up. */
    mailLink.href=mailto;
    gmailLink.href=links.gmail;
    function openMail(){var a=document.createElement("a");a.href=mailto;a.target="_top";document.body.appendChild(a);a.click();a.remove();}
    function showDone(){
      done.classList.add("show");
      done.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
      document.getElementById("toast").textContent="Rocket launched — mail options below ↗";
      document.getElementById("toast").classList.add("show");
      setTimeout(function(){document.getElementById("toast").classList.remove("show");},3200);
      try{mailLink.focus({preventScroll:true});}catch(_e){}
    }
    if(reduced){openMail();showDone();return;}
    form.classList.add("fold");
    setTimeout(function(){
      trail.classList.add("show");
      rocket.classList.remove("fly");void rocket.offsetWidth;rocket.classList.add("fly");
    },420);
    /* Best-effort auto-open for plain top-level browsers; the buttons above
       are the reliable path when this is blocked. */
    setTimeout(openMail,1750);
    setTimeout(showDone,2150);
  });
  again.addEventListener("click",function(){
    form.reset();
    form.classList.remove("fold");
    rocket.classList.remove("fly");
    trail.classList.remove("show");
    done.classList.remove("show");
    document.getElementById("pcMsg").focus();
  });
})();

/* copy email */
var toast=document.getElementById("toast");
document.getElementById("copyMail").addEventListener("click",function(){
  var email="danishmoosashameem@gmail.com";
  function done(){toast.textContent="Email copied ✓";toast.classList.add("show");
    setTimeout(function(){toast.classList.remove("show");},2400);}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(email).then(done,function(){toast.textContent=email;document.getElementById("toast").classList.add("show");
      setTimeout(function(){document.getElementById("toast").classList.remove("show");},3200);});
  }else{toast.textContent=email;toast.classList.add("show");
    setTimeout(function(){toast.classList.remove("show");},3200);}
});
  }, [reduced, fine]);
}
