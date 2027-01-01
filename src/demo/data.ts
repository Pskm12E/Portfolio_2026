export const stages = [
  "New",
  "Contacted",
  "Appointment",
  "Presented",
  "Won",
] as const;
export const agents = ["Ellie Koh", "Ray Lim", "Ava Ng", "Liam Teo"];
export const days = ["Today", "Tomorrow", "In two days"];

export type Lead = {
  name: string;
  product: string;
  agent: string;
  stage: (typeof stages)[number];
  day: string;
  time: string;
};

export const nextAction = {
  New: "First call",
  Contacted: "Follow up",
  Appointment: "Consultation",
  Presented: "Review proposal",
  Won: "Closed",
};

// Fictional examples. Names double as stable IDs for this fixed set of records.
function sample(
  name: string,
  product: string,
  agent: number,
  stage: Lead["stage"],
  day: number,
  time: string,
): Lead {
  return { name, product, agent: agents[agent], stage, day: days[day], time };
}

export const sampleLeads = [
  sample("Mia Tan", "Term Life", 0, "New", 0, "09:00"),
  sample("Noah Lin", "Whole Life", 2, "Appointment", 0, "10:30"),
  sample("Ivy Chen", "Travel Insurance", 1, "Contacted", 0, "11:45"),
  sample("Ben Yeo", "Retirement Income", 3, "Presented", 0, "14:00"),
  sample("Ella Chan", "Endowment", 0, "Appointment", 0, "16:30"),
  sample("Aria Wu", "Whole Life", 3, "New", 1, "09:30"),
  sample("Kai Lee", "Term Life", 1, "Contacted", 1, "10:00"),
  sample("Theo Tay", "Integrated Shield", 0, "Contacted", 1, "11:00"),
  sample("Tia Lau", "Endowment", 2, "New", 1, "13:00"),
  sample("Jon Goh", "Term Life", 2, "Presented", 1, "15:00"),
  sample("Ali Shah", "Disability Income", 1, "New", 1, "17:00"),
  sample("Leo Ng", "Term Life", 3, "Appointment", 2, "09:00"),
  sample("Sia Lim", "Travel Insurance", 3, "New", 2, "10:00"),
  sample("May Han", "Whole Life", 1, "Presented", 2, "11:30"),
  sample("Eli Ong", "Endowment", 0, "Contacted", 2, "14:00"),
  sample("Jamie Ho", "Term Life", 1, "Contacted", 2, "15:00"),
  sample("Evan Poh", "Term Life", 0, "Won", 0, "09:30"),
  sample("Ria Sim", "Retirement Income", 2, "Won", 1, "09:00"),
  sample("Luna Tan", "Travel Insurance", 0, "Won", 2, "12:00"),
  sample("Dan Pang", "Whole Life", 1, "Won", 2, "16:00"),
];
