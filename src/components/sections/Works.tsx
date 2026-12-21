export function Works() {
  return (
    <>
<section id="works">
  <p className="chapter reveal">02 — Selected Work</p>
  <h2 className="reveal">Selected <span className="thin">works</span></h2>
  <p className="lede reveal">Every project started as a lived problem — procurement chaos, unranked vulnerabilities, emergency help that's hard to find, hackathon judging nobody can audit. <b>Hover a card; it tilts. Filter by craft.</b></p>
  <div className="filters reveal" id="filters" role="group" aria-label="Filter projects">
    <button type="button" className="on" data-f="all">All works</button>
    <button type="button" data-f="fullstack">Full-stack</button>
    <button type="button" data-f="ai">AI / ML</button>
    <button type="button" data-f="mobile">Mobile</button>
    <button type="button" data-f="research">Research</button>
  </div>
  <div className="grid" id="projectGrid">
    <article className="card featured reveal" data-cat="fullstack" data-cursor="flagship">
      <span className="badge">INTERNSHIP BUILD</span>
      <div className="idx"><span>CASE / 01</span><span className="cat">FULL-STACK</span></div>
      <h3>ProcureSphere</h3>
      <p className="sub">Enterprise procurement &amp; supplier lifecycle platform</p>
      <p>Built end-to-end during my Java full-stack internship at Dot Com Infoways: React + TypeScript frontend, Spring Boot 3 (Java 21) REST backend, MySQL 8 schema versioned with Flyway migrations, shipped with Docker. On GitHub it lives as <b>procura</b> — Procura 2.0 in my profile README.</p>
      <div className="tags"><span>React</span><span>TypeScript</span><span>Spring Boot</span><span>MySQL</span><span>Docker</span></div>
      <a className="go" href="https://github.com/danish-2323/procura" target="_blank" rel="noopener">View on GitHub <i>↗</i></a>
    </article>
    <article className="card reveal" data-cat="ai" data-cursor="security">
      <div className="idx"><span>CASE / 02</span><span className="cat">AI / ML</span></div>
      <h3>Triage</h3>
      <p className="sub">Context-aware vulnerability prioritisation</p>
      <p>Built at the NEXORA 24h hackathon. Ranks vulnerabilities using product/version matching, CVSS, CISA KEV, EPSS and organisational context — with explainable results, 23/23 automated tests passing and a ranking evaluation framework.</p>
      <div className="tags"><span>Python</span><span>FastAPI</span><span>Streamlit</span><span>Docker</span></div>
      <a className="go" href="https://github.com/danish-2323/Triage" target="_blank" rel="noopener">View on GitHub <i>↗</i></a>
    </article>
    <article className="card reveal" data-cat="mobile" data-cursor="sos">
      <div className="idx"><span>CASE / 03</span><span className="cat">MOBILE</span></div>
      <h3>RoadSoS</h3>
      <p className="sub">Road-safety emergency services finder</p>
      <p>Cross-platform app that locates nearby emergency services via GPS and OpenStreetMap — distance-based discovery, offline location caching, voice-triggered SOS workflows and a Flask REST backend.</p>
      <div className="tags"><span>React Native</span><span>Expo</span><span>Flask</span><span>OpenStreetMap</span></div>
      <a className="go" href="https://github.com/danish-2323/RoadSoS" target="_blank" rel="noopener">View on GitHub <i>↗</i></a>
    </article>
    <article className="card reveal" data-cat="ai" data-cursor="signals">
      <div className="idx"><span>CASE / 04</span><span className="cat">AI / ML</span></div>
      <h3>EmotiSense AI</h3>
      <p className="sub">Real-time student engagement prototype</p>
      <p>Experimental pipeline fusing facial-emotion, audio and screen-activity signals into session-level focus/stress indicators — WebSocket streaming, session logging and CSV/PDF reports.</p>
      <div className="tags"><span>FastAPI</span><span>OpenCV</span><span>WebSockets</span><span>NLP</span></div>
      <a className="go" href="https://github.com/danish-2323/EMOTISENSE--AI-v2" target="_blank" rel="noopener">View on GitHub <i>↗</i></a>
    </article>
    <article className="card reveal" data-cat="fullstack ai" data-cursor="fairness">
      <div className="idx"><span>CASE / 05</span><span className="cat">FULL-STACK</span></div>
      <h3>VerifyThon</h3>
      <p className="sub">Transparent hackathon judging</p>
      <p>Born from judging I couldn't audit as a participant: a transparency layer for hackathon scoring with anomaly detection, so teams can see how results were reached — not just who won.</p>
      <div className="tags"><span>React</span><span>FastAPI</span><span>Anomaly Detection</span></div>
      <a className="go" href="https://github.com/danish-2323/verifython" target="_blank" rel="noopener">View on GitHub <i>↗</i></a>
    </article>
    <article className="card reveal" data-cat="ai fullstack" data-cursor="placement">
      <div className="idx"><span>CASE / 06</span><span className="cat">AI / ML</span></div>
      <h3>AI Placement Platform</h3>
      <p className="sub">Placement prep, matched to the student</p>
      <p>An AI-assisted placement platform connecting student profiles, skills and preparation — paired with a resume parser that extracts structured JSON/XML from 500+ documents at 90% accuracy.</p>
      <div className="tags"><span>Python</span><span>NLP</span><span>spaCy</span><span>React</span></div>
      <a className="go" href="https://github.com/danish-2323/resumeparser_app" target="_blank" rel="noopener">View on GitHub <i>↗</i></a>
    </article>
    <article className="card reveal" data-cat="research" data-cursor="research">
      <div className="idx"><span>CASE / 07</span><span className="cat">RESEARCH</span></div>
      <h3>AI-ATS Bias Review</h3>
      <p className="sub">Systematic literature review — manuscript in preparation</p>
      <p>Screened 66 records and synthesised 55 studies on the limitations, bias and challenges of AI-driven applicant tracking systems. The question behind all my resume tooling: who does the parser quietly leave behind?</p>
      <div className="tags"><span>SLR</span><span>Fairness</span><span>55 studies</span></div>
    </article>
    <article className="card reveal" data-cat="ai" data-cursor="nlp">
      <div className="idx"><span>CASE / 08</span><span className="cat">AI / ML</span></div>
      <h3>NLP Toolkit</h3>
      <p className="sub">Autocorrect + 10-language translator</p>
      <p>Smart autocorrect (spaCy, TextBlob) with custom feature engineering over 10K+ text samples — +30% accuracy over baseline — plus a multilingual translator with sub-2s latency. Built at Pinnacle Labs.</p>
      <div className="tags"><span>spaCy</span><span>TextBlob</span><span>Python</span></div>
      <a className="go" href="https://github.com/danish-2323/Autocorrect_tool" target="_blank" rel="noopener">View on GitHub <i>↗</i></a>
    </article>
  </div>
</section>
    </>
  );
}
