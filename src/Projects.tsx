import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  GithubLogo,
  LockSimple,
  MagnifyingGlass,
  Minus,
  Plus,
  Trophy,
  X,
  YoutubeLogo,
} from "@phosphor-icons/react";
import { GITHUB, projects } from "./data/projects";
import type { Project } from "./data/projects";
import { ArtDefs } from "./ProjectArt";
import { ProjectCover, ProjectDemo } from "./ProjectVisuals";
import { Reveal, useQuiet } from "./reveal";
import "./projects.css";

const filters = [
  "All",
  "Award-winning",
  "Live demos",
  "Web & apps",
  "Data & AI",
  "Systems",
] as const;
type Filter = (typeof filters)[number];

const initialCount = 8;
const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

/** "Oct 2026", or the project's own label where the month is not known. */
function when(project: Project) {
  return (
    project.dateLabel ??
    `${months[Number(project.date.slice(5, 7)) - 1]} ${project.date.slice(0, 4)}`
  );
}
const normalise = (text: string) => text.toLowerCase().replace(/[_-]/g, " ");

function inFilter(project: Project, filter: Filter) {
  if (filter === "All") return true;
  if (filter === "Award-winning") return Boolean(project.award);
  if (filter === "Live demos") return Boolean(project.live);
  return project.category === filter;
}

function external(href: string) {
  return href.startsWith("http")
    ? { target: "_blank", rel: "noreferrer" }
    : undefined;
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (id: string) => void;
}) {
  const shown = project.stack.slice(0, 4);
  const extra = project.stack.length - shown.length;
  return (
    <li
      className={`project-card${project.award ? " is-award" : ""}`}
      id={`project-${project.id}`}
    >
      <div className="card-cover" aria-hidden="true">
        <ProjectCover visual={project.visual} />
      </div>
      {project.award && (
        <p className="award-badge">
          <Trophy size={17} weight="fill" />
          <span>Award-winning</span>
          <strong>{project.award.place}</strong>
        </p>
      )}
      <div className="card-body">
        <div className="card-eyebrow">
          <span>
            {project.category}
            <span className="card-date"> · {when(project)}</span>
          </span>
          {project.award && <span>{project.award.event}</span>}
        </div>
        <h3>
          <button
            className="card-open"
            aria-haspopup="dialog"
            onClick={() => onOpen(project.id)}
          >
            {project.title}
          </button>
        </h3>
        <p className="card-description">{project.description}</p>
        {shown.length > 0 && (
          <ul className="chip-list" aria-label="Built with">
            {shown.map((item) => (
              <li key={item}>{item}</li>
            ))}
            {extra > 0 && <li aria-label={`and ${extra} more`}>+{extra}</li>}
          </ul>
        )}
        <div className="card-footer">
          <span className="card-more" aria-hidden="true">
            View details <ArrowRight size={15} />
          </span>
          <div className="card-links">
            {project.code ? (
              <a
                className="card-link"
                href={project.code.href}
                {...external(project.code.href)}
                aria-label={`${project.code.label} for ${project.title} on GitHub${project.codeLocked ? " (private repository)" : ""}`}
              >
                <GithubLogo size={16} />
                {project.codeLocked ? "Private code" : project.code.label}
                {project.codeLocked && <LockSimple size={13} />}
              </a>
            ) : (
              <span className="card-locked">
                <LockSimple size={14} />
                {project.codeNote ?? "Code not public"}
              </span>
            )}
            {project.video && (
              <a
                className="card-link"
                href={project.video.href}
                {...external(project.video.href)}
                aria-label={`${project.video.label}: ${project.title} on YouTube`}
              >
                <YoutubeLogo size={17} weight="fill" />
                Video
              </a>
            )}
            {project.live && (
              <a
                className="card-link"
                href={project.live.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.live.label}: ${project.title}`}
              >
                Live
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const quiet = useQuiet();
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => clearTimeout(timer.current);
  }, []);

  // Play the exit transition, then close. The native close event is tied to
  // rendering and can be late in a background tab, so we do not wait for it.
  const requestClose = useCallback(() => {
    if (timer.current) return;
    setClosing(true);
    timer.current = setTimeout(
      () => {
        ref.current?.close();
        onClose();
      },
      quiet ? 0 : 180,
    );
  }, [quiet, onClose]);

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      data-closing={closing ? "true" : undefined}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(event) => {
        // The sheet fills the dialog box, so a click that lands on the dialog
        // element itself is a click on the backdrop.
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div className="dialog-sheet">
        <header className="dialog-head">
          <div>
            <p className="dialog-eyebrow">
              {project.category}
              <span> · {when(project)}</span>
              {project.context && <span> · {project.context}</span>}
              {project.note && <span> · {project.note}</span>}
            </p>
            <h2 id="project-dialog-title">{project.title}</h2>
            {project.award && (
              <p className="dialog-award">
                <Trophy size={17} weight="fill" />
                <span>Award-winning</span>
                <strong>{project.award.place}</strong>
                <span>{project.award.event}</span>
              </p>
            )}
          </div>
          <button
            className="icon-button dialog-close"
            aria-label="Close project details"
            onClick={requestClose}
          >
            <X size={22} />
          </button>
        </header>
        <div className="dialog-body">
          <div
            className="dialog-visual"
            data-ambient="dialog"
            data-ambient-active="true"
          >
            <ProjectDemo visual={project.visual} />
          </div>
          <p className="dialog-lead">{project.description}</p>
          {project.story && (
            <div className="dialog-block">
              <h3>{project.story.title}</h3>
              <p>{project.story.text}</p>
            </div>
          )}
          {project.highlights && (
            <div className="dialog-block">
              <h3>Highlights</h3>
              <ul className="dialog-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          {project.stack.length > 0 && (
            <div className="dialog-block">
              <h3>Built with</h3>
              <ul className="chip-list">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <footer className="dialog-actions">
          {project.code && (
            <a
              className="button small"
              href={project.code.href}
              {...external(project.code.href)}
            >
              <GithubLogo size={18} />
              {project.codeLocked
                ? "Private GitHub repo"
                : project.code.label === "Code"
                  ? "View code on GitHub"
                  : `${project.code.label} on GitHub`}
            </a>
          )}
          {project.live && (
            <a
              className="button small outline"
              href={project.live.href}
              target="_blank"
              rel="noreferrer"
            >
              {project.live.label}
              <ArrowUpRight size={16} />
            </a>
          )}
          {project.video && (
            <a
              className="button small outline"
              href={project.video.href}
              {...external(project.video.href)}
            >
              <YoutubeLogo size={19} weight="fill" />
              {project.video.label} on YouTube
            </a>
          )}
          {project.material && (
            <a
              className="button small outline"
              href={project.material.href}
              {...external(project.material.href)}
            >
              {project.material.label}
              <ArrowUpRight size={16} />
            </a>
          )}
          {project.codeNote && (
            <span className="dialog-code-note">
              <LockSimple size={15} />
              {project.codeNote}
            </span>
          )}
        </footer>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const openProject = projects.find((project) => project.id === openId);

  // Links such as #project-fpga elsewhere on the page open that project.
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.replace(/^#project-/, "");
      const index = projects.findIndex((project) => project.id === id);
      if (!window.location.hash.startsWith("#project-") || index < 0) {
        setOpenId(null);
        return;
      }
      // A skill or award can link to a collapsed or filtered-out card.
      if (!document.getElementById(`project-${id}`)) {
        setQuery("");
        setFilter("All");
        setExpanded(index >= initialCount);
      }
      setOpenId(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => {
    if (openId && window.location.hash === `#project-${openId}`) {
      document
        .getElementById(`project-${openId}`)
        ?.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }, [openId]);

  const close = useCallback(() => {
    // Clear a #project-… address so the same link can open the project again.
    if (window.location.hash.startsWith("#project-"))
      history.replaceState(null, "", "#work");
    setOpenId(null);
  }, []);

  const search = normalise(query.trim());
  const filtered = projects.filter((project) => {
    if (!inFilter(project, filter)) return false;
    if (!search) return true;
    return normalise(
      [
        project.title,
        project.description,
        project.category,
        project.context ?? "",
        project.award
          ? `award winning ${project.award.place} ${project.award.event}`
          : "",
        project.video ? "video youtube" : "",
        project.live ? "live demo" : "",
        ...project.stack,
        ...project.repositories,
      ].join(" "),
    ).includes(search);
  });

  const browsing = filter === "All" && !search;
  const shown =
    browsing && !expanded ? filtered.slice(0, initialCount) : filtered;
  const hidden = filtered.length - shown.length;
  const hasResults = filtered.length > 0;
  const resultLabel =
    hidden > 0
      ? `Showing ${shown.length} of ${filtered.length} projects`
      : `${filtered.length} ${filtered.length === 1 ? "project" : "projects"}`;

  return (
    <section id="work" className="work-section shell">
      <ArtDefs />
      <Reveal>
        <div className="section-heading work-heading">
          <div>
            <h2>A few things I’ve built.</h2>
            <p>
              Open any card for the story behind it, the code and, where there
              is one, a live demo or video.
            </p>
          </div>
          <a
            className="text-link"
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
          >
            <GithubLogo size={18} /> View my GitHub <ArrowUpRight size={16} />
          </a>
        </div>
      </Reveal>
      <div className="project-toolbar">
        <div
          className="project-filters"
          role="group"
          aria-label="Filter projects"
        >
          {filters.map((option) => (
            <button
              key={option}
              aria-pressed={filter === option}
              onClick={() => {
                setFilter(option);
                setExpanded(false);
              }}
            >
              {option === "Award-winning" && <Trophy size={14} weight="fill" />}
              {option}
              <span>
                {projects.filter((project) => inFilter(project, option)).length}
              </span>
            </button>
          ))}
        </div>
        <label className="project-search">
          <span>Find a project</span>
          <span className="project-search-field">
            <MagnifyingGlass size={18} />
            <input
              type="search"
              value={query}
              placeholder="Name, skill or topic"
              onChange={(event) => {
                setQuery(event.target.value);
                setExpanded(false);
              }}
            />
          </span>
        </label>
      </div>
      <p className="project-result-count" role="status" aria-live="polite">
        {resultLabel}
        {search && ` matching “${query.trim()}”`}
      </p>
      {!hasResults ? (
        <div className="project-empty">
          <h3>No projects found.</h3>
          <p>Try a project name, a tool such as Python, or another category.</p>
          <button
            className="text-link"
            onClick={() => {
              setQuery("");
              setFilter("All");
            }}
          >
            Clear search and filters <ArrowRight size={16} />
          </button>
        </div>
      ) : (
        <>
          {shown.length > 0 && (
            <ul className="project-grid" id="project-list">
              {shown.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={setOpenId}
                />
              ))}
            </ul>
          )}
          {browsing && filtered.length > initialCount && (
            <button
              className="project-expand"
              aria-expanded={expanded}
              aria-controls="project-list"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded
                ? "Show fewer projects"
                : `Show all ${filtered.length} projects`}
              {expanded ? <Minus size={18} /> : <Plus size={18} />}
            </button>
          )}
        </>
      )}
      {openProject && (
        <ProjectDialog
          key={openProject.id}
          project={openProject}
          onClose={close}
        />
      )}
    </section>
  );
}
