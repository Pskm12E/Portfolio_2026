import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowCounterClockwise,
  ArrowLeft,
  ArrowRight,
  CalendarBlank,
  CaretRight,
  ChartBar,
  CheckCircle,
  MagnifyingGlass,
  ShieldCheck,
  SquaresFour,
  UsersThree,
  X,
} from "@phosphor-icons/react";
import { agents, days, nextAction, sampleLeads, stages } from "./data";
import type { Lead } from "./data";
import "./demo.css";

const pages = {
  Dashboard: SquaresFour,
  Leads: ChartBar,
  Calendar: CalendarBlank,
  Team: UsersThree,
};
type Page = keyof typeof pages;
type OpenLead = (lead: Lead) => void;
type Filters = { agent?: string; stage?: string };

function Pipeline({
  leads,
  filter,
}: {
  leads: Lead[];
  filter: (by: Filters) => void;
}) {
  return (
    <section className="panel pipeline">
      <header>
        <h2>Lead pipeline</h2>
        <button onClick={() => filter({})}>
          View all {leads.length} <ArrowRight />
        </button>
      </header>
      {stages.map((stage) => {
        const count = leads.filter((lead) => lead.stage === stage).length;
        return (
          <button
            className="stage"
            data-stage={stage}
            key={stage}
            onClick={() => filter({ stage })}
          >
            {stage}
            <span className="bar">
              <span style={{ width: `${(100 * count) / leads.length}%` }} />
            </span>
            <strong>{count}</strong>
            <CaretRight />
          </button>
        );
      })}
    </section>
  );
}

function Agenda({
  leads,
  day,
  open,
  showCalendar,
}: {
  leads: Lead[];
  day: string;
  open: OpenLead;
  showCalendar?: () => void;
}) {
  const scheduled = leads
    .filter((lead) => lead.day === day && lead.stage !== "Won")
    .sort((a, b) => a.time.localeCompare(b.time));
  return (
    <section className="panel agenda">
      <header>
        <h2>{showCalendar ? "Today’s agenda" : day}</h2>
        {showCalendar && (
          <button onClick={showCalendar}>
            Calendar <ArrowRight />
          </button>
        )}
      </header>
      {!scheduled.length && <p role="status">No tasks scheduled.</p>}
      {scheduled.map((lead) => (
        <button
          key={lead.name}
          className="appointment"
          onClick={() => open(lead)}
        >
          <time>{lead.time}</time>
          <span data-stage={lead.stage}>
            <strong>{lead.name}</strong>
            <small>
              {nextAction[lead.stage]} · {lead.agent}
            </small>
          </span>
          <CaretRight />
        </button>
      ))}
    </section>
  );
}

function Team({
  leads,
  filter,
}: {
  leads: Lead[];
  filter: (by: Filters) => void;
}) {
  return (
    <section className="panel team">
      <header>
        <h2>Team performance</h2>
      </header>
      <table>
        <thead>
          <tr>
            <th>Agent</th>
            <th>Assigned</th>
            <th>Active</th>
            <th>Won</th>
            <th>Win rate</th>
          </tr>
        </thead>
        <tbody>
          {agents.map((agent) => {
            const assigned = leads.filter((lead) => lead.agent === agent);
            const won = assigned.filter((lead) => lead.stage === "Won").length;
            const rate = assigned.length
              ? Math.round((100 * won) / assigned.length)
              : 0;
            return (
              <tr key={agent}>
                <th scope="row">
                  <button onClick={() => filter({ agent })}>
                    <span className="avatar" aria-hidden="true">
                      {agent
                        .split(" ")
                        .map((word) => word[0])
                        .join("")}
                    </span>
                    {agent}
                  </button>
                </th>
                <td>{assigned.length}</td>
                <td>{assigned.length - won}</td>
                <td>{won}</td>
                <td>
                  <span className="bar">
                    <span style={{ width: rate + "%" }} />
                  </span>
                  {assigned.length ? rate + "%" : "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

function LeadList({
  leads,
  initial,
  open,
}: {
  leads: Lead[];
  initial: Filters;
  open: OpenLead;
}) {
  const [query, setQuery] = useState("");
  const [agent, setAgent] = useState(initial.agent ?? "");
  const [stage, setStage] = useState(initial.stage ?? "");
  const results = leads.filter(
    (lead) =>
      (!agent || lead.agent === agent) &&
      (!stage || lead.stage === stage) &&
      `${lead.name} ${lead.product}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section className="panel leads">
      <div className="filters">
        <label className="search">
          <MagnifyingGlass />
          <input
            type="search"
            name="search"
            autoComplete="off"
            placeholder="Find a lead or product…"
            aria-label="Find a lead or product"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select
          name="agent"
          aria-label="Filter by agent"
          value={agent}
          onChange={(e) => setAgent(e.target.value)}
        >
          <option value="">All agents</option>
          {agents.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <select
          name="stage"
          aria-label="Filter by stage"
          value={stage}
          onChange={(e) => setStage(e.target.value)}
        >
          <option value="">All stages</option>
          {stages.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </div>
      <p role="status">
        {results.length
          ? `${results.length} of ${leads.length} leads`
          : "No matching leads. Try a different name or filter."}
      </p>
      {results.map((lead) => (
        <button key={lead.name} className="lead" onClick={() => open(lead)}>
          <span>
            <strong>{lead.name}</strong>
            <small>{lead.product}</small>
          </span>
          <span>{lead.agent}</span>
          <span data-stage={lead.stage}>{lead.stage}</span>
          <CaretRight />
        </button>
      ))}
    </section>
  );
}

function LeadEditor({
  lead,
  save,
  close,
}: {
  lead: Lead;
  save: OpenLead;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState(lead);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog ref={dialog} aria-labelledby="lead-name" onClose={close}>
      <form
        autoComplete="off"
        onSubmit={(event) => {
          event.preventDefault();
          dialog.current?.close();
          save(draft);
        }}
      >
        <header>
          <div>
            <h2 id="lead-name">{lead.name}</h2>
            <p>{lead.product}</p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </header>
        <label>
          Stage
          <select
            name="stage"
            value={draft.stage}
            onChange={(e) =>
              setDraft({ ...draft, stage: e.target.value as Lead["stage"] })
            }
          >
            {stages.map((stage) => (
              <option key={stage}>{stage}</option>
            ))}
          </select>
        </label>
        <label>
          Agent
          <select
            name="agent"
            value={draft.agent}
            onChange={(e) => setDraft({ ...draft, agent: e.target.value })}
          >
            {agents.map((agent) => (
              <option key={agent}>{agent}</option>
            ))}
          </select>
        </label>
        {draft.stage !== "Won" && (
          <fieldset>
            <legend>{nextAction[draft.stage]}</legend>
            <select
              name="day"
              aria-label="Day"
              value={draft.day}
              onChange={(e) => setDraft({ ...draft, day: e.target.value })}
            >
              {days.map((day) => (
                <option key={day}>{day}</option>
              ))}
            </select>
            <input
              name="time"
              aria-label="Time"
              type="time"
              required
              value={draft.time}
              onChange={(e) => setDraft({ ...draft, time: e.target.value })}
            />
          </fieldset>
        )}
        <button type="submit">
          <CheckCircle /> Save changes
        </button>
      </form>
    </dialog>
  );
}

function Demo() {
  const [leads, setLeads] = useState(sampleLeads);
  const [page, setPage] = useState<Page>("Dashboard");
  const [filters, setFilters] = useState<Filters>({});
  const [editing, setEditing] = useState<Lead>();
  const [notice, setNotice] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);

  function navigate(to: Page, by: Filters = {}) {
    setFilters(by);
    setPage(to);
    setNotice("");
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  function viewLeads(by: Filters) {
    navigate("Leads", by);
  }
  function reset() {
    setLeads(sampleLeads);
    navigate("Dashboard");
    setNotice("Demo reset");
  }
  function save(updated: Lead) {
    setLeads(
      leads.map((lead) => (lead.name === updated.name ? updated : lead)),
    );
    setNotice(`Updated ${updated.name}`);
  }
  return (
    <>
      <aside>
        <div className="brand">
          <ShieldCheck size={32} weight="duotone" />
          <div>
            Hi-Management<small>Insurance CRM</small>
          </div>
        </div>
        <nav aria-label="Workspace">
          {(Object.keys(pages) as Page[]).map((name) => {
            const Icon = pages[name];
            return (
              <button
                key={name}
                aria-current={page === name ? "page" : undefined}
                onClick={() => navigate(name)}
              >
                <Icon size={19} />
                {name}
              </button>
            );
          })}
        </nav>
        <a href="/#project-hi-management">
          <ArrowLeft /> Portfolio
        </a>
      </aside>
      <main>
        <header className="toolbar">
          <div>
            <h1 ref={heading} tabIndex={-1}>
              {page === "Dashboard" ? "Manager dashboard" : page}
            </h1>
            <span>Sample data</span>
          </div>
          <button onClick={reset}>
            <ArrowCounterClockwise /> Reset demo
          </button>
        </header>
        <div className="workspace">
          {page === "Dashboard" && (
            <>
              <Pipeline leads={leads} filter={viewLeads} />
              <Agenda
                leads={leads}
                day={days[0]}
                open={setEditing}
                showCalendar={() => navigate("Calendar")}
              />
            </>
          )}
          {(page === "Dashboard" || page === "Team") && (
            <Team leads={leads} filter={viewLeads} />
          )}
          {page === "Leads" && (
            <LeadList leads={leads} initial={filters} open={setEditing} />
          )}
          {page === "Calendar" &&
            days.map((day) => (
              <Agenda key={day} leads={leads} day={day} open={setEditing} />
            ))}
        </div>
        <footer>
          Interactive demo · All records are fictional. Refresh to start over.
        </footer>
        <span className="sr-only" role="status">
          {notice}
        </span>
      </main>
      {editing && (
        <LeadEditor
          lead={editing}
          save={save}
          close={() => setEditing(undefined)}
        />
      )}
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Demo />);
