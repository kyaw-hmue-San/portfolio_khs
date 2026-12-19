import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { useContent } from '../providers/ContentProvider';

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.52, delay, ease: [0.21, 0.47, 0.32, 0.98] }} className={className}>
      {children}
    </motion.div>
  );
}

const LEARNING = [
  { title: "System Design", note: "Planning how app components work together." },
  { title: "Automated Testing", note: "Testing key features and catching bugs early." },
  { title: "CI/CD", note: "Automating checks and deployments." },
  { title: "AI & RAG", note: "Connecting AI answers to relevant data." },
];

function TechBoard() {
  const { skills, loading } = useContent();
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = skills.find(item => item.id === activeId) || skills[0];
  const boardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(boardRef);
  if (!active) return <p role="status">{loading ? 'Loading skills…' : 'No skills are currently published.'}</p>;
  return (
    <div className="tech-board-shell" ref={boardRef} data-animate={inView}>
      <p className="tech-board-hint">My development toolkit</p>
      <div className="tech-board-layout">
        <div className="tech-keyboard" aria-label="Interactive technology toolkit">
          {skills.map((tech, index) => (
            <button
              key={tech.id}
              type="button"
              className={`tech-key ${active.name === tech.name ? "is-selected" : ""}`}
              style={{ "--key-accent": tech.color, "--border-delay": `${index * -0.47}s` } as CSSProperties}
              aria-label={`${tech.name}: ${tech.context}`}
              aria-pressed={active.name === tech.name}
              onMouseEnter={() => setActiveId(tech.id)}
              onFocus={() => setActiveId(tech.id)}
              onClick={() => setActiveId(tech.id)}
            >
              <svg className="tech-key-trace" aria-hidden="true" focusable="false">
                <rect x="0" y="0" width="100%" height="100%" rx="9" pathLength="100" />
              </svg>
              <span className="tech-key-face">
                {tech.icon && <img className="tech-key-icon" src={tech.icon} alt="" aria-hidden="true" />}
                <span className="tech-key-name">{tech.name}</span>
              </span>
            </button>
          ))}
        </div>
        <aside className="tech-info-panel" aria-live="polite">
          <span className="tech-info-icon" style={{ "--key-accent": active.color } as CSSProperties}>
            {active.icon && <img src={active.icon} alt="" aria-hidden="true" />}
          </span>
          <div>
            <p className="tech-info-label">Selected technology</p>
            <h3>{active.name}</h3>
            <p>{active.context}</p>
            <span>{active.projects}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

function LearningContainer() {
  return (
    <div className="learning-container" aria-labelledby="learning-title">
      <div className="learning-heading">
        <div>
          <h3 id="learning-title">Currently learning</h3>
        </div>
      </div>
      <div className="learning-grid">
        {LEARNING.map((item) => (
          <article key={item.title} className="learning-card">
            <h4>{item.title}</h4>
            <p>{item.note}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal><header className="flex flex-col gap-3 mb-9"><span style={{ fontFamily: "var(--portfolio-font-sans)", fontSize: "11px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(245,158,11,0.65)" }}>Capabilities</span><h2 style={{ fontFamily: "var(--portfolio-font-display)", fontSize: "clamp(2rem, 5vw, 2.8rem)", fontWeight: 700, color: "var(--portfolio-text-strong)", lineHeight: 1.12 }}>Skills</h2><p style={{ fontFamily: "var(--portfolio-font-sans)", fontSize: "15px", color: "var(--portfolio-text-muted)", lineHeight: 1.7, maxWidth: "620px" }}>Technologies I use to turn ideas into web, mobile, backend, data, and geospatial work.</p></header></Reveal>
        <Reveal delay={0.08}><TechBoard /></Reveal>
        <Reveal delay={0.16} className="mt-10"><LearningContainer /></Reveal>
      </div>
    </section>
  );
}
