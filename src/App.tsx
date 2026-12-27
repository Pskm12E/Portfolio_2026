import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import Projects from "./Projects";
import Beyond from "./Beyond";
import { MotionContext, Reveal, ease, useQuiet } from "./reveal";
import { useSkillsScroll } from "./useSkillsScroll";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Check,
  Copy,
  GithubLogo,
  LinkedinLogo,
  Plus,
  Minus,
  List,
  X,
  Cpu,
  Code,
  Brain,
  Database,
  DownloadSimple,
  IconContext,
} from "@phosphor-icons/react";

const StudioScene = lazy(() => import("./StudioScene"));
const EMAIL = "pyiesonekhaingmin123@gmail.com";
const GITHUB = "https://github.com/Pskm12E";
const LINKEDIN = "https://www.linkedin.com/in/pyiesonekhaingmin/";
function MagneticLink({
  children,
  href,
  className = "",
}: {
  children: ReactNode;
  href: string;
  className?: string;
}) {
  const x = useSpring(0, { stiffness: 250, damping: 20 });
  const y = useSpring(0, { stiffness: 250, damping: 20 });
  const quiet = useQuiet();
  return (
    <motion.a
      href={href}
      className={`button ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (quiet || e.pointerType !== "mouse") return;
        const b = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - b.left - b.width / 2) * 0.16);
        y.set((e.clientY - b.top - b.height / 2) * 0.2);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}

const navigation = [
  ["journey", "Experience"],
  ["work", "Projects"],
  ["skills", "Skills"],
  ["beyond", "Beyond work"],
] as const;
// Sections without their own menu entry highlight the entry they sit under.
const navigationParent: Record<string, string> = {
  about: "skills",
  community: "beyond",
};

function Header() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(navigationParent[entry.target.id] ?? entry.target.id);
          }
        });
      },
      { rootMargin: "-15% 0px -55% 0px", threshold: 0 },
    );
    document
      .querySelectorAll("main > section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu]);
  return (
    <header className="site-header">
      <div className="nav-inner shell">
        <a href="#home" className="brand" aria-label="Pyie Sone, home">
          <img
            className="brand-mark"
            src="/brand-mark.svg"
            alt=""
            width="64"
            height="64"
            aria-hidden="true"
          />
          <span>Pyie Sone</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([id, name]) => (
            <a
              key={id}
              className={active === id ? "active" : ""}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="button small" href="#contact">
            Let’s talk <ArrowUpRight size={16} />
          </a>
          <button
            className="mobile-menu icon-button"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-navigation"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={23} /> : <List size={23} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {[
              ...navigation,
              ["community", "Community"],
              ["contact", "Contact"],
            ].map(([id, name]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenu(false)}
                aria-current={active === id ? "location" : undefined}
              >
                {name}
                <ArrowUpRight size={20} />
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const [interactive, setInteractive] = useState(false);
  const [apart, setApart] = useState(false);
  const quiet = useQuiet();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, quiet ? 0 : 95]);
  const rotateX = useSpring(0, { stiffness: 90, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 90, damping: 22 });
  return (
    <section className="hero shell" id="home" ref={ref}>
      <div className="hero-copy" data-ambient="hero-action">
        <h1>
          <motion.span
            initial={quiet ? false : { opacity: 0, y: 65, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease }}
          >
            Curiosity.
          </motion.span>
          <motion.span
            className="blue"
            initial={quiet ? false : { opacity: 0, y: 65, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease, delay: quiet ? 0 : 0.13 }}
          >
            Made tangible.
          </motion.span>
        </h1>
        <motion.div
          initial={quiet ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: quiet ? 0 : 0.4 }}
        >
          <p className="hero-intro">
            I’m Pyie Sone. An engineer turning complex problems into thoughtful,
            useful things.
          </p>
          <MagneticLink href="#journey">
            View my experience <ArrowDown size={18} />
          </MagneticLink>
        </motion.div>
      </div>
      <motion.div
        className="hero-visual"
        data-ambient="sculpture"
        style={{ y }}
        initial={quiet ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease, delay: quiet ? 0 : 0.15 }}
      >
        <motion.div
          className="sculpture-stage"
          style={{ rotateX, rotateY }}
          onPointerMove={(e) => {
            if (quiet || e.pointerType !== "mouse") return;
            const b = e.currentTarget.getBoundingClientRect();
            rotateX.set(-(e.clientY - b.top - b.height / 2) * 0.015);
            rotateY.set((e.clientX - b.left - b.width / 2) * 0.015);
          }}
          onPointerLeave={() => {
            rotateX.set(0);
            rotateY.set(0);
          }}
        >
          <div className="hero-motes" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="sculpture-shadow" aria-hidden="true" />
          {interactive ? (
            <Suspense
              fallback={
                <div className="scene-loading" role="status">
                  Preparing the studio…
                </div>
              }
            >
              <StudioScene quiet={quiet} apart={apart} />
            </Suspense>
          ) : (
            <>
              <img
                className="hero-sculpture"
                data-region="hero-sculpture"
                src="/assets/hero-links.webp"
                width="1536"
                height="1024"
                alt="Interlocking sky-blue and silver sculptural links"
                fetchPriority="high"
              />
              <span
                className="hero-sculpture sculpture-sheen"
                aria-hidden="true"
              />
            </>
          )}
        </motion.div>
      </motion.div>
      <div className="hero-controls">
        <div className="segmented" aria-label="Sculpture view">
          <button
            className={!interactive ? "selected" : ""}
            aria-pressed={!interactive}
            onClick={() => setInteractive(false)}
          >
            Studio
          </button>
          <button
            className={interactive ? "selected" : ""}
            aria-pressed={interactive}
            onClick={() => setInteractive(true)}
          >
            Play in 3D <ArrowUpRight size={12} />
          </button>
        </div>
        {interactive && (
          <button
            className="separate-button"
            onClick={() => setApart(!apart)}
            aria-pressed={apart}
          >
            {apart ? "Bring together" : "Pull apart"} <Plus size={14} />
          </button>
        )}
      </div>
    </section>
  );
}

function About() {
  const quiet = useQuiet();
  const capabilities = [
    {
      name: "Software",
      icon: Code,
      title: "Interfaces, APIs, and the systems between them.",
      description:
        "Web and cross-platform development, backend functionality, database connectivity, and application testing.",
      skills: [
        "React / Next.js",
        "JavaScript / TypeScript",
        "Python",
        "HTML / CSS",
        "C#",
        "Flutter",
        "Docker",
      ],
      principles: [
        {
          title: "Data structures",
          copy: "Built FastLinkedList with insertion, removal, element shifting and threshold-based rebuilding. Benchmarked front, middle, end and random operations to compare behaviour.",
        },
        {
          title: "System integration",
          copy: "Connect backend functionality, APIs and database-backed workflows, then test and debug the application across those boundaries.",
        },
      ],
      evidence: [
        { label: "Applied at HI-LITE", href: "#experience-hilite" },
        {
          label: "FastLinkedList in my resume",
          href: "/Pyie-Sone-Resume.pdf#page=2",
        },
      ],
    },
    {
      name: "Data",
      icon: Database,
      title: "From raw records to reliable decisions.",
      description:
        "Data debugging, preprocessing and structuring, followed by reporting that engineers can validate and use.",
      skills: [
        "SQL",
        "Tableau",
        "Data preprocessing",
        "Data validation",
        "PostgreSQL",
        "MongoDB",
      ],
      principles: [
        {
          title: "Data quality before analysis",
          copy: "Debug and structure datasets so internal operations work with accurate, organised, analysis-ready information.",
        },
        {
          title: "Query, visualise, validate",
          copy: "Connect SQL queries to Tableau dashboards and compare outputs with manual reports. Use Pareto views and event filters to investigate equipment downtime.",
        },
      ],
      evidence: [
        { label: "Reporting at Micron", href: "#experience-micron" },
        { label: "Data work at Grab", href: "#experience-grab" },
      ],
    },
    {
      name: "AI & vision",
      icon: Brain,
      title: "Turning camera input into useful recognition.",
      description:
        "Prototyping computer vision pipelines and connecting recognition results to a working robotic system.",
      skills: [
        "Vision Transformers",
        "CLIP / MobileCLIP",
        "Image embeddings",
        "Deep learning",
        "OpenCV",
        "AI chatbots",
      ],
      principles: [
        {
          title: "Embedding comparison and caching",
          copy: "Compare live camera embeddings with precomputed target-object embeddings. Evaluate caching to reduce repeated processing and improve response time.",
        },
        {
          title: "Communication across the system",
          copy: "Use MQTT to exchange movement commands, camera data and recognition results between the robot and its client dashboard.",
        },
      ],
      evidence: [
        { label: "Explore the Yahboom system", href: "#project-yahboom" },
        { label: "Chatbots and automation at HI-LITE", href: "#experience-hilite" },
      ],
    },
    {
      name: "Hardware",
      icon: Cpu,
      title: "Logic that reaches beyond the screen.",
      description:
        "Digital logic, embedded systems, robotics, electronics and network communication.",
      skills: [
        "VHDL / FPGA",
        "C / C++",
        "ROS 2",
        "MSP430 / ESP32",
        "MQTT",
        "PCB design",
        "Cisco Packet Tracer",
      ],
      principles: [
        {
          title: "Finite state machines",
          copy: "Separate state decoding, timing, trigger logic and LED output control into modules. Test traffic-signal behaviour with IR input and external LEDs on a Basys 3 FPGA.",
        },
        {
          title: "Physical interfaces",
          copy: "Work across digital and analog electronics, schematics, PCB design and soldering, alongside data and network communication.",
        },
      ],
      evidence: [
        { label: "Try the FPGA controller", href: "#project-fpga" },
        { label: "Watch the spray robot", href: "#project-ceg-robot" },
      ],
    },
  ];
  const { trackRef, frameRef, selected, select, keyboardChange, geometry } =
    useSkillsScroll(capabilities.length, quiet);
  const item = capabilities[selected];
  return (
    <section id="about" className="about-section">
      <div className="shell">
        <Reveal>
          <div className="about-intro">
            <h2>
              An engineer.
              <br />A curious human.
            </h2>
            <div>
              <p>
                I’m Pyie Sone Khaing Min, a Computer Engineering student at
                Singapore Institute of Technology and a Forward Deployed
                Engineer at HI-LITE Digital.AI.
              </p>
              <p>
                I enjoy the space where software meets the real world. Sometimes
                that’s helping a robot recognise an object. Sometimes it’s
                making a complicated workflow feel simple.
              </p>
              <a className="text-link" href="/Pyie-Sone-Resume.pdf" download>
                Get the full picture <DownloadSimple size={18} />
              </a>
            </div>
          </div>
        </Reveal>
        <div className="capability-section" id="skills">
          <div
            ref={trackRef}
            className="skills-scroll-track"
            data-scroll-mode={geometry.pinned ? "pinned" : "manual"}
            style={
              {
                height: geometry.pinned
                  ? geometry.height + geometry.step * (capabilities.length - 1)
                  : undefined,
                "--skills-top": `${geometry.top}px`,
              } as CSSProperties
            }
          >
            <div
              ref={frameRef}
              className="skills-scroll-frame"
              data-keyboard={keyboardChange ? "true" : "false"}
            >
              <div className="capability-heading">
                <h3>Technical skills. Applied thinking.</h3>
                <p>
                  The tools I use, the concepts behind them, and where I’ve put
                  them into practice.
                </p>
              </div>
              <div className="skills-controls">
                <div
                  className="capability-tabs"
                  role="tablist"
                  aria-label="Engineering capabilities"
                >
                  {capabilities.map((c, i) => (
                    <button
                      role="tab"
                      id={`skill-tab-${i}`}
                      aria-selected={selected === i}
                      aria-controls={`skill-panel-${i}`}
                      tabIndex={selected === i ? 0 : -1}
                      key={c.name}
                      className={selected === i ? "selected" : ""}
                      onClick={() => select(i)}
                      onKeyDown={(e) => {
                        const next =
                          e.key === "ArrowRight"
                            ? (i + 1) % capabilities.length
                            : e.key === "ArrowLeft"
                              ? (i + capabilities.length - 1) %
                                capabilities.length
                              : e.key === "Home"
                                ? 0
                                : e.key === "End"
                                  ? capabilities.length - 1
                                  : -1;
                        if (next >= 0) {
                          e.preventDefault();
                          select(next, true);
                          document.getElementById(`skill-tab-${next}`)?.focus();
                        }
                      }}
                    >
                      <c.icon size={21} weight="light" />
                      {c.name}
                    </button>
                  ))}
                </div>
                {geometry.pinned && (
                  <span className="skills-scroll-hint">
                    <ArrowDown size={14} />
                    Scroll to explore{" "}
                    <span>
                      {selected + 1} / {capabilities.length}
                    </span>
                  </span>
                )}
              </div>
              {geometry.pinned && (
                <a className="skills-skip" href="#life-quote">
                  Skip to quote <ArrowDown size={15} />
                </a>
              )}
              <div className="capability-panel">
                <div className="capability-slides">
                  {capabilities.map((capability, i) => (
                    <div
                      key={capability.name}
                      role="tabpanel"
                      id={`skill-panel-${i}`}
                      aria-labelledby={`skill-tab-${i}`}
                      aria-hidden={selected !== i}
                      inert={selected !== i}
                      tabIndex={selected === i ? 0 : -1}
                      className="capability-slide"
                      data-active={selected === i ? "true" : "false"}
                    >
                      <h4>{capability.title}</h4>
                      <p>{capability.description}</p>
                      <div className="skills">
                        {capability.skills.map((s) => (
                          <span key={s}>{s}</span>
                        ))}
                      </div>
                      <dl className="capability-principles">
                        {capability.principles.map((principle) => (
                          <div key={principle.title}>
                            <dt>{principle.title}</dt>
                            <dd>{principle.copy}</dd>
                          </div>
                        ))}
                      </dl>
                      <div className="capability-evidence">
                        {capability.evidence.map((evidence) => (
                          <a href={evidence.href} key={evidence.label}>
                            {evidence.label} <ArrowUpRight size={15} />
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  className="capability-object"
                  data-ambient="capability-orbits"
                  aria-hidden="true"
                >
                  <div className={`object-rings object-${selected}`}>
                    <i />
                    <i />
                    <i />
                    <span>
                      <item.icon size={48} weight="light" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Reveal>
          <blockquote className="life-quote" id="life-quote">
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <p>
              Inventing tomorrow's web,
              <br />
              <span>one line of code at a time.</span>
            </p>
            <cite>A little philosophy I live by.</cite>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}

const jobs = [
  {
    id: "hilite",
    company: "HI-LITE Digital.AI",
    role: "Forward Deployed Engineer",
    time: "Jul 2026 — Present",
    summary:
      "Turning client requirements into web applications, AI-powered chatbots and workflow automations, with support from development through deployment.",
    skills: ["Backend development", "API integration", "Database connectivity"],
    details: [
      {
        title: "Understand the workflow",
        copy: "Work directly with business clients to understand operational needs and translate them into tailored digital solutions and customer-facing platforms.",
      },
      {
        title: "Connect and test the system",
        copy: "Develop backend functionality, integrate APIs and third-party systems, manage database connections, and test and debug applications.",
      },
      {
        title: "Support the handover",
        copy: "Help with deployment, client onboarding, user training and continuous improvements to reliability and user experience.",
      },
    ],
  },
  {
    id: "grab",
    company: "Grab Singapore",
    role: "Data Engineer / Merchant Acquisition",
    time: "May — Dec 2025",
    summary:
      "Prepared accurate, organised datasets for internal operations while supporting merchant research and onboarding.",
    skills: ["Data debugging", "Preprocessing", "Data structures"],
    details: [
      {
        title: "Prepare analysis-ready data",
        copy: "Debugged, preprocessed and structured large datasets, maintaining data structures that improved organisation and usability for internal operations.",
      },
      {
        title: "Connect data with people",
        copy: "Researched and shortlisted merchants against programme requirements, arranged meetings, delivered pitches and onboarded partners.",
      },
    ],
  },
  {
    id: "micron",
    company: "Micron Singapore",
    role: "Process Engineering Intern (CVD)",
    time: "Apr — Oct 2024",
    summary:
      "Connected reporting automation with semiconductor operations, alongside the transition from Resman to Micron Chemical Manager.",
    skills: ["SQL", "Tableau", "MCM / GeRM / SAP"],
    impact: "Reporting automation saved 2–2.5 hours of manual work each week.",
    details: [
      {
        title: "Build and validate reporting",
        copy: "Integrated SQL queries with Tableau and built five interactive dashboards covering Pareto analysis, workstation performance and event tracking. Checked dashboard outputs against manual reports for accuracy.",
      },
      {
        title: "Make chemical tracking traceable",
        copy: "Configured barcode assignments, aligned SAP part numbers and connected MCM with GeRM/SAP workflows to support real-time chemical traceability.",
      },
      {
        title: "Help engineers adopt the system",
        copy: "Designed training sessions, mock scenarios and feedback loops to support the change from the legacy application.",
      },
    ],
  },
  {
    id: "rooma",
    company: "ROOMA Singapore",
    role: "Website Developer / Sales · Part-time",
    time: "Nov 2019 — Mar 2024",
    summary:
      "Built and maintained a Shopify storefront, bringing the product catalogue, services and seasonal promotions online.",
    skills: ["Shopify", "Product catalogues", "Promotional features"],
    details: [
      {
        title: "Maintain the storefront",
        copy: "Organised products and services on the website and implemented pop-up features during promotional periods.",
      },
      {
        title: "Understand customer needs",
        copy: "Helped customers select or customise furniture by connecting their requirements with available products and options.",
      },
    ],
  },
];
function Journey() {
  const [open, setOpen] = useState<number | null>(null);
  const quiet = useQuiet();
  return (
    <section id="journey" className="journey-section shell">
      <Reveal>
        <div className="section-heading experience-heading">
          <h2>Where I’ve worked.</h2>
          <div className="experience-actions">
            <a className="text-link" href="/Pyie-Sone-Resume.pdf" download>
              Download resume <DownloadSimple size={18} />
            </a>
            <a className="text-link" href="#work">
              View projects <ArrowDown size={17} />
            </a>
          </div>
        </div>
      </Reveal>
      <div className="journey-grid">
        <Reveal className="career-list">
          {jobs.map((j, i) => (
            <article
              className="career-row"
              id={`experience-${j.id}`}
              key={j.company}
              aria-labelledby={`company-${j.id}`}
            >
              <div className="career-meta">
                <span className="career-time">{j.time}</span>
                <h3 id={`company-${j.id}`}>{j.company}</h3>
                <span className="career-role">{j.role}</span>
              </div>
              <p className="career-summary">{j.summary}</p>
              <ul
                className="career-skills"
                aria-label={`${j.company} technical focus`}
              >
                {j.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              {j.impact && <p className="career-impact">{j.impact}</p>}
              <button
                className="career-button"
                aria-expanded={open === i}
                aria-controls={`job-${i}`}
                aria-label={`What I worked on at ${j.company}`}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span>What I worked on</span>
                <span className="career-toggle">
                  {open === i ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    id={`job-${i}`}
                    initial={quiet ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: quiet ? 0 : 0.22, ease }}
                    className="career-details"
                  >
                    <dl>
                      {j.details.map((detail) => (
                        <div key={detail.title}>
                          <dt>{detail.title}</dt>
                          <dd>{detail.copy}</dd>
                        </div>
                      ))}
                    </dl>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          ))}
        </Reveal>
        <Reveal className="education" delay={0.15}>
          <h3 className="education-title">Education & learning</h3>
          <div
            className="education-mark"
            data-ambient="journey-orbit"
            aria-hidden="true"
          >
            <span>
              Never stop
              <br />
              <strong>asking why.</strong>
            </span>
            <div className="education-orbit">
              <i />
              <i />
            </div>
          </div>
          <div className="education-entry">
            <span>Sep 2025 — Present</span>
            <h4>
              Singapore Institute
              <br />
              of Technology
            </h4>
            <p>Bachelor’s in Computer Engineering</p>
          </div>
          <div className="education-entry">
            <span>2021 — 2025</span>
            <h4>Nanyang Polytechnic</h4>
            <p>Diploma in Electronic &amp; Computer Engineering</p>
          </div>
          <div className="technical-learning">
            <h4>Additional technical learning</h4>
            <ul>
              <li>
                Fundamentals of Deep Learning{" "}
                <span>NVIDIA Deep Learning Institute</span>
              </li>
              <li>
                Getting Started with AI on Jetson Nano <span>NVIDIA</span>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type CommunityActivity = {
  id: string;
  title: string;
  role: string;
  school: string;
  copy: string;
  training?: string;
  source?: { label: string; href: string };
};

const communityActivities: CommunityActivity[] = [
  {
    id: "outreach",
    title: "Representing SIT. Building connections.",
    role: "SITizen Ambassador (SAm)",
    school: "Singapore Institute of Technology",
    copy: "I represented SIT at student outreach events, shared my university experience with prospective students, and supported event coordination and participant engagement.",
    training: "Leadership Challenge — SITizen Ambassador Core Training",
    source: {
      label: "About the SAm role",
      href: "https://www.singaporetech.edu.sg/life-at-sit/life-readiness",
    },
  },
  {
    id: "vjc-mentoring",
    title: "Mentoring beyond my own campus.",
    role: "Student Mentor · Project INSPiRE",
    school: "Singapore Institute of Technology & Victoria Junior College",
    copy: "I was a student mentor for Project INSPiRE, a collaboration between SIT and Victoria Junior College. The programme guides students through design thinking, ideation and prototyping to develop STEM solutions for community challenges.",
    source: {
      label: "About Project INSPiRE",
      href: "https://sites.google.com/vjc.edu.sg/science-technology-centre/stem-in-community/project-inspire",
    },
  },
  {
    id: "mentoring",
    title: "Helping new students settle in.",
    role: "Student Mentor & Freshmen Orientation Organiser",
    school: "Nanyang Polytechnic",
    copy: "I supported freshmen with academic and school-life guidance, helped bring classmates together, and looked out for their well-being during orientation.",
  },
  {
    id: "teaching",
    title: "Sharing what I’ve learned.",
    role: "Teaching Assistant",
    school: "Singapore Institute of Technology",
    copy: "I helped students work through concepts and practice questions, answered queries, and supported learning during tutorials.",
  },
  {
    id: "representation",
    title: "Making sure people are heard.",
    role: "Class Representative",
    school: "Nanyang Polytechnic",
    copy: "I acted as a bridge between classmates and lecturers, shared important updates, and helped coordinate class matters.",
  },
];

function Community() {
  return (
    <section
      id="community"
      className="community-section shell"
      aria-labelledby="community-title"
    >
      <Reveal className="community-intro">
        <h2 id="community-title">
          Showing up
          <br />
          <span>for others.</span>
        </h2>
        <p>
          Some of my most meaningful work happens through CCAs, mentoring, and
          helping the people around me feel supported.
        </p>
      </Reveal>
      <div className="community-grid">
        <Reveal className="community-feature-wrap">
          <article className="community-feature" data-ambient="community-light">
            <h3>Peer Supporter Club</h3>
            <p className="community-role">President · Nanyang Polytechnic</p>
            <p className="community-feature-copy">
              I led the club committee and helped shape student well-being
              initiatives, working with external organisations, school
              departments, and other CCAs.
            </p>
            <details className="community-disclosure">
              <summary>
                Behind the role <Plus size={18} />
              </summary>
              <ul>
                <li>
                  Planned initiatives and coordinated committee
                  responsibilities.
                </li>
                <li>
                  Reviewed proposals and helped organise student well-being
                  events.
                </li>
                <li>
                  Improved club operations with clearer structures and
                  procedures.
                </li>
              </ul>
            </details>
            <div
              className="community-feature-close"
              data-ambient="community-orbits"
              aria-hidden="true"
            >
              <p>
                People.
                <br />
                <span>Always first.</span>
              </p>
              <div className="community-connections">
                <i />
                <i />
                <i />
              </div>
            </div>
          </article>
        </Reveal>
        <div className="community-activities">
          {communityActivities.map((activity, index) => (
            <Reveal
              className="community-activity"
              key={activity.id}
              delay={index * 0.07}
            >
              <article aria-labelledby={`community-${activity.id}`}>
                <h3 id={`community-${activity.id}`}>{activity.title}</h3>
                <p className="community-role">
                  {activity.role}
                  <span>{activity.school}</span>
                </p>
                <p className="community-activity-copy">{activity.copy}</p>
                {activity.training && (
                  <p className="community-training">
                    <span>Core training</span>
                    {activity.training}
                  </p>
                )}
                {activity.source && (
                  <a
                    className="community-source"
                    href={activity.source.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {activity.source.label} <ArrowUpRight size={15} />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [copyError, setCopyError] = useState(false);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setCopyError(false);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <section id="contact" className="contact-section">
      <div className="shell">
        <Reveal>
          <div className="contact-main" data-ambient="contact-action">
            <p>Have a problem worth solving?</p>
            <h2>
              Let’s make
              <br />
              <span>something matter.</span>
            </h2>
            <MagneticLink href={`mailto:${EMAIL}`}>
              Say hello <ArrowUpRight size={22} />
            </MagneticLink>
          </div>
        </Reveal>
        <div className="contact-bottom">
          <div className="email-line">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <button
              className="icon-button"
              onClick={copy}
              aria-label="Copy email address"
            >
              {copied ? <Check size={20} /> : <Copy size={20} />}
            </button>
            <span className="copy-feedback" role="status">
              {copied
                ? "Copied!"
                : copyError
                  ? "Select the email to copy it."
                  : ""}
            </span>
          </div>
          <div className="social-links">
            <a href={GITHUB} target="_blank" rel="noreferrer">
              <GithubLogo size={19} />
              GitHub <ArrowUpRight size={14} />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              <LinkedinLogo size={19} />
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <a href="/Pyie-Sone-Resume.pdf" download>
              <DownloadSimple size={19} />
              Resume <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <footer>
          <a href="#home" className="footer-brand" aria-label="Pyie Sone, home">
            <img
              className="brand-mark"
              src="/brand-mark.svg"
              alt=""
              width="64"
              height="64"
              aria-hidden="true"
            />
          </a>
          <span>© {new Date().getFullYear()} Pyie Sone Khaing Min</span>
          <a href="#home" className="back-top">
            Back to the top <ArrowUp size={15} />
          </a>
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  const osQuiet = useReducedMotion();
  const quiet = Boolean(osQuiet);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  useEffect(() => {
    document.documentElement.dataset.motion = quiet ? "reduced" : "full";
  }, [quiet]);
  useEffect(() => {
    const hosts = Array.from(
      document.querySelectorAll<HTMLElement>("[data-ambient]"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          (entry.target as HTMLElement).dataset.ambientActive =
            entry.isIntersecting ? "true" : "false";
        }
      },
      { threshold: 0 },
    );
    const updateVisibility = () => {
      document.documentElement.dataset.pageVisible = document.hidden
        ? "false"
        : "true";
    };
    hosts.forEach((host) => observer.observe(host));
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
      hosts.forEach((host) => host.removeAttribute("data-ambient-active"));
      delete document.documentElement.dataset.pageVisible;
    };
  }, []);
  return (
    <MotionContext.Provider value={quiet}>
      <IconContext.Provider value={{ weight: "regular", "aria-hidden": true }}>
        <MotionConfig reducedMotion={quiet ? "always" : "never"}>
          <div
            className="site"
            style={
              { "--ease-out": "cubic-bezier(0.16, 1, 0.3, 1)" } as CSSProperties
            }
          >
            <a className="skip-link" href="#journey">
              Skip to work experience
            </a>
            <motion.div
              className="reading-progress"
              style={{ scaleX: quiet ? scrollYProgress : progress }}
              aria-hidden="true"
            />
            <Header />
            <main>
              <Hero />
              <Journey />
              <Projects />
              <About />
              <Beyond />
              <Community />
              <Contact />
            </main>
          </div>
        </MotionConfig>
      </IconContext.Provider>
    </MotionContext.Provider>
  );
}
