import { useMemo } from "react";
import { Chrome } from "./components/layout/Chrome";
import { Header } from "./components/layout/Header";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Works } from "./components/sections/Works";
import { Toolkit } from "./components/sections/Toolkit";
import { Arena } from "./components/sections/Arena";
import { Journey } from "./components/sections/Journey";
import { Wins } from "./components/sections/Wins";
import { Contact } from "./components/sections/Contact";
import { useThemeBell } from "./hooks/useThemeBell";
import { useHero } from "./hooks/useHero";
import { useProjects } from "./hooks/useProjects";
import { useNavEffects } from "./hooks/useNavEffects";
import { useArena } from "./hooks/useArena";
import { useGame } from "./hooks/useGame";
import { useContact } from "./hooks/useContact";
import { useEffects } from "./hooks/useEffects";
import { useLoader } from "./hooks/useLoader";

export default function App() {
  const reduced = useMemo(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const fine = useMemo(
    () => window.matchMedia("(pointer: fine)").matches, []);

  // Same initialisation order as the original single-file build.
  useThemeBell(reduced, fine);
  useHero(reduced, fine);
  useProjects(reduced, fine);
  useNavEffects(reduced, fine);
  useArena(reduced, fine);
  useGame(reduced, fine);
  useContact(reduced, fine);
  useEffects(reduced, fine);
  useLoader(reduced, fine);

  return (
    <div className="min-h-screen">
      <Chrome />
      <Header />
      <main>
        <Hero />
        <About />
        <Works />
        <Toolkit />
        <Arena />
        <Journey />
        <Wins />
      </main>
      <Contact />
      <div id="toast" role="status" aria-live="polite">Email copied ✓</div>
    </div>
  );
}
