export type ProjectCategory = "Web & apps" | "Data & AI" | "Systems";

export type ProjectLink = { label: string; href: string };

export type ProjectVisual =
  | "robot"
  | "fitz"
  | "pliz"
  | "hire-me-maybe"
  | "micron"
  | "fpga"
  | "peakform"
  // Drawn covers, named after the project they belong to (src/ProjectArt.tsx).
  | "ceg-robot"
  | "micron-mcm"
  | "rooma"
  | "smart-watering"
  | "badnotes"
  | "makan-where"
  | "calorie-chat"
  | "hi-management"
  | "stock-market-trends"
  | "shuttle-planner"
  | "huffman"
  | "nextlab-devops"
  | "teethq"
  | "fast-linked-list";

export type Project = {
  id: string;
  /** When the work was done, as YYYY-MM-DD. Projects are shown newest first. */
  date: string;
  /** Text to show in place of the month and year, e.g. "2024". */
  dateLabel?: string;
  title: string;
  /** One or two sentences shown on the card and at the top of the detail view. */
  description: string;
  category: ProjectCategory;
  /** Where the project comes from, e.g. a module, an employer or a hackathon. */
  context?: string;
  stack: string[];
  /** GitHub repository names, used by search. */
  repositories: string[];
  /** Shown in the detail view under "Highlights". */
  highlights?: string[];
  /** Optional longer story shown above the highlights. */
  story?: { title: string; text: string };
  /** Public code. Leave out when the code is private or unpublished. */
  code?: ProjectLink;
  /** Set when the `code` link is a private repository that visitors cannot open. */
  codeLocked?: boolean;
  /** Why there is no public code, or which part of it is private. */
  codeNote?: string;
  live?: ProjectLink;
  /** A YouTube demonstration or presentation. */
  video?: ProjectLink;
  material?: ProjectLink;
  note?: string;
  award?: { place: string; event: string };
  /** Cover artwork for the card and the top of the detail view. */
  visual: ProjectVisual;
};

export const GITHUB = "https://github.com/Pskm12E";

// Sort by the first commit, event or work date. Use dateLabel when only
// a year or a range is known. Keep private project code out of public links.
const entries: Project[] = [
  {
    id: "hire-me-maybe",
    date: "2026-12-20",
    title: "Hire Me Maybe",
    description:
      "A swipe-style app that helps young people explore career interests, spot their skill gaps and find ways to close them.",
    category: "Web & apps",
    context: "Hackathon",
    stack: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL"],
    repositories: ["pathfinder"],
    highlights: [
      "Took 1st place in the Youth Employability track at Youth Impact Hack 2026, a social impact hackathon with 55 teams and more than 200 participants.",
      "Shows the skills each job asks for, then suggests courses and portfolio projects that close the gaps.",
      "The demo simulates employer matches and tracks progress in a skill passport.",
      "A community space connects like-minded youth so they can learn together.",
    ],
    live: {
      label: "Open demo",
      href: "https://hirememaybe.liewjiaen.com/?demo#discover",
    },
    code: { label: "Code", href: "https://github.com/nyx-ulrix/pathfinder" },
    codeLocked: true,
    codeNote: "Team access required",
    award: {
      place: "1st place",
      event: "Youth Impact Hack 2026 · Youth Employability",
    },
    visual: "hire-me-maybe",
  },
  {
    id: "ceg-robot",
    date: "2026-10-29",
    visual: "ceg-robot",
    title: "Pest-Monitoring Spray Robot",
    description:
      "A line-following robot that stops at a camera-confirmed marker, delivers a timed spray and refills at its own docking station.",
    category: "Systems",
    context: "SIT · Sensors and Control, Embedded System Design",
    stack: ["MSP430", "Arduino / Zumo", "ESP32", "OpenCV", "Python"],
    repositories: [
      "CEG2001-Sensor-Control-AND-CEG2002-Embedded-System-Design-Project",
    ],
    highlights: [
      "Follows a black line, stops at a confirmed blue marker standing in for a pest and delivers a timed water spray.",
      "An MSP430 supervisor reads sonar and tank level, grants motion and times the spray pump.",
      "A laptop dashboard with an OpenCV detector shows live video and readings over a private Wi-Fi link.",
      "A separate refill station detects the robot with a Hall sensor and checks its own reservoir before pumping.",
    ],
    video: { label: "Watch demo", href: "https://youtu.be/T4geuTmunvc" },
    code: {
      label: "Code",
      href: `${GITHUB}/CEG2001-Sensor-Control-AND-CEG2002-Embedded-System-Design-Project`,
    },
  },
  {
    id: "badnotes",
    date: "2026-10-21",
    visual: "badnotes",
    title: "Badnotes",
    description:
      "An offline-capable handwriting, PDF and whiteboard app, with web, iPad and Android builds and Google Drive sync workflows.",
    category: "Web & apps",
    stack: ["TypeScript", "PWA", "Capacitor"],
    repositories: ["badnotes-support"],
    highlights: [
      "Installs as a PWA and works offline on Windows, macOS, Android, iPadOS and ChromeOS.",
      "The iPad port bundles the Badnotes interface for offline use.",
      "The Android build keeps Google Drive sync connected through native Google sign-in.",
    ],
    live: { label: "Open app", href: "https://badnotes.liewjiaen.com/" },
    code: { label: "Support code", href: `${GITHUB}/badnotes-support` },
    material: {
      label: "iPad support",
      href: "https://pskm12e.github.io/badnotes-support/",
    },
    codeNote: "App code is private",
    note: "Mobile builds & support",
  },
  {
    id: "nextlab-devops",
    date: "2026-09-22",
    visual: "nextlab-devops",
    title: "Contact Form on AWS",
    description:
      "A two-tier Flask and PostgreSQL application on EKS and RDS, with infrastructure provisioned through Terraform and deployment through Ansible.",
    category: "Systems",
    stack: ["AWS / EKS / RDS", "Flask", "Terraform", "Ansible"],
    repositories: [],
    highlights: [
      "A Flask contact form on Amazon EKS with PostgreSQL on Amazon RDS, behind an Application Load Balancer.",
      "Terraform provisions the infrastructure and Ansible deploys the application.",
      "Validates fields and CSRF tokens, and uses a request ID to prevent duplicate inserts on retry.",
    ],
    codeNote: "Private repository",
    note: "Archived demo",
  },
  {
    id: "pliz",
    date: "2026-09-18",
    title: "PLiZ",
    description:
      "Railway maintenance planning that turns competing track-access requests into crew-assigned schedules, then replans when conditions change.",
    category: "Data & AI",
    context: "Hackathon",
    stack: ["React", "TypeScript", "Python"],
    repositories: ["Nus_Hackathon"],
    highlights: [
      "Took 2nd place at NEBULA X Hackathon 2026, organised by the Land Transport Authority.",
      "Schedules maintenance around limited track access, work dependencies and crew availability.",
      "Planners can preview how a disruption affects the schedule and review an updated plan before applying it.",
      "Includes an AI assistant to help planners work with the system.",
    ],
    live: { label: "Open workspace", href: "https://pliz.4bytedigi.com/" },
    code: { label: "Code", href: `${GITHUB}/Nus_Hackathon` },
    award: { place: "2nd place", event: "NEBULA X Hackathon 2026" },
    visual: "pliz",
  },
  {
    id: "makan-where",
    date: "2026-09-11",
    visual: "makan-where",
    title: "Makan Where",
    description:
      "Food discovery and community reviews, with SQL for accounts and venues and MongoDB for discussions, replies and moderation.",
    category: "Web & apps",
    context: "SIT · INF2003",
    stack: ["Python / Flask", "MariaDB", "MongoDB"],
    repositories: ["Makan_where"],
    highlights: [
      "A Flask API reads and writes both MariaDB and MongoDB.",
      "MariaDB holds accounts and venues; MongoDB holds discussions, replies and moderation.",
      "One script builds the app in Docker, starts both databases, creates the schema and imports the data.",
    ],
    live: { label: "Open site", href: "https://makanwhere.4bytedigi.com/" },
    code: { label: "Code", href: `${GITHUB}/Makan_where` },
  },
  {
    id: "calorie-chat",
    date: "2026-09-03",
    visual: "calorie-chat",
    title: "Calorie Chat",
    description:
      "A meal and fitness tracker with manual logging, AI-assisted calorie estimates, daily history and private user accounts.",
    category: "Data & AI",
    stack: ["Next.js", "TypeScript", "Supabase", "OpenAI API"],
    repositories: ["Calorie_Chat"],
    highlights: [
      "Log a meal manually or describe it naturally for an AI-assisted calorie estimate, then review the assumptions.",
      "Today dashboard with a calorie ring, daily history, a 7-day overview and weight and step entry.",
      "Supabase Auth with Row Level Security keeps each person's health data private.",
    ],
    live: { label: "Open app", href: "https://calorie-chat-three.vercel.app/" },
    code: { label: "Code", href: `${GITHUB}/Calorie_Chat` },
  },
  {
    id: "teethq",
    date: "2026-08-06",
    visual: "teethq",
    title: "TeethQ Enquiry Assistant",
    description:
      "A WhatsApp-style web demo for dental enquiries, with n8n-orchestrated AI, an FAQ fallback and appointment-request collection.",
    category: "Data & AI",
    stack: ["JavaScript", "n8n", "Vercel Functions"],
    repositories: [],
    highlights: [
      "A WhatsApp-style chat interface for dental enquiries.",
      "An n8n workflow orchestrates the AI layer, with a local FAQ fallback.",
      "Collects appointment requests for staff to confirm.",
    ],
    codeNote: "Private repository",
    note: "Web prototype",
  },
  {
    id: "hi-management",
    date: "2026-08-04",
    visual: "hi-management",
    title: "Hi-Management",
    description:
      "An insurance CRM with manager diagnostics, agent work queues, lead pipelines, calendars and team performance views.",
    category: "Web & apps",
    stack: ["Next.js", "TypeScript", "Supabase"],
    repositories: [],
    highlights: [
      "Manager dashboards for lead quality, contact performance, appointments, presentations and sales.",
      "A focused daily workspace shows each agent what to call, follow up on or attend next.",
      "Supabase provides authentication, the database and storage.",
    ],
    live: {
      label: "Open demo",
      href: "/demos/hi-management/",
    },
    codeNote: "Private repository",
  },
  {
    id: "shuttle-planner",
    date: "2026-07-21",
    visual: "shuttle-planner",
    title: "Driverless Shuttle Route Planner",
    description:
      "A team C++ project for passenger and shuttle management, route scheduling and interchangeable allocation strategies.",
    category: "Systems",
    context: "SIT · Object-Oriented Programming",
    stack: ["C++17", "OOP", "Strategy / Factory patterns"],
    repositories: ["INF1009-OOP_Shuttle_Transport_Prj"],
    highlights: [
      "Generates schedules with two interchangeable strategies: Minimum Dispatch and Arrival Priority.",
      "Loads passengers and shuttles from text files, with add, edit, delete and list operations.",
      "Reports unassigned passengers and unused shuttles, and validates IDs, locations, times and group sizes.",
      "A layered C++17 design built on the Strategy and Factory patterns.",
    ],
    video: {
      label: "Watch presentation",
      href: "https://youtu.be/UU16IroTYjk",
    },
    code: {
      label: "Code",
      href: `${GITHUB}/INF1009-OOP_Shuttle_Transport_Prj`,
    },
  },
  {
    id: "huffman",
    date: "2026-07-05",
    visual: "huffman",
    title: "Huffman Coding Visualiser",
    description:
      "Data-structures coursework using prefix-free codes, binary trees and priority queues to compress text and visualise the result.",
    category: "Data & AI",
    context: "SIT · Data Structures and Algorithms",
    stack: ["Python", "heapq", "Matplotlib", "NetworkX"],
    repositories: ["INF_1008_DSA_FastLinkedList-Data-Structure"],
    highlights: [
      "Builds a Huffman tree with a min-heap and generates prefix-free binary codes.",
      "Compresses and restores text, and saves and loads .huff files.",
      "Visualises the tree, character frequencies and compression results.",
    ],
    code: {
      label: "Code",
      href: `${GITHUB}/INF_1008_DSA_FastLinkedList-Data-Structure`,
    },
  },
  {
    id: "fast-linked-list",
    date: "2026-07-01",
    dateLabel: "2026",
    visual: "fast-linked-list",
    title: "FastLinkedList",
    description:
      "A linked-list project exploring insert, remove and access operations, element shifting, threshold-based rebuilding and benchmark comparisons.",
    category: "Data & AI",
    context: "Singapore Institute of Technology",
    stack: ["Data structures", "Benchmarking", "Excel"],
    repositories: [],
    highlights: [
      "A custom linked-list-based structure designed to improve insert, remove and access operations.",
      "Supports element shifting and rebuilding when load thresholds are exceeded.",
      "Benchmarked front, middle, end and random insertion and removal, analysed with Excel charts.",
    ],
    material: {
      label: "Resume overview",
      href: "/Pyie-Sone-Resume.pdf#page=2",
    },
    codeNote: "Code not published",
    note: "Academic project",
  },
  {
    id: "yahboom",
    date: "2026-06-23",
    title: "Yahboom Robot System",
    description:
      "A robot dashboard and Raspberry Pi stack that teaches a Yahboom car to see, recognise and navigate the world around it.",
    category: "Systems",
    context: "Singapore Institute of Technology",
    stack: ["ROS 2", "MQTT", "MobileCLIP", "React / Flask"],
    repositories: ["Yahboom-Car"],
    story: {
      title: "From pixels to physical movement.",
      text: "A Raspberry Pi robot stack combining manual control, autonomous movement, WebRTC video and embedding-based object recognition. I explored caching reference embeddings to reduce repeated processing.",
    },
    highlights: [
      "ROS 2 robot stack with manual control, autonomous movement, LiDAR safety monitoring and WebRTC video streaming.",
      "Object recognition with Vision Transformer and CLIP image embeddings from the live camera feed.",
      "Live embeddings are compared with cached target-object embeddings to cut repeated processing.",
      "MQTT carries movement commands, camera data and recognition results between the robot and its dashboard.",
    ],
    code: { label: "Code", href: `${GITHUB}/Yahboom-Car` },
    visual: "robot",
  },
  {
    id: "fitz",
    date: "2026-06-15",
    title: "Fitz",
    description:
      "An AI-powered digital wardrobe that plans outfits around the clothes you already own, the occasion and the weather.",
    category: "Data & AI",
    context: "Hackathon",
    stack: ["React", "TypeScript", "Supabase", "Agnes AI API"],
    repositories: ["Fitz"],
    highlights: [
      "Won 1st place at the Agnes AI Hackathon Singapore 2026, held at Singapore Management University.",
      "Helps people decide what to wear while making better use of the clothes they already own.",
      "Aims to reduce impulse buying, wardrobe clutter and unnecessary spending.",
      "Built with a five-person SIT team, from the idea and prototype through to the poster and pitch.",
    ],
    code: { label: "Code", href: "https://github.com/nyx-ulrix/Fitz" },
    award: { place: "1st place", event: "Agnes AI Hackathon 2026" },
    visual: "fitz",
  },
  {
    id: "fpga",
    date: "2026-03-26",
    title: "FPGA Traffic Light Controller",
    description:
      "A traffic light controller that responds to vehicle sensors and pedestrian requests, built as a finite state machine in VHDL.",
    category: "Systems",
    context: "Singapore Institute of Technology",
    stack: ["VHDL", "Basys 3", "Xilinx Vivado"],
    repositories: ["Negus_TraficLight"],
    story: {
      title: "Real-world behaviour, explicit logic.",
      text: "The four-state controller uses Gray coding, vehicle-sensor input, a latched pedestrian request, long and short timers, and seven-segment countdown displays. The demo above is a simplified explanation of the state cycle.",
    },
    highlights: [
      "Four-state finite state machine with a long timer for green phases and a short timer for yellow.",
      "IR vehicle sensing on the side road and a latched pedestrian request button.",
      "Countdown on the onboard seven-segment display, with the current state on an external display.",
      "Modular VHDL for state decoding, timing, trigger logic and LED output, tested in Vivado on a Basys 3 board.",
    ],
    code: { label: "Code", href: `${GITHUB}/Negus_TraficLight` },
    visual: "fpga",
  },
  {
    id: "stock-market-trends",
    date: "2025-10-16",
    visual: "stock-market-trends",
    title: "Stock Market Trends",
    description:
      "An educational dashboard exploring live quotes, moving averages, daily returns, upward/downward runs and profit-calculation algorithms.",
    category: "Data & AI",
    context: "SIT · INF1002",
    stack: ["Python", "Streamlit", "pandas", "Matplotlib"],
    repositories: ["Stock-market-trends-app"],
    highlights: [
      "Five pages: simple moving average, upward and downward runs, daily returns, maximum profit and live stock quotes.",
      "Fetches market data from Yahoo Finance with yfinance.",
      "Built with Streamlit, pandas, NumPy and Matplotlib.",
    ],
    live: {
      label: "Open dashboard",
      href: "https://stock-market-app-pskm12e.streamlit.app/",
    },
    code: { label: "Code", href: `${GITHUB}/Stock-market-trends-app` },
    note: "Streamlit may need to wake",
  },
  {
    id: "micron-mcm",
    visual: "micron-mcm",
    date: "2024-10-02",
    dateLabel: "2024",
    title: "Micron Chemical Manager Rollout",
    description:
      "Supported the move from the legacy Resman workflow to Micron Chemical Manager, improving chemical traceability, safety and user adoption.",
    category: "Systems",
    context: "Micron internship",
    stack: ["MCM", "SAP", "GeRM", "Change management"],
    repositories: [],
    story: {
      title: "Every chemical, traceable.",
      text: "During my CVD internship I helped the department move from the legacy Resman application to Micron Chemical Manager, from configuring the system through to training the people who use it.",
    },
    highlights: [
      "Configured barcode assignment, SAP part-number alignment and GeRM/SAP integration for real-time chemical tracking.",
      "Designed and delivered training sessions, mock scenarios and feedback loops so engineers and technicians could adopt the new process.",
      "Helped coordinate the department's transition from Resman into the MCM workflow.",
      "Improved chemical traceability while reducing human error and supporting safety and production reliability.",
    ],
    codeNote: "Internal to Micron",
  },
  {
    id: "micron-reporting",
    date: "2024-10-01",
    dateLabel: "2024",
    title: "Micron Tool Monitoring Dashboards",
    description:
      "SQL and Tableau reporting that automated weekly tool monitoring, saving engineers 2–2.5 hours of manual work each week.",
    category: "Data & AI",
    context: "Micron internship",
    stack: ["SQL", "Tableau", "Data validation"],
    repositories: [],
    story: {
      title: "Five dashboards. One clearer picture.",
      text: "I automated weekly tool monitoring with SQL and built Tableau dashboards for equipment downtime and performance, then checked them against the manual reports they replaced.",
    },
    highlights: [
      "Automated the weekly tool-monitoring reports by connecting SQL queries to Tableau dashboards.",
      "Built five interactive dashboards covering Pareto analysis, workstation performance, event-code filtering and event-note tracking.",
      "Validated every dashboard against manual reports for accuracy.",
      "Supported wafer-stop decisions by tying the reporting back to the Resman process.",
      "Gave engineers clearer, real-time visibility into equipment downtime and performance trends.",
    ],
    codeNote: "Internal to Micron",
    visual: "micron",
  },
  {
    id: "peakform",
    visual: "peakform",
    date: "2025-01-01",
    dateLabel: "2025",
    title: "PeakForm Fitness App",
    description:
      "A collaborative mobile fitness app built with Flutter and Firebase, with animated screens, exercise management and a workout planner.",
    category: "Web & apps",
    context: "Team project",
    stack: ["Dart", "Flutter", "Firebase", "fl_chart"],
    repositories: [],
    highlights: [
      "Designed and refined the app screens, including the sign-in and register flow and the home experience.",
      "Built the interface animation in Flutter with AnimatedSwitcher, FadeTransition, TweenAnimationBuilder and fl_chart.",
      "Connected Firebase data for exercises, user information and saved workout plans.",
      "People can add exercises and keep their workout plans in persistent storage.",
    ],
    codeNote: "Code not published",
    note: "Mobile app",
  },
  {
    id: "rooma",
    visual: "rooma",
    date: "2024-03-01",
    dateLabel: "2019 – 2024",
    title: "ROOMA Shopify Website",
    description:
      "A Shopify storefront built and maintained for a furniture retailer, bringing its products, services and promotions online.",
    category: "Web & apps",
    context: "ROOMA Singapore",
    stack: ["Shopify", "Catalogue integration", "Promotions"],
    repositories: [],
    highlights: [
      "Built and maintained the store's website on Shopify, integrating its products and services into the storefront.",
      "Organised the catalogue so shoppers could browse options clearly while choosing and customising furniture.",
      "Added promotional pop-ups and site updates during campaign periods.",
      "Kept the website in step with what customers asked about in store, supporting sales conversations.",
    ],
    live: { label: "Visit store", href: "https://rooma.com.sg/" },
    codeNote: "Built on Shopify, no public code",
  },
  {
    id: "smart-watering",
    visual: "smart-watering",
    date: "2022-01-01",
    dateLabel: "2022",
    title: "Smart Watering System",
    description:
      "A BeagleBone-based watering system that sends sensor readings to a server and shows them live on a simple web dashboard.",
    category: "Systems",
    context: "Team project",
    stack: ["BeagleBone", "JavaScript", "HTML / CSS", "IoT"],
    repositories: [],
    highlights: [
      "Worked with a team to build a connected watering system on a BeagleBone board.",
      "Wrote the web-side data flow in JavaScript so device readings reach the server and appear on the site.",
      "Built the HTML and CSS interface to keep monitoring clear and simple.",
      "An early project that joined device communication with a browser front end.",
    ],
    codeNote: "Code not published",
  },
];

/** Newest first. */
export const projects = [...entries].sort((a, b) =>
  b.date.localeCompare(a.date),
);
