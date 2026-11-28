// The facts every page, the Markdown copies, llms.txt and the structured data
// quote. Change a price or a link here and the whole site follows.

export const SITE_URL = (process.env.SITE_URL ?? "https://seventh-axis.vercel.app").replace(/\/$/, "");

export const COMPANY = {
  name: "Seventh Axis",
  city: "Kuala Lumpur",
  country: "MY",
  // TODO: replace with a monitored company inbox.
  email: "iamzishaan@gmail.com",
  // TODO: fill in once the company is registered with SSM.
  legalEntity: "Seventh Axis (company registration pending)",
  github: "https://github.com/seventhaxisrobots",
};

export const FOUNDER = {
  name: "Zishaan Ahmed",
  role: "Founder",
  linkedin: "https://www.linkedin.com/in/zishaan-ahmed",
  github: "https://github.com/zishaan1911",
};

const KATA_ORIGIN = "https://kata-seventh-axis.vercel.app";

export const KATA = {
  demo: `${KATA_ORIGIN}/demo`,
  signIn: `${KATA_ORIGIN}/app`,
  mcp: `${KATA_ORIGIN}/mcp`,
  skills: "https://github.com/seventhaxisrobots/kata-skills",
  arms: ["UR3e", "UR5e", "UR10e", "UR16e", "UR20", "UR30"],
  languages: ["English", "Bahasa Malaysia", "中文"],
  /** How quickly Seventh Axis approves a program, or replies with what's wrong. */
  approvalMinutes: 10,
};

export const WINDOWS = {
  version: "0.1.0",
  sizeMb: 124,
  file: "Kata-Setup-0.1.0.exe",
  url: "https://github.com/seventhaxisrobots/kata-releases/releases/download/v0.1.0/Kata-Setup-0.1.0.exe",
  /** The Microsoft Store listing, once it's live. Until then the site offers the installer only. */
  storeUrl: null as string | null,
  /** The installer isn't code-signed yet, so Windows SmartScreen warns before it runs. */
  signed: false,
};

export const PRICE = {
  amount: 100,
  currency: "MYR",
  label: "RM100",
  per: "per cell, per month",
};

// The demo cell, as Kata's sandbox reported it for "Stack the red boxes on
// pallet A, three high." (simulate_plan on the built-in demo cell, 29 Nov 2026).
export const DEMO_RUN = {
  instruction: "Stack the red boxes on pallet A, three high.",
  cell: "Cell 1 · UR10e · Palletising and CNC",
  steps: [
    "Pick red box · conveyor",
    "Place pallet A · slot 1 · layer 1",
    "Pick red box · conveyor",
    "Place pallet A · slot 1 · layer 2",
    "Pick red box · conveyor",
    "Place pallet A · slot 1 · layer 3",
    "Home",
  ],
  reachMm: 1300,
  payloadKg: 11.1,
  boxKg: 4.5,
  cycleS: 30.8,
  topSpeedMmS: 1000,
  fragileSpeedMmS: 250,
};
