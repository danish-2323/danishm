import type { CSSProperties } from "react";
import portrait from "../../assets/images/portrait.jpg";

export function Contact() {
  return (
    <>
<div className="contact" id="contact">
  <div className="wave-layer wave-faint" data-parallax="0.10" aria-hidden="true"></div>
  <div className="wave-layer wave-reveal" data-parallax="0.18" aria-hidden="true"></div>
  <div className="contact-in">
    <p className="chapter reveal">07 — Contact</p>
    <h2 className="reveal">Let's ride<br/><span className="thin">the next wave</span></h2>
    <p className="lede reveal">Have a problem worth solving, a team worth joining, or a hackathon worth winning? Write it on the postcard — <b>hit send and watch it fold into a paper rocket and fly.</b></p>

    <div className="postcard-zone reveal" id="postcardZone">
      <svg className="rocket-trail" id="rocketTrail" viewBox="0 0 600 120" aria-hidden="true"><path d="M8,108 C150,20 320,116 470,34 C520,8 560,14 592,6"/></svg>
      <form className="postcard" id="postcard" noValidate>
        <div className="pc-grid">
          <div>
            <p className="pc-label">Dear dansk,</p>
            <div className="pc-field">
              <label htmlFor="pcMsg">YOUR MESSAGE</label>
              <textarea id="pcMsg" name="message" rows={4} placeholder="I have a problem worth solving…" autoComplete="off"></textarea>
            </div>
            <div className="pc-field">
              <label htmlFor="pcName">FROM</label>
              <input id="pcName" name="name" type="text" placeholder="Your name" autoComplete="name" />
            </div>
            <div className="pc-field" style={{marginBottom: "0"} as CSSProperties}>
              <label htmlFor="pcEmail">YOUR EMAIL (SO I CAN REPLY)</label>
              <input id="pcEmail" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
            </div>
          </div>
          <div className="pc-divider" aria-hidden="true"></div>
          <div className="pc-right">
            <div className="stamp"><img src={portrait} alt="" /><span>DANSK · INDIA</span></div>
            <div className="postmark" aria-hidden="true"><span>THENI → COIMBATORE<br/>19 DEC 2026<br/>✦ WAVE POST ✦</span></div>
            <div className="pc-to">
              <p>To: Danish M</p>
              <a className="addr" href="mailto:danishmoosashameem@gmail.com" target="_top">danishmoosashameem@gmail.com</a>
              <div className="pc-lines" aria-hidden="true"><i></i><i></i></div>
            </div>
          </div>
        </div>
        <div className="pc-foot">
          <button className="pc-send" id="pcSend" type="submit" data-cursor="launch it">Send the postcard ↗</button>
          <p className="pc-note">Sending folds the card into a paper rocket and opens your mail app with the letter ready to go. If it doesn't open on its own, you'll get buttons to open it — or Gmail — yourself.</p>
          <p className="pc-error" id="pcError" role="alert"></p>
        </div>
      </form>
      <div className="rocket" id="rocket" aria-hidden="true">
        <svg viewBox="0 0 160 110">
          <path className="flame" d="M26,62 C8,58 2,66 0,74 C10,76 16,84 26,82 C20,74 20,68 26,62Z" fill="#ff5a1f"/>
          <path className="flame" d="M30,66 C18,64 13,70 12,75 C19,76 24,80 30,79 C27,74 27,70 30,66Z" fill="#ffb01f"/>
          <path d="M28,84 L146,20 L84,72 L62,98 L56,76 Z" fill="#fdf8ec" stroke="#17314e" strokeWidth="2.5" strokeLinejoin="round"/>
          <path d="M84,72 L146,20 L62,98 L70,74 Z" fill="#e8dcc0" stroke="#17314e" strokeWidth="2.5" strokeLinejoin="round"/>
          <path d="M56,76 L28,84 L84,72" fill="none" stroke="#ff5a1f" strokeWidth="3" strokeLinejoin="round"/>
          <circle cx="104" cy="46" r="7" fill="#3d8bdb" stroke="#17314e" strokeWidth="2.5"/>
          <path d="M40,78 q10,-8 22,-6 M48,84 q10,-7 20,-5" stroke="#3d8bdb" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </svg>
      </div>
      <div className="pc-done" id="pcDone">
        <p className="pc-done-title">Rocket launched — your letter is addressed and ready.</p>
        <p className="pc-done-note">Your mail app should have opened with the message filled in. If it didn't, tap one of these to open it yourself:</p>
        <div className="pc-done-row">
          <a className="btn solid" id="pcMailLink" href="mailto:danishmoosashameem@gmail.com" target="_top" data-cursor="open mail">Open mail app ↗</a>
          <a className="btn" id="pcGmailLink" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=danishmoosashameem@gmail.com" target="_blank" rel="noopener" data-cursor="gmail ↗">Open in Gmail ↗</a>
          <button className="btn" id="pcAgain" type="button" data-cursor="again">Write another postcard ↺</button>
        </div>
      </div>
    </div>

    <div className="mailrow reveal">
      <button className="btn" id="copyMail" type="button" data-cursor="copy">Copy email</button>
      <a className="btn" href="resume.pdf" download data-cursor="pdf ↓">Download resume (1 page) ↓</a>
      <a className="btn" href="https://drive.google.com/file/d/1EWVXq2NHA_fXNmSorvcZqqOpkR_F8kFa/view?usp=drivesdk" target="_blank" rel="noopener" data-cursor="drive ↗">Resume on Drive ↗</a>
    </div>
    <div className="socials reveal">
      <a href="https://github.com/danish-2323" target="_blank" rel="noopener">GitHub ↗</a>
      <a href="https://www.linkedin.com/in/danishm23" target="_blank" rel="noopener">LinkedIn ↗</a>
      <a href="https://leetcode.com/u/danish_23" target="_blank" rel="noopener">LeetCode ↗</a>
    </div>
  </div>
  <div className="foot"><div className="foot-in">
    <span>© 2026 DANISH M · DANSK</span>
    <span>THENI → COIMBATORE, INDIA</span>
    <span>THE GREAT WAVE — HOVER TO VIEW</span>
  </div></div>
</div>
    </>
  );
}
