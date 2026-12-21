// @ts-nocheck — feature logic migrated verbatim from the single-file build;
// typed React boundary is this hook. See README 'Architecture notes'.
import { useEffect } from "react";

export function useGame(reduced: boolean, fine: boolean): void {
  useEffect(() => {
/* ---------- Commit Catcher game ---------- */
(function(){
  var canvas=document.getElementById("gameCanvas"); if(!canvas)return;
  var ctx=canvas.getContext("2d");
  var W=canvas.width,H=canvas.height;
  var scoreEl=document.getElementById("gScore"),streakEl=document.getElementById("gStreak"),
      livesEl=document.getElementById("gLives"),timeEl=document.getElementById("gTime"),
      startBtn=document.getElementById("gStart");
  var playing=false,score=0,streak=0,bestStreak=0,lives=3,timeLeft=30,elapsed=0,lastTs=0,spawnT=0;
  var boat={x:W/2,w:118,h:26},items=[],keys={};
  function hud(){
    scoreEl.textContent=score; streakEl.textContent=streak;
    livesEl.textContent=lives>0?Array(lives+1).join("♥"):"—";
    timeEl.textContent=Math.ceil(timeLeft);
  }
  function waveY(x,t){return H-58+Math.sin(x/90+t*2.2)*7+Math.sin(x/37-t*3.1)*3;}
  function draw(t){
    ctx.clearRect(0,0,W,H);
    var grad=ctx.createLinearGradient(0,0,0,H);
    grad.addColorStop(0,"#0b2438");grad.addColorStop(1,"#08131f");
    ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
    ctx.fillStyle="rgba(234,242,248,.5)";
    for(var s=0;s<46;s++){var sx=((s*2654435761)%1000)/1000*W,sy=((s*40503)%1000)/1000*(H-150);ctx.fillRect(sx,sy,2,2);}
    /* falling items */
    items.forEach(function(it){
      ctx.save();ctx.translate(it.x,it.y);ctx.rotate(it.rot);
      if(it.type==="commit"){
        ctx.fillStyle="#2fbf71";ctx.beginPath();ctx.arc(0,0,13,0,7);ctx.fill();
        ctx.strokeStyle="#eaf2f8";ctx.lineWidth=3;ctx.beginPath();
        ctx.moveTo(-6,0);ctx.lineTo(-1,5);ctx.lineTo(7,-5);ctx.stroke();
      }else if(it.type==="coin"){
        ctx.fillStyle="#ffb01f";ctx.beginPath();ctx.arc(0,0,14,0,7);ctx.fill();
        ctx.strokeStyle="#ff5a1f";ctx.lineWidth=3;ctx.stroke();
        ctx.fillStyle="#7a3a00";ctx.font="bold 15px Manrope,sans-serif";
        ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("★",0,1);
      }else{
        ctx.fillStyle="#ff5a1f";ctx.beginPath();ctx.arc(0,0,14,0,7);ctx.fill();
        ctx.strokeStyle="#fff";ctx.lineWidth=3.4;ctx.beginPath();
        ctx.moveTo(-6,-6);ctx.lineTo(6,6);ctx.moveTo(6,-6);ctx.lineTo(-6,6);ctx.stroke();
      }
      ctx.restore();
    });
    /* wave */
    ctx.beginPath();ctx.moveTo(0,H);
    for(var x=0;x<=W;x+=8)ctx.lineTo(x,waveY(x,t));
    ctx.lineTo(W,H);ctx.closePath();
    ctx.fillStyle="rgba(29,78,137,.85)";ctx.fill();
    ctx.beginPath();
    for(var x2=0;x2<=W;x2+=8){var y=waveY(x2,t);if(x2===0)ctx.moveTo(x2,y);else ctx.lineTo(x2,y);}
    ctx.strokeStyle="rgba(234,242,248,.85)";ctx.lineWidth=3;ctx.stroke();
    /* boat */
    var by=waveY(boat.x,t)-14;
    ctx.save();ctx.translate(boat.x,by);ctx.rotate(Math.sin(t*2.2)*0.045);
    ctx.fillStyle="#f4ecd9";ctx.strokeStyle="#17314e";ctx.lineWidth=2.5;
    ctx.beginPath();ctx.moveTo(-boat.w/2,0);ctx.lineTo(boat.w/2,0);ctx.lineTo(boat.w/2-20,boat.h);
    ctx.lineTo(-boat.w/2+20,boat.h);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#ff5a1f";ctx.fillRect(-boat.w/2,-7,boat.w,8);
    ctx.strokeStyle="#eaf2f8";ctx.lineWidth=3;ctx.beginPath();
    ctx.moveTo(0,-6);ctx.lineTo(0,-52);ctx.stroke();
    ctx.fillStyle="#eaf2f8";ctx.beginPath();
    ctx.moveTo(3,-52);ctx.lineTo(40,-14);ctx.lineTo(3,-14);ctx.closePath();ctx.fill();
    ctx.restore();
    if(!playing){
      ctx.fillStyle="rgba(8,19,31,.55)";ctx.fillRect(0,0,W,H);
      ctx.fillStyle="#eef4fa";ctx.textAlign="center";
      ctx.font="44px Anton,sans-serif";
      ctx.fillText(elapsed>0?"GAME OVER — "+score+" PTS":"COMMIT CATCHER",W/2,H/2-16);
      ctx.font="600 17px Manrope,sans-serif";ctx.fillStyle="#9db4c9";
      ctx.fillText(elapsed>0?("Best streak "+bestStreak+" · press Start to ride again")
        :"Catch commits and coins. Dodge the bugs. 30 seconds.",W/2,H/2+22);
    }
  }
  function spawn(){
    var r=Math.random();
    var type=r<0.62?"commit":(r<0.8?"coin":"bug");
    items.push({x:36+Math.random()*(W-72),y:-24,vy:165+Math.random()*130+elapsed*5,
      type:type,rot:0,vr:(Math.random()-.5)*2.4});
  }
  function end(){
    playing=false;startBtn.textContent="↺ Play again";hud();draw(performance.now()/1000);
  }
  function step(ts){
    if(!playing)return;
    var dt=Math.min((ts-lastTs)/1000,0.05);lastTs=ts;
    elapsed+=dt;timeLeft=Math.max(0,30-elapsed);
    if(keys.left)boat.x-=520*dt;
    if(keys.right)boat.x+=520*dt;
    boat.x=Math.max(boat.w/2,Math.min(W-boat.w/2,boat.x));
    spawnT-=dt;
    if(spawnT<=0){spawn();spawnT=Math.max(0.34,0.78-elapsed*0.014);}
    var by=waveY(boat.x,ts/1000)-14;
    items=items.filter(function(it){
      it.y+=it.vy*dt;it.rot+=it.vr*dt;
      var caught=Math.abs(it.x-boat.x)<boat.w/2+8&&it.y>by-26&&it.y<by+22;
      if(caught){
        if(it.type==="bug"){lives--;streak=0;if(lives<=0){hud();end();}}
        else{
          streak++;bestStreak=Math.max(bestStreak,streak);
          score+=it.type==="coin"?25:10;
          if(streak%5===0)score+=15;
        }
        hud();return false;
      }
      if(it.y>H-34){if(it.type!=="bug")streak=0;hud();return false;}
      return true;
    });
    hud();draw(ts/1000);
    if(timeLeft<=0){end();return;}
    if(playing)requestAnimationFrame(step);
  }
  function start(){
    score=0;streak=0;bestStreak=0;lives=3;timeLeft=30;elapsed=0;items=[];spawnT=0;
    boat.x=W/2;playing=true;startBtn.textContent="■ Playing…";hud();
    lastTs=performance.now();requestAnimationFrame(step);
  }
  startBtn.addEventListener("click",start);
  function pointMove(e){
    var r=canvas.getBoundingClientRect();
    boat.x=(e.clientX-r.left)/r.width*W;
  }
  canvas.addEventListener("pointermove",function(e){if(playing)pointMove(e);});
  canvas.addEventListener("pointerdown",function(e){if(playing)pointMove(e);});
  document.addEventListener("keydown",function(e){
    if(!playing)return;
    if(e.key==="ArrowLeft"){keys.left=true;e.preventDefault();}
    if(e.key==="ArrowRight"){keys.right=true;e.preventDefault();}
  });
  document.addEventListener("keyup",function(e){
    if(e.key==="ArrowLeft")keys.left=false;
    if(e.key==="ArrowRight")keys.right=false;
  });
  hud();draw(0);
})();
  }, [reduced, fine]);
}
