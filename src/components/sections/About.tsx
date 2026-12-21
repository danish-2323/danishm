import type { CSSProperties } from "react";
import portrait from "../../assets/images/portrait.jpg";

export function About() {
  return (
    <>
<section id="about">
  <p className="chapter reveal">01 — About</p>
  <h2 className="reveal">Driven by <span className="thin">problems.</span><br/>Shipping <span className="thin">proof.</span></h2>
  <div className="about-grid">
    <div className="portrait-wrap reveal">
      <div className="portrait-ring" aria-hidden="true"></div>
      <div className="portrait" id="portrait" data-cursor="that's me">
        <img src={portrait} alt="Portrait of Danish M in a pinstripe suit with a red tie" width="551" height="709" />
        <div className="pwave" aria-hidden="true"></div>
        <div className="foam" aria-hidden="true"></div>
      </div>
      <span className="portrait-stamp" aria-hidden="true">dansk ✦</span>
      <p className="portrait-cap">DANISH M <b>·</b> NATIVE: THENI <b>·</b> NOW COIMBATORE</p>
    </div>
    <div>
    <p className="big-quote reveal">“I don't build demos for marks. I build the tool <b>I wish existed</b> <span className="acc">yesterday.</span>”</p>
    <div className="about-copy reveal" style={{marginTop: "26px"} as CSSProperties}>
      <p>Hi, I'm <b>Danish M</b> — everyone calls me <b>dansk</b>. I'm a native of <b>Theni, Tamil Nadu</b>, schooled there through my SSLC and HSC, and now a third-year <b>B.Tech Artificial Intelligence &amp; Data Science</b> student at Sri Krishna College of Engineering &amp; Technology (SKCT), Coimbatore, and class representative for <b>60+ students</b>.</p>
      <p>My work sits where full-stack engineering meets applied AI: enterprise platforms in <b>Java 21 + Spring Boot + React</b>, AI services in <b>FastAPI</b>, and mobile apps in <b>React Native</b>. Along the way I've done four internships, competed in <b>15+ hackathons</b>, and I'm writing a systematic literature review on bias in AI hiring systems — because the tools that judge people should themselves be judged. Tap the black bars: <span className="redact" title="Tap to reveal">562 LeetCode problems solved + the 365-day badge</span> and <span className="redact" title="Tap to reveal">Top 5 of 50 teams at Hack and Beyond</span>.</p>
      <div className="fact-row">
        <span className="fact">Native <b>Theni, TN</b></span>
        <span className="fact">SSLC <b>93.8%</b></span>
        <span className="fact">HSC Bio-Maths <b>89.33%</b></span>
        <span className="fact">CGPA <b>8.20</b></span>
        <span className="fact">Class of <b>2028</b></span>
        <span className="fact">Seeking <b>SDE / AI-ML roles</b></span>
        <span className="fact">LinkedIn community <b>6,900+</b></span>
      </div>
    </div>
    </div>
  </div>
  <div className="stats">
    <div className="stat reveal"><div className="num"><span data-count="562">0</span></div><p>LeetCode problems solved — 150 Easy · 293 Medium · 119 Hard, with the 365-day badge</p></div>
    <div className="stat reveal"><div className="num"><span data-count="15">0</span><em>+</em></div><p>Hackathons competed in, including IBM Z Datathon and Flipkart GRiD 8.0</p></div>
    <div className="stat reveal"><div className="num"><span data-count="60">0</span><em>+</em></div><p>Students represented as class representative — faculty liaison &amp; events</p></div>
    <div className="stat reveal"><div className="num"><span data-count="8.20" data-dec="2">0</span></div><p>CGPA across semesters 1–4 at SKCT, trending up: 7.85 → 8.65</p></div>
  </div>
</section>
    </>
  );
}
