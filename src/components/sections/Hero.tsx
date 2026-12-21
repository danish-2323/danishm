export function Hero() {
  return (
    <>
<div className="hero" id="story">
  <div className="wave-layer wave-faint" data-parallax="0.16" aria-hidden="true"></div>
  <div className="wave-layer wave-reveal" data-parallax="0.26" aria-hidden="true"></div>
  <div className="hero-foam" id="heroFoam" aria-hidden="true"></div>
  <div className="hero-shade" aria-hidden="true"></div>
  <div className="hero-inner" id="top">
    <div>
      <p className="kicker">Full-Stack Developer <b>·</b> AI &amp; Data Science <b>·</b> Theni → Coimbatore</p>
      <h1>Danish<span className="outline">M<span className="wave-word">.</span></span></h1>
      <p className="role-line">&gt; <span className="scr" id="scramble">Full-Stack Developer</span><span className="caret" aria-hidden="true">_</span></p>
      <p className="hero-sub" id="heroSub">I find the problems students and teams actually live with — then ship them back as <span className="acc">working software</span>. B.Tech AI &amp; DS at <b>SKCT</b>, building Java/Spring Boot + React systems and FastAPI AI tools.</p>
      <div className="cta-row">
        <a className="btn solid" href="#works" data-cursor="see works">See my works ↓</a>
        <a className="btn" href="https://github.com/danish-2323" target="_blank" rel="noopener" data-cursor="github ↗">GitHub ↗</a>
        <span className="hint"><span className="pulse"></span> HOVER TO REVEAL THE WAVE</span>
      </div>
    </div>
    <div className="notebook-wrap">
      <div className="notebook" id="notebook" role="button" tabIndex={0} aria-label="Problem notebook — activate for the next problem I solved" data-cursor="next problem">
        <div className="nb-head"><span>PROBLEM</span><span id="nbIdx">#001</span></div>
        <p className="nb-problem" id="nbProblem"></p>
        <p className="nb-solution" id="nbSolution"></p>
        <div className="nb-foot">
          <div className="nb-dots" id="nbDots"></div>
          <button className="nb-next" id="nbNext" type="button">NEXT PROBLEM →</button>
        </div>
      </div>
    </div>
  </div>
  <div className="hero-foot"><div className="hero-foot-in">
    <span>SYSTEMS</span><span>AI / ML</span><span>RESEARCH</span>
    <span className="sp">SCROLL TO EXPLORE ↓</span>
  </div></div>
</div>

<div className="marquee" aria-hidden="true"><div className="mq-track" id="mq"></div></div>
    </>
  );
}
