export function Header() {
  return (
    <>
<header>
  <nav className="nav" aria-label="Main">
    <a className="brand" href="#top" data-cursor="home"><span className="br">{'{ }'}</span>dansk</a>
    <div className="pillnav" id="pillnav">
      <a href="#story" className="active">Story</a>
      <a href="#works">Works</a>
      <a href="#toolkit">Toolkit</a>
      <a href="#arena">Arena</a>
      <a href="#journey">Journey</a>
      <a href="#contact">Contact</a>
    </div>
    <div className="nav-right">
      <div className="mode" role="group" aria-label="Focus mode">
        <button id="modeSde" className="on" type="button"><i>●</i> SDE</button>
        <button id="modeAi" type="button">AI-ML</button>
      </div>
      <a className="resumebtn" href="resume.pdf" download data-cursor="pdf ↓">▤ RESUME</a>
      <button className="bell-pull" id="themeBtn" type="button" aria-label="Pull the bell to switch to dark theme" aria-pressed="true" data-cursor="pull ↓">
        <span className="bell-rig" aria-hidden="true">
          <span className="bell-mount"></span>
          <span className="bell-rope"></span>
          <span className="bell-wrap">
            <span className="bell-ring r1"></span><span className="bell-ring r2"></span><span className="bell-ring r3"></span>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <defs>
                <linearGradient id="bellGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffe3a1"/><stop offset=".45" stopColor="#f2b63c"/>
                  <stop offset=".78" stopColor="#c9831a"/><stop offset="1" stopColor="#96600f"/>
                </linearGradient>
              </defs>
              <circle cx="24" cy="5.5" r="3.4" fill="none" stroke="#a8731c" strokeWidth="2.6"/>
              <path d="M24 8c-6.8 0-11 5.6-11 13.4V29c0 3.6-2.6 5.6-5.6 7.6h33.2C37.6 34.6 35 32.6 35 29v-7.6C35 13.6 30.8 8 24 8Z"
                fill="url(#bellGold)" stroke="#7a5518" strokeWidth="1.6" strokeLinejoin="round"/>
              <path d="M9.5 32.6h29" stroke="#8a5a12" strokeWidth="2" strokeLinecap="round" opacity=".65"/>
              <ellipse cx="18" cy="17" rx="3.2" ry="6" fill="#fff6dc" opacity=".55" transform="rotate(-14 18 17)"/>
              <g className="bell-clapper"><line x1="24" y1="34" x2="24" y2="40" stroke="#7a5518" strokeWidth="2.4"/>
                <circle cx="24" cy="42" r="3.8" fill="#8a5a17" stroke="#5f3d0d" strokeWidth="1.2"/></g>
            </svg>
            <span className="bell-icon moon">☾</span><span className="bell-icon sun">☀</span>
          </span>
          <span className="bell-hint">PULL</span>
        </span>
      </button>
    </div>
  </nav>
</header>

<nav className="rail" id="rail" aria-label="Sections">
  <a href="#story" className="active"><span>HOME</span><b></b></a>
  <a href="#about"><span>ABOUT</span><b></b></a>
  <a href="#works"><span>WORKS</span><b></b></a>
  <a href="#toolkit"><span>TOOLKIT</span><b></b></a>
  <a href="#arena"><span>CODE ARENA</span><b></b></a>
  <a href="#journey"><span>JOURNEY</span><b></b></a>
  <a href="#wins"><span>ACHIEVEMENTS</span><b></b></a>
  <a href="#contact"><span>CONTACT</span><b></b></a>
</nav>
    </>
  );
}
