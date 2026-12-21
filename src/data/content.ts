export interface NotebookProblem { p: string; s: string }
export const MARQUEE_WORDS: string[] = ["Java","Spring Boot","React","FastAPI","Python","OpenCV","NLP","LangChain","React Native","Docker","MySQL","TypeScript"];
export const ROLES: string[] = ["Full-Stack Developer","AI / ML Builder","Hackathon Team Leader","Problem Solver","Researcher"];
export const NOTEBOOK_PROBLEMS: NotebookProblem[] = [
 {p:"“Procurement lives in spreadsheets. Nothing matches. Suppliers wait.”",
  s:"Shipped <b>ProcureSphere</b> — a full-stack procurement &amp; supplier lifecycle platform (Spring Boot + React + MySQL + Docker)."},
 {p:"“500 resumes to screen by hand. Half the good ones get missed.”",
  s:"Built a <b>resume parser</b> extracting structured JSON/XML at 90% accuracy — manual screening time down 40%."},
 {p:"“An accident on the highway. Where is the nearest help, right now?”",
  s:"Built <b>RoadSoS</b> — GPS emergency-services finder with offline caching and voice-triggered SOS."},
 {p:"“We lost the hackathon. Nobody can explain how judging worked.”",
  s:"Building <b>VerifyThon</b> — transparent judging with anomaly detection, so scores can be audited."},
 {p:"“A thousand vulnerabilities. Which five do we fix first?”",
  s:"Built <b>Triage</b> — explainable ranking with CVSS, CISA KEV and EPSS context. 23/23 tests green."}
];
export const MODE_SUBTITLES: Record<"sde" | "ai", string> = {
 sde:"I find the problems students and teams actually live with — then ship them back as <span class=\"acc\">working software</span>. B.Tech AI &amp; DS at <b>SKCT</b>, building Java/Spring Boot + React systems and FastAPI AI tools.",
 ai:"Models are only useful when they survive real users. I build <span class=\"acc\">applied AI</span> — NLP parsers, OpenCV pipelines, explainable ranking — and research the bias hiding inside AI hiring systems."
};
