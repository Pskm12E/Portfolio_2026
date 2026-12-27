import {
  ArrowRight,
  GraduationCap,
  HandHeart,
  Lightning,
  Medal,
  SteeringWheel,
  Trophy,
  Wrench,
} from "@phosphor-icons/react";
import { awards, outside } from "./data/profile";
import type { OutsideItem } from "./data/profile";
import { Reveal } from "./reveal";
import "./beyond.css";

const outsideIcons: Record<OutsideItem["id"], typeof Trophy> = {
  hackathons: Lightning,
  people: HandHeart,
  mobility: SteeringWheel,
  hardware: Wrench,
};

function awardIcon(label: string) {
  if (label === "Scholarship" || label === "Academic") return GraduationCap;
  if (label === "Leadership" || label === "Service") return Medal;
  return Trophy;
}

export default function Beyond() {
  return (
    <section
      id="beyond"
      className="beyond-section shell"
      aria-labelledby="beyond-title"
    >
      <Reveal className="beyond-intro">
        <h2 id="beyond-title">
          Beyond
          <br />
          <span>the keyboard.</span>
        </h2>
        <p>
          The wins I’m proud of, and what I get up to when I’m not at my desk.
        </p>
      </Reveal>

      <Reveal>
        <h3 className="beyond-subtitle" id="awards">
          Awards & recognition
        </h3>
        <ul className="award-grid">
          {awards.map((award) => {
            const Icon = awardIcon(award.label);
            return (
            <li className="award-item" key={award.title}>
              <span className="award-icon" aria-hidden="true">
                <Icon size={21} weight="fill" />
              </span>
              <div>
                <span className="award-label">{award.label}</span>
                <h4>{award.title}</h4>
                <p>{award.detail}</p>
                {award.project && (
                  <a className="award-project" href={`#project-${award.project}`}>
                    See {award.projectName} <ArrowRight size={14} />
                  </a>
                )}
              </div>
            </li>
            );
          })}
        </ul>
      </Reveal>

      <h3 className="beyond-subtitle">Outside work</h3>
      <div className="outside-grid">
        {outside.map((item, index) => {
          const Icon = outsideIcons[item.id];
          return (
            <Reveal
              className="outside-card"
              key={item.id}
              delay={(index % 2) * 0.07}
            >
              <article>
                <span className="outside-icon" aria-hidden="true">
                  <Icon size={24} weight="light" />
                </span>
                <h4>{item.title}</h4>
                <p>{item.copy}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
