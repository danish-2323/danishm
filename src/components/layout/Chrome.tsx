export function Chrome() {
  return (
    <>
<div id="preloader" role="status" aria-label="Loading Danish M portfolio">
  <div className="pre-top"><span>Danish M</span><span className="pre-top-r">Portfolio · 2026</span></div>
  <div className="pre-marquee" aria-hidden="true"><div className="pre-track"><span>Full-Stack Developer <i>•</i> AI/ML Engineer <i>•</i> Problem Solver <i>•</i> Full-Stack Developer <i>•</i> AI/ML Engineer <i>•</i> Problem Solver <i>•</i> </span><span>Full-Stack Developer <i>•</i> AI/ML Engineer <i>•</i> Problem Solver <i>•</i> Full-Stack Developer <i>•</i> AI/ML Engineer <i>•</i> Problem Solver <i>•</i> </span></div></div>
  <div className="pre-pill"><span>Loading</span><span id="prePct">0%</span><span className="pre-pill-bar" aria-hidden="true"><b></b></span></div>
  <p className="pre-status" id="preStatus">Preparing portfolio</p>
  <span className="pre-skip">Tap to skip</span>
</div>
<div id="progress"></div>
<canvas id="trail" aria-hidden="true"></canvas>
<div id="spotlight" aria-hidden="true"></div>
<button id="toTop" type="button" aria-label="Back to top" data-cursor="top ↑"><span>↑</span></button>
<div id="cursor" aria-hidden="true"><div className="dot"></div><div className="tag" id="cursorTag">dansk</div></div>
    </>
  );
}
