import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Brain,
  Camera,
  CaretRight,
  Cpu,
  Waves,
} from "@phosphor-icons/react";
import type { ProjectVisual } from "./data/projects";
import { ProjectDrawing, drawingTone, isDrawing } from "./ProjectArt";

const weekBars = [43, 67, 48, 89, 60];
const monthBars = [68, 48, 79, 53, 94];

const trafficStates = [
  {
    name: "Main road flows",
    main: "green",
    side: "red",
    code: "00",
    duration: "10 s",
    detail:
      "Main road green. A side-road vehicle request starts the transition.",
  },
  {
    name: "Main road slows",
    main: "yellow",
    side: "red",
    code: "01",
    duration: "4 s",
    detail:
      "Main road yellow. The controller prepares a safe change of direction.",
  },
  {
    name: "Side road flows",
    main: "red",
    side: "green",
    code: "11",
    duration: "10 s",
    detail: "Main road red. Side-road traffic can proceed.",
  },
  {
    name: "Side road slows",
    main: "red",
    side: "yellow",
    code: "10",
    duration: "4 s",
    detail: "Side road yellow. The controller returns to main-road green.",
  },
];

const robotSystems = [
  {
    name: "See",
    icon: Camera,
    text: "A live camera feed becomes image embeddings with MobileCLIP and Vision Transformers.",
  },
  {
    name: "Understand",
    icon: Brain,
    text: "Compare live embeddings with cached reference objects to recognise what is in front of the robot.",
  },
  {
    name: "Move",
    icon: Waves,
    text: "MQTT carries movement commands to ROS 2, with LiDAR monitoring the robot’s surroundings.",
  },
];

function TrafficLight({ active, label }: { active: string; label: string }) {
  return (
    <div className="signal-group">
      <div
        className="traffic-light"
        role="img"
        aria-label={`${label}: ${active}`}
      >
        {["red", "yellow", "green"].map((color) => (
          <span
            key={color}
            className={`bulb ${color} ${active === color ? "lit" : ""}`}
          />
        ))}
      </div>
      <span>{label}</span>
    </div>
  );
}

function RobotImage() {
  return (
    <>
      <div className="robot-radar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <img
        src="/assets/yahboom-car.webp"
        width="1254"
        height="1254"
        loading="lazy"
        alt="White Yahboom MicroROS Pi5 car with front camera, LiDAR and black bumper; edited manufacturer photograph"
      />
    </>
  );
}

function FitzArt() {
  return (
    <>
      <span className="fitz-word">
        Fitz<span>.</span>
      </span>
      <div className="wardrobe-colors">
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
}

function HireArt() {
  return (
    <>
      <div className="hire-cards" aria-hidden="true">
        <i />
        <i />
      </div>
      <span className="hire-word">
        hire me
        <br />
        maybe<span>?</span>
      </span>
    </>
  );
}

function PeakFormShots() {
  return (
    <>
      <img
        src="/assets/peakform-bmi.png"
        width="576"
        height="1024"
        loading="lazy"
        alt="PeakForm fitness tracker screen showing a BMI ring"
      />
      <img
        src="/assets/peakform-planner.png"
        width="576"
        height="1024"
        loading="lazy"
        alt="PeakForm workout planner screen with a weekly endurance plan"
      />
    </>
  );
}

function PlizShot() {
  return (
    <img
      src="/assets/pliz-overview.webp"
      width="1264"
      height="1348"
      loading="lazy"
      alt="PLiZ railway maintenance planning workspace from the project repository"
    />
  );
}

/** Static artwork for a project card. Purely decorative: the card names the project. */
export function ProjectCover({ visual }: { visual: ProjectVisual }) {
  if (isDrawing(visual))
    return (
      <div className={`cover cover-art ${drawingTone(visual)}`}>
        <ProjectDrawing id={visual} />
      </div>
    );
  if (visual === "robot")
    return (
      <div className="cover cover-robot" data-ambient="radar">
        <RobotImage />
        <span className="cover-caption">Yahboom MicroROS Pi5</span>
      </div>
    );
  if (visual === "fitz")
    return (
      <div className="cover cover-fitz" data-ambient="swatches">
        <FitzArt />
      </div>
    );
  if (visual === "pliz")
    return (
      <div className="cover cover-pliz">
        <PlizShot />
      </div>
    );
  if (visual === "peakform")
    return (
      <div className="cover cover-peakform">
        <PeakFormShots />
      </div>
    );
  if (visual === "hire-me-maybe")
    return (
      <div className="cover cover-hire">
        <HireArt />
      </div>
    );
  if (visual === "micron")
    return (
      <div className="cover cover-micron" data-ambient="data-light">
        <div className="bars">
          {weekBars.map((bar, i) => (
            <div className="bar-column" key={i}>
              <div className="bar" style={{ transform: `scaleY(${bar / 100})` }} />
            </div>
          ))}
        </div>
        <span className="cover-caption">Illustration · sample data</span>
      </div>
    );
  return (
    <div className="cover cover-fpga">
      <div className="traffic-signals">
        <TrafficLight active="green" label="Main road" />
        <div className="state-orbit">
          <Cpu size={34} weight="light" />
          <span>VHDL</span>
        </div>
        <TrafficLight active="red" label="Side road" />
      </div>
    </div>
  );
}

function RobotDemo() {
  const [focus, setFocus] = useState(0);
  return (
    <div className="demo demo-robot">
      <div className={`demo-stage cover-robot focus-${focus}`}>
        <RobotImage />
      </div>
      <p className="demo-credit">
        <a
          href="https://github.com/YahboomTechnology/MicroROS-Car-Pi5"
          target="_blank"
          rel="noreferrer"
        >
          Manufacturer photo
        </a>{" "}
        of the Yahboom MicroROS Pi5 · background and side decals removed
      </p>
      <div
        className="pipeline"
        role="group"
        aria-label="Explore the robot pipeline"
      >
        {robotSystems.map((system, i) => (
          <button
            key={system.name}
            className={focus === i ? "selected" : ""}
            aria-pressed={focus === i}
            onClick={() => setFocus(i)}
          >
            <system.icon size={24} weight="light" />
            <span>{system.name}</span>
            <CaretRight size={16} />
          </button>
        ))}
      </div>
      <p className="pipeline-description" aria-live="polite">
        {robotSystems[focus].text}
      </p>
    </div>
  );
}

function MicronDemo() {
  const [view, setView] = useState(0);
  const bars = view === 0 ? weekBars : monthBars;
  const labels =
    view === 0
      ? ["Mon", "Tue", "Wed", "Thu", "Fri"]
      : ["W1", "W2", "W3", "W4", "W5"];
  return (
    <div className="demo demo-micron">
      <div className="data-chart-head">
        <span>Tool performance</span>
        <div className="tiny-segmented">
          <button
            className={view === 0 ? "selected" : ""}
            aria-pressed={view === 0}
            onClick={() => setView(0)}
          >
            Week
          </button>
          <button
            className={view === 1 ? "selected" : ""}
            aria-pressed={view === 1}
            onClick={() => setView(1)}
          >
            Month
          </button>
        </div>
      </div>
      <div className="bars" aria-label="Illustrative sample distribution">
        {bars.map((bar, i) => (
          <div className="bar-column" key={i}>
            <motion.div
              className="bar"
              initial={false}
              animate={{ scaleY: bar / 100 }}
              transition={{ type: "spring", stiffness: 100, damping: 18 }}
            />
            <span>{labels[i]}</span>
          </div>
        ))}
      </div>
      <span className="demo-caption">
        Interactive illustration · sample data
      </span>
    </div>
  );
}

function FpgaDemo() {
  const [state, setState] = useState(0);
  const current = trafficStates[state];
  return (
    <div className="demo demo-fpga">
      <div className="traffic-demo-top">
        <span>Finite state machine</span>
        <span className="state-code">
          {current.code} / {current.duration}
        </span>
      </div>
      <div className="traffic-signals">
        <TrafficLight active={current.main} label="Main road" />
        <div className="state-orbit" aria-hidden="true">
          <Cpu size={38} weight="light" />
          <span>VHDL</span>
        </div>
        <TrafficLight active={current.side} label="Side road" />
      </div>
      <button className="state-step" onClick={() => setState((state + 1) % 4)}>
        Next state <ArrowRight size={16} />
      </button>
      <span className="demo-caption" aria-live="polite">
        <strong>{current.name}.</strong> {current.detail}
      </span>
    </div>
  );
}

/** The larger, interactive version shown in a project's detail view. */
export function ProjectDemo({ visual }: { visual: ProjectVisual }) {
  if (isDrawing(visual))
    return (
      <div
        className={`demo demo-art cover-art ${drawingTone(visual)}`}
        aria-hidden="true"
      >
        <ProjectDrawing id={visual} />
      </div>
    );
  if (visual === "robot") return <RobotDemo />;
  if (visual === "micron") return <MicronDemo />;
  if (visual === "fpga") return <FpgaDemo />;
  if (visual === "peakform")
    return (
      <div className="demo demo-art cover-peakform">
        <PeakFormShots />
      </div>
    );
  if (visual === "fitz")
    return (
      <div className="demo demo-art cover-fitz" aria-hidden="true">
        <FitzArt />
      </div>
    );
  if (visual === "hire-me-maybe")
    return (
      <div className="demo demo-art cover-hire" aria-hidden="true">
        <HireArt />
      </div>
    );
  return (
    <div className="demo demo-art cover-pliz">
      <PlizShot />
    </div>
  );
}
