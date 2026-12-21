import type { CSSProperties } from "react";

export function Arena() {
  return (
    <>
<section id="arena">
  <p className="chapter reveal">04 — Code Arena</p>
  <h2 className="reveal">LeetCode <span className="thin">&amp;</span> GitHub</h2>
  <p className="lede reveal">No screenshots of someone else's stats — these are my live profiles, copied exactly. <b>Click any badge coin: it tosses, spins, and lands showing the day it was earned.</b></p>
  <p className="source-line reveal">SOURCE: <a href="https://leetcode.com/u/danish_23" target="_blank" rel="noopener">leetcode.com/u/danish_23</a> · <a href="https://github.com/danish-2323" target="_blank" rel="noopener">github.com/danish-2323</a> — CHECKED 19 DEC 2026</p>

  <div className="arena-grid">
    <article className="arena-panel reveal">
      <div className="ap-head"><h3>LeetCode</h3><a href="https://leetcode.com/u/danish_23" target="_blank" rel="noopener">@danish_23 ↗</a></div>
      <div className="ap-big"><span className="n"><span data-count="562">0</span></span>
        <p>problems solved<br/><b style={{color: "var(--text)"} as CSSProperties}>Rank 173,851</b> · India<br/>Sri Krishna College of Technology</p></div>
      <div className="bars">
        <div className="bar-row"><span className="bl">EASY</span><div className="bar-track"><div className="bar-fill" style={{"--w": "50%", background: "#2fbf71"} as CSSProperties}></div></div><span className="bv">150</span></div>
        <div className="bar-row"><span className="bl">MEDIUM</span><div className="bar-track"><div className="bar-fill" style={{"--w": "98%", background: "#ffb01f"} as CSSProperties}></div></div><span className="bv">293</span></div>
        <div className="bar-row"><span className="bl">HARD</span><div className="bar-track"><div className="bar-fill" style={{"--w": "40%", background: "#ff5a1f"} as CSSProperties}></div></div><span className="bv">119</span></div>
      </div>
      <div className="mini-stats">
        <div><b><span data-count="23">0</span></b><span>Badges</span></div>
        <div><b><span data-count="872">0</span></b><span>Submissions</span></div>
        <div><b><span data-count="70.8" data-dec="1">0</span>%</b><span>Acceptance</span></div>
        <div><b><span data-count="61">0</span></b><span>Reputation</span></div>
      </div>
      <div className="tagrow" aria-label="Languages and top topics">
        <span>Java <b>526</b></span><span>C++ <b>39</b></span><span>Python3 <b>8</b></span>
        <span>Array <b>×355</b></span><span>Math <b>×138</b></span><span>String <b>×136</b></span>
        <span>Hash Table <b>×120</b></span><span>Dynamic Programming <b>×103</b></span>
      </div>
      <p className="source-line">ACTIVE BADGE: 365 DAYS · CONTEST RATING 1356.24 · 2 CONTESTS ATTENDED · 31 SOLUTIONS POSTED</p>
    </article>

    <article className="arena-panel gh reveal">
      <div className="ap-head"><h3>GitHub</h3><a href="https://github.com/danish-2323" target="_blank" rel="noopener">@danish-2323 ↗</a></div>
      <div className="ap-big"><span className="n"><span data-count="454">0</span></span>
        <p>contributions in the last year<br/><b style={{color: "var(--text)"} as CSSProperties}>138-day</b> longest streak<br/>11 Apr – 26 Aug 2026</p></div>
      <div className="heatmap" id="heatmap" role="img" aria-label="GitHub contribution heatmap, 14 December 2025 to 19 December 2026: 454 contributions across 257 active days"></div>
      <div className="heat-cap"><span>14 DEC 2025</span><span>257 ACTIVE DAYS</span><span>19 DEC 2026</span></div>
      <div className="mini-stats">
        <div><b><span data-count="18">0</span></b><span>Public repos</span></div>
        <div><b><span data-count="21">0</span></b><span>Total stars</span></div>
        <div><b><span data-count="4">0</span></b><span>Followers</span></div>
        <div><b><span data-count="2">0</span></b><span>Following</span></div>
      </div>
      <div className="pinned" aria-label="Pinned repositories">
        <a href="https://github.com/danish-2323/ForecastEngine" target="_blank" rel="noopener"><span>◆ ForecastEngine</span><span className="pl">Python · ★ 2</span></a>
        <a href="https://github.com/danish-2323/Buildora23" target="_blank" rel="noopener"><span>◆ Buildora23</span><span className="pl">JavaScript · ★ 2</span></a>
        <a href="https://github.com/danish-2323/EMOTISENSE--AI-v2" target="_blank" rel="noopener"><span>◆ EMOTISENSE--AI-v2</span><span className="pl">Python · ★ 2</span></a>
        <a href="https://github.com/danish-2323/RoadSoS" target="_blank" rel="noopener"><span>◆ RoadSoS</span><span className="pl">JavaScript · ★ 2</span></a>
        <a href="https://github.com/danish-2323/code-review-ai" target="_blank" rel="noopener"><span>◆ code-review-ai</span><span className="pl">Python · ★ 2</span></a>
        <a href="https://github.com/danish-2323/Triage" target="_blank" rel="noopener"><span>◆ Triage</span><span className="pl">Python · ★ 2</span></a>
      </div>
      <p className="source-line">JOINED AUG 2025 · “THINK DEEPLY. BUILD SYSTEMATICALLY. IMPROVE CONSTANTLY.”</p>
    </article>
  </div>

  <div className="trophy reveal">
    <h3>The trophy shelf</h3>
    <p className="lede">Five headline coins — three LeetCode streak badges and my two GitHub achievements. <b>Toss one.</b></p>
    <div className="coin-row" id="featuredCoins"></div>
    <div className="badge-toggle">
      <button className="btn" id="badgeToggle" type="button" aria-expanded="false" data-cursor="all 23">Show all 23 LeetCode badges ↓</button>
    </div>
    <div className="coin-grid" id="allCoins" hidden></div>
    <noscript><p className="lede">Badge coins need JavaScript — see them on <a href="https://leetcode.com/u/danish_23" target="_blank" rel="noopener">my LeetCode profile</a>.</p></noscript>
  </div>

  <div className="game-panel reveal">
    <h3>Commit Catcher</h3>
    <p className="lede" style={{fontSize: "15.5px"} as CSSProperties}>Thirty seconds on the wave. Steer the boat, catch the falling commits and coins, dodge the bugs. How close to my 138-day streak can you get?</p>
    <div className="game-hud">
      <span className="hud-chip">SCORE <b id="gScore">0</b></span>
      <span className="hud-chip">STREAK <b id="gStreak">0</b></span>
      <span className="hud-chip">LIVES <b id="gLives">♥♥♥</b></span>
      <span className="hud-chip">TIME <b id="gTime">30</b>s</span>
      <span className="sp"></span>
      <button className="btn solid" id="gStart" type="button" data-cursor="play">▶ Start game</button>
    </div>
    <canvas id="gameCanvas" width="960" height="420" aria-label="Commit Catcher game canvas. Use left and right arrow keys, mouse, or touch to move the boat."></canvas>
    <p className="game-note"><b>How to play:</b> move with ← → keys, mouse, or touch. <b style={{color: "#2fbf71"} as CSSProperties}>● commit +10</b> · <b style={{color: "#ffb01f"} as CSSProperties}>★ coin +25</b> · <b style={{color: "#ff5a1f"} as CSSProperties}>✕ bug −1 life</b>. Every 5-catch streak adds a bonus. Survive the full 30 seconds.</p>
  </div>
</section>

<div className="wave-strip" aria-hidden="true"></div>
    </>
  );
}
