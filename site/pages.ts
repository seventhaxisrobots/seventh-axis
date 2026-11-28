// Every page on the site, as HTML for people and Markdown for agents, built
// from facts.ts and the Markdown in content/.

import { COMPANY, DEMO_RUN, FOUNDER, KATA, PRICE, SITE_URL, WINDOWS } from "./facts.ts";
import { DOC_GROUPS, type Doc } from "./content.ts";
import { esc, type Page } from "./layout.ts";

const DOWNLOAD = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 2v9M4 7l4 4 4-4M2 14h12"/></svg>`;
const arms = KATA.arms.join(", ");
const langs = KATA.languages.join(", ");
const mins = KATA.approvalMinutes;
const LIABILITY = "If a program we approved goes wrong because of Kata, we're liable, as set out in your service agreement.";

const img = (name: string, alt: string, sizes: string, lazy = true) =>
  `<img src="/img/kata/twin-${name}-960.webp" srcset="/img/kata/twin-${name}-960.webp 960w, /img/kata/twin-${name}-1600.webp 1600w" sizes="${sizes}" width="1678" height="1098" alt="${esc(alt)}"${lazy ? ` loading="lazy" decoding="async"` : ` fetchpriority="high"`}>`;

const windowsNote = WINDOWS.signed
  ? ""
  : `Windows may warn that the installer is from an unknown publisher while it isn't code-signed yet: choose More info, then Run anyway.`;

// ---------- Structured data ----------

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: COMPANY.name,
  url: SITE_URL,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  email: COMPANY.email,
  description: "Seventh Axis makes Kata, which lets AI program robot arms safely: every program is tested in a sandbox copy of the cell and approved by Seventh Axis.",
  address: { "@type": "PostalAddress", addressLocality: COMPANY.city, addressCountry: COMPANY.country },
  founder: { "@type": "Person", name: "Zishaan Ahmed" },
  sameAs: [COMPANY.github],
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: COMPANY.name,
  url: SITE_URL,
  inLanguage: "en-MY",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export const software = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#kata`,
  name: "Kata",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Robot programming",
  operatingSystem: "Web browser, Windows 10, Windows 11",
  url: SITE_URL,
  downloadUrl: WINDOWS.url,
  softwareVersion: WINDOWS.version,
  description: `Program Universal Robots arms (${arms}) in plain language. An AI writes the program, Kata's sandbox tests it against a digital copy of the cell, and Seventh Axis approves it within ${mins} minutes.`,
  inLanguage: ["en", "ms", "zh"],
  offers: {
    "@type": "Offer",
    price: String(PRICE.amount),
    priceCurrency: PRICE.currency,
    description: `${PRICE.label} ${PRICE.per}`,
    url: `${SITE_URL}/pricing`,
  },
  publisher: { "@id": `${SITE_URL}/#organization` },
};

// ---------- Home ----------

export function home(notes: Doc[]): Page {
  const steps = DEMO_RUN.steps.map((s) => `<li>${esc(s)}</li>`).join("");
  const noteRows = notes.slice(0, 3).map(noteRow).join("");
  const body = `
<div class="wrap">
  <section class="hero">
    <div class="hero__text">
      <h1>Let AI program your robot arm, safely.</h1>
      <p class="lede">Say the task in plain words. Kata's AI writes the program and tests it in our sandbox, a digital copy of your cell. Then Seventh Axis approves it within ${mins} minutes, and stands behind it.</p>
      <div class="actions">
        <a class="btn btn-ink btn-lg" href="${KATA.demo}">Try the demo</a>
        <a class="btn btn-lg" href="#get-kata">${DOWNLOAD}Download for Windows</a>
      </div>
    </div>
    <dl class="facts">
      <dt>Arms</dt><dd>Every Universal Robots arm, UR3e to UR30. Others coming.</dd>
      <dt>Languages</dt><dd>${langs}</dd>
      <dt>Price</dt><dd>${PRICE.label} ${PRICE.per}</dd>
    </dl>
  </section>

  <figure class="frame" aria-labelledby="frame-caption">
    <div class="frame__bar"><span><strong>Kata</strong> <span class="muted">/</span> ${esc(DEMO_RUN.cell)}</span><span class="status status--clear">Sandbox · simulated</span></div>
    <div class="frame__body">
      <div class="frame__twin">${img("iso", "Kata's sandbox: the demo cell with a UR10e between a conveyor of boxes, two pallets, a reject bin and a CNC machine, its reach drawn as a circle", "(max-width: 900px) 100vw, 800px", false)}</div>
      <div class="frame__panel">
        <div><span class="label">Instruction</span><p style="font-size:var(--i-t-panel);color:var(--i-ink);font-weight:500">“${esc(DEMO_RUN.instruction)}”</p></div>
        <div><h3>Program</h3><ol class="plan">${steps}</ol></div>
        <div class="checks">
          <div><span class="label">Reach</span><span class="status status--clear">Clear</span></div>
          <div><span class="label">Collisions</span><span class="status status--clear">None</span></div>
          <div><span class="label">Payload</span><span class="readout">${DEMO_RUN.boxKg} <span class="unit">of ${DEMO_RUN.payloadKg} kg</span></span></div>
          <div><span class="label">Cycle</span><span class="readout">${DEMO_RUN.cycleS} <span class="unit">s</span></span></div>
        </div>
        <div><span class="status status--signal">Sent to Seventh Axis for approval</span><p class="muted small" style="margin-top:4px">Reply within ${mins} min, at any hour.</p></div>
      </div>
    </div>
  </figure>
  <p class="caption" id="frame-caption">Kata's demo cell. The program and its numbers are what the sandbox returned for this instruction.</p>
</div>

<div class="wrap sections">
  <section aria-labelledby="how">
    <h2 id="how" class="section__title">From a sentence to a running cell</h2>
    <ol class="steps">
      <li><span class="num">01</span><h3>Say it</h3><p>Type or speak the task the way your team says it, in ${langs}. Or ask Claude.</p></li>
      <li><span class="num">02</span><h3>The AI tests it</h3><p>The program runs in our sandbox against the digital copy of your cell. Anything that fails goes back to the AI to fix before you see it.</p></li>
      <li><span class="num">03</span><h3>We approve it</h3><p>Seventh Axis reviews every program within ${mins} minutes, at any hour, and approves it or tells you what's wrong.</p></li>
      <li><span class="num">04</span><h3>Your arm runs it</h3><p>The bridge beside your controller runs only the approved script, after someone at the cell confirms the start.</p></li>
    </ol>
  </section>

  <section class="cols cols--5-7" aria-labelledby="sandbox">
    <div class="col">
      <h2 id="sandbox">The sandbox catches what a language model can't</h2>
      <p>A model can write a robot program from a sentence. It can't tell whether the arm reaches, whether the part is too heavy, or whether it's about to stack a box on a fragile one. Our sandbox checks every move against your cell and tells the AI exactly what to fix.</p>
      <div class="refusal">
        <div class="refusal__head"><span>What the AI hears back</span><span class="status status--fault">Not clean</span></div>
        <p>Step 1: that weighs more than the arm's ${DEMO_RUN.payloadKg} kg payload. It needs a forklift or two people.</p>
        <p>Step 4: I won't stack anything on a fragile box.</p>
      </div>
      <p><a href="/notes/how-the-sandbox-checks-a-program">Three real runs, explained</a></p>
    </div>
    <div class="table-box">
      <table>
        <thead><tr><th>Check</th><th>What it means</th><th class="r">On the demo cell</th></tr></thead>
        <tbody>
          <tr><td>Reach</td><td>Every target is inside the arm's envelope</td><td class="r"><span class="num">${DEMO_RUN.reachMm}</span> <span class="unit">mm</span></td></tr>
          <tr><td>Joint limits</td><td>No joint is driven past its range on the way</td><td class="r"><span class="num">6</span> <span class="unit">joints</span></td></tr>
          <tr><td>Collisions</td><td>The whole arm, the tool and the part clear every fixture</td><td class="r"><span class="num">0</span> <span class="unit">contacts</span></td></tr>
          <tr><td>Payload</td><td>The part stays within what the arm can lift</td><td class="r"><span class="num">${DEMO_RUN.payloadKg}</span> <span class="unit">kg max</span></td></tr>
          <tr><td>Fit</td><td>Each part fits where it's placed, slot by slot and layer by layer</td><td class="r muted">per slot</td></tr>
          <tr><td>Fragile parts</td><td>Slowed while carried; nothing stacked on top</td><td class="r"><span class="num">${DEMO_RUN.fragileSpeedMmS}</span> <span class="unit">mm/s</span></td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="cols">
    <div class="col" aria-labelledby="approval">
      <h2 id="approval">We approve every program, and stand behind it</h2>
      <p>A clean program comes to us. We watch the full simulated run against your cell, read the script, and approve it for your robot, or send it back with what's wrong. Within ${mins} minutes, at any hour.</p>
      <p>${LIABILITY} <a href="/docs/approving-and-running">How approval works</a></p>
      <div class="record">
        <div class="record__head"><h3>Approval</h3><span class="status status--signal">Approved by Seventh Axis</span></div>
        <dl>
          <dt>Program</dt><dd>Red boxes to pallet A, three high</dd>
          <dt>Robot</dt><dd>UR10e · cell 1</dd>
          <dt>Sandbox</dt><dd><span class="status status--clear">Clean</span> · <span class="num">${DEMO_RUN.cycleS}</span> <span class="unit">s cycle</span></dd>
          <dt>Bound to</dt><dd>This script. Change a step and it's reviewed again.</dd>
          <dt>Reply time</dt><dd>Within <span class="num">${mins}</span> <span class="unit">min</span></dd>
        </dl>
      </div>
    </div>
    <div class="col" aria-labelledby="cell">
      <h2 id="cell">Your cell, copied, and yours to change</h2>
      <p>During onboarding we build a digital copy of your cell: the arm, its tool, the stations, the parts and the signals. That copy is what the sandbox tests against.</p>
      <p>After that it's yours: move a station, add a pallet, name a signal. A changed cell is validated again before it runs on a real arm. <a href="/docs/cells">Cells in the docs</a></p>
      <figure class="figure">
        ${img("top", "The demo cell from above: the reach circle covers both pallets, the reject bin, the parts table and the conveyor", "(max-width: 900px) 100vw, 560px").replace("<img ", '<img class="shot" ')}
        <figcaption class="caption">The demo cell from above. The blue circle is the UR10e's reach, ${DEMO_RUN.reachMm} mm.</figcaption>
      </figure>
    </div>
  </section>

  <section aria-labelledby="get-kata" id="get-kata">
    <h2 class="section__title">Use it where you work</h2>
    <div class="tiles">
      <div class="tile">
        <h3>In the browser</h3>
        <p>The Studio and the app, with nothing to install. The demo cell is open to anyone.</p>
        <div class="actions"><a class="btn" href="${KATA.demo}">Open the demo</a><a class="btn btn-quiet" href="${KATA.signIn}">Sign in</a></div>
      </div>
      <div class="tile">
        <h3>Kata for Windows</h3>
        <p>The same app as a desktop program. It keeps your workspace on the PC and opens it offline.</p>
        <p class="small muted"><span class="mono">${esc(WINDOWS.file)}</span> · <span class="num">${WINDOWS.sizeMb}</span> <span class="unit">MB</span> · Windows 10 and 11</p>
        ${windowsNote ? `<p class="small muted">${windowsNote}</p>` : ""}
        <div class="actions">${WINDOWS.storeUrl ? `<a class="btn btn-ink" href="${WINDOWS.storeUrl}">Get it from Microsoft Store</a>` : ""}<a class="btn${WINDOWS.storeUrl ? "" : " btn-ink"}" href="${WINDOWS.url}">${DOWNLOAD}Download for Windows</a></div>
      </div>
      <div class="tile">
        <h3>In Claude</h3>
        <p>Connect Kata to Claude. It reads your cells, plans, tests in the sandbox and saves programs. It can't approve a program or move a robot.</p>
        <code class="cmd">claude mcp add --transport http kata ${KATA.mcp}</code>
        <div class="actions"><a class="btn" href="/docs/claude-connector">Connector and skills</a></div>
      </div>
    </div>
  </section>

  <section class="cols cols--5-7">
    <div class="plan-card plan-card--stack" aria-labelledby="price">
      <div class="plan-card__price">
        <h2 id="price">One price</h2>
        <p><span class="readout">${PRICE.label}</span> <span class="muted">${PRICE.per}</span></p>
        <div class="actions"><a class="btn btn-ink" href="/contact?topic=pilot">Talk to us</a><a class="btn btn-quiet" href="/pricing">What's included</a></div>
      </div>
      <div class="plan-card__list"><ul class="ticks ticks--one">${INCLUDED.slice(0, 5).map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>
    </div>
    <div aria-labelledby="notes">
      <div class="section__head"><h2 id="notes">Notes</h2><a href="/notes">All notes</a></div>
      ${noteRows ? `<ul class="rows rows--compact">${noteRows}</ul>` : `<p class="empty">No notes yet.</p>`}
    </div>
  </section>
</div>`;

  const markdown = `# Seventh Axis: let AI program your robot arm, safely

Say the task in plain words. Kata's AI writes the program and tests it in our sandbox, a digital copy of your cell. Then Seventh Axis approves it within ${mins} minutes, and stands behind it.

- Arms: every Universal Robots arm (${arms}). Others coming.
- Languages: ${langs}
- Price: ${PRICE.label} ${PRICE.per}
- Try the demo: ${KATA.demo}
- Kata for Windows ${WINDOWS.version} (${WINDOWS.sizeMb} MB): ${WINDOWS.url}${WINDOWS.storeUrl ? `\n- Microsoft Store: ${WINDOWS.storeUrl}` : ""}
- Kata MCP server for Claude: ${KATA.mcp}
- Kata skills for Claude: ${KATA.skills}

## From a sentence to a running cell

1. **Say it.** Type or speak the task the way your team says it, in ${langs}. Or ask Claude.
2. **The AI tests it.** The program runs in our sandbox against the digital copy of your cell. Anything that fails goes back to the AI to fix before you see it.
3. **We approve it.** Seventh Axis reviews every program within ${mins} minutes, at any hour, and approves it or tells you what's wrong.
4. **Your arm runs it.** The bridge beside your controller runs only the approved script, after someone at the cell confirms the start.

## Example from the demo cell

Instruction: "${DEMO_RUN.instruction}" on ${DEMO_RUN.cell}.

${DEMO_RUN.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}

Sandbox result: clean. Reach clear, no collisions, payload ${DEMO_RUN.boxKg} of ${DEMO_RUN.payloadKg} kg, cycle ${DEMO_RUN.cycleS} s, top speed ${DEMO_RUN.topSpeedMmS} mm/s.

## What the sandbox checks

| Check | What it means | On the demo cell |
| --- | --- | --- |
| Reach | Every target is inside the arm's envelope | ${DEMO_RUN.reachMm} mm |
| Joint limits | No joint is driven past its range on the way | 6 joints |
| Collisions | The whole arm, the tool and the part clear every fixture | 0 contacts |
| Payload | The part stays within what the arm can lift | ${DEMO_RUN.payloadKg} kg max |
| Fit | Each part fits where it's placed, slot by slot and layer by layer | per slot |
| Fragile parts | Slowed while carried; nothing stacked on top | ${DEMO_RUN.fragileSpeedMmS} mm/s |

When a check fails, the AI hears back in plain words, for example: "Step 1: that weighs more than the arm's ${DEMO_RUN.payloadKg} kg payload. It needs a forklift or two people."

## We approve every program, and stand behind it

A clean program comes to us. We watch the full simulated run against your cell, read the script, and approve it for your robot, or send it back with what's wrong, within ${mins} minutes, at any hour. ${LIABILITY}

## Your cell, copied, and yours to change

During onboarding we build a digital copy of your cell. After that you can change it yourself in Kata; a changed cell is validated again before it runs on a real arm.

## Use it where you work

- In the browser: ${KATA.demo} (demo), ${KATA.signIn} (sign in)
- Kata for Windows: ${WINDOWS.url}${windowsNote ? ` (${windowsNote})` : ""}
- In Claude: \`claude mcp add --transport http kata ${KATA.mcp}\`. Claude can't approve a program or move a robot.

## Price

${PRICE.label} ${PRICE.per}. See ${SITE_URL}/pricing.
`;

  return {
    path: "/",
    title: "Let AI program your robot arm, safely",
    description: `Kata lets AI program Universal Robots arms safely. Every program is tested in a sandbox copy of your cell and approved by Seventh Axis within ${mins} minutes. ${PRICE.label} ${PRICE.per}.`,
    section: "kata",
    body,
    markdown,
    jsonLd: [organization, website, software],
  };
}

// ---------- Pricing ----------

const INCLUDED = [
  `Plain-language programming in ${langs}`,
  "Every program tested in our sandbox",
  `Approval by Seventh Axis within ${mins} minutes, at any hour`,
  "Liability for programs we approve, under your agreement",
  "A digital copy of your cell, built during onboarding",
  "Change your cell yourself in Kata",
  "Kata in the browser, on Windows and in Claude",
  "URScript export and the bridge for your controller",
];

const FAQ: { q: string; a: string }[] = [
  { q: "What counts as a cell?", a: "One robot arm and the stations it works with: conveyors, pallets, machines, tables and bins. Two arms are two cells." },
  { q: "Which robots does Kata support?", a: `Every Universal Robots arm: ${arms}. Other robots are coming.` },
  { q: "How fast do you approve a program?", a: `Within ${mins} minutes, at any hour. We approve it, or tell you what's wrong so the AI or your team can fix it.` },
  { q: "Who is responsible if something goes wrong?", a: `${LIABILITY} Programs that weren't approved by us, including anything exported and loaded by hand, aren't covered.` },
  { q: "Can we change our cell ourselves?", a: "Yes. We build the digital copy during onboarding; after that you can move stations, add pallets, name signals and change parts in Kata. A changed cell is validated again before it runs on a real arm." },
  { q: "Does Kata work without the internet?", a: "Kata for Windows keeps your workspace on the PC, so cells, programs and runs open offline. Planning, sending for approval and changes need a connection. A program already running on the controller keeps running if the connection drops." },
];

export const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export function pricing(): Page {
  const body = `
<div class="wrap">
  <header class="pagehead"><h1>Pricing</h1><p class="lede">One price per robot cell. Everything Kata does is in it.</p></header>
  <section class="section cols cols--5-7">
    <div class="plan-card plan-card--stack">
      <div class="plan-card__price">
        <h2>Kata</h2>
        <p><span class="readout">${PRICE.label}</span> <span class="muted">${PRICE.per}</span></p>
        <p class="muted">For any Universal Robots arm, UR3e to UR30.</p>
        <div class="actions"><a class="btn btn-ink" href="/contact?topic=pilot">Talk to us</a><a class="btn btn-quiet" href="${KATA.demo}">Try the demo</a></div>
      </div>
      <div class="plan-card__list"><ul class="ticks ticks--one">${INCLUDED.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>
    </div>
    <div aria-labelledby="faq">
      <h2 id="faq" class="section__title">Questions</h2>
      <div class="faq">${FAQ.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(f.q)}</summary><div><p>${esc(f.a)}</p></div></details>`).join("")}</div>
    </div>
  </section>
</div>`;
  const markdown = `# Pricing

One price per robot cell: **${PRICE.label} ${PRICE.per}**. For any Universal Robots arm, ${arms}.

## Included

${INCLUDED.map((i) => `- ${i}`).join("\n")}

To start, write to us: ${SITE_URL}/contact

## Questions

${FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`;
  return {
    path: "/pricing",
    title: "Pricing",
    description: `Kata costs ${PRICE.label} ${PRICE.per}, with sandbox testing, approval by Seventh Axis within ${mins} minutes and a digital copy of your cell included.`,
    section: "pricing",
    body,
    markdown,
    jsonLd: [software, faqPage],
  };
}

// ---------- Contact ----------

export const TOPICS: Record<string, string> = {
  pilot: "Kata for my robot cells",
  investors: "Investing in Seventh Axis",
  partner: "Partnering or integrating",
  other: "Something else",
};

export function contact(): Page {
  const options = Object.entries(TOPICS).map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join("");
  const body = `
<div class="wrap">
  <header class="pagehead"><h1>Talk to us</h1><p class="lede">Tell us about your cell, or what you'd like to talk about. We reply by email, usually the same day.</p></header>
  <section class="section split">
    <form class="form split__body" data-contact novalidate style="flex:2 1 420px">
      <div class="field"><label for="c-topic">What's it about?</label><select id="c-topic" name="topic">${options}</select></div>
      <div class="field"><label for="c-name">Name</label><input id="c-name" name="name" autocomplete="name" required maxlength="100"><span class="error" id="c-name-error"></span></div>
      <div class="field"><label for="c-email">Work email</label><input id="c-email" name="email" type="email" autocomplete="email" required maxlength="254"><span class="error" id="c-email-error"></span></div>
      <div class="field"><label for="c-company">Company <span class="muted">(optional)</span></label><input id="c-company" name="company" autocomplete="organization" maxlength="120"></div>
      <div class="field"><label for="c-message">Message</label><textarea id="c-message" name="message" required maxlength="2000" placeholder="For example: two UR10e arms palletising cartons, changing products twice a week."></textarea><span class="error" id="c-message-error"></span></div>
      <div class="trap" aria-hidden="true"><label for="c-website">Leave this empty</label><input id="c-website" name="website" tabindex="-1" autocomplete="off"></div>
      <div class="field"><label class="check"><input type="checkbox" name="consent" id="c-consent" required><span>You can use these details to reply to me, as described in the <a href="/privacy">privacy notice</a>.</span></label><span class="error" id="c-consent-error"></span></div>
      <div class="actions"><button class="btn btn-ink btn-lg" type="submit">Send</button></div>
      <div data-status aria-live="polite"></div>
    </form>
    <aside class="split__text" style="flex:1 1 280px">
      <h2 style="font-size:var(--i-t-panel)">Or email</h2>
      <p><a href="mailto:${COMPANY.email}">${esc(COMPANY.email)}</a></p>
      <h2 style="font-size:var(--i-t-panel);margin-top:16px">For agents</h2>
      <p class="muted">Send this form as JSON with <span class="mono">POST /api/contact</span>. Fields and answers are in <a href="/openapi.json">openapi.json</a>. Only send what the person asked you to.</p>
    </aside>
  </section>
</div>`;
  const markdown = `# Talk to us

Tell us about your cell, or what you'd like to talk about. We reply by email, usually the same day.

- Email: ${COMPANY.email}
- Form: ${SITE_URL}/contact

## For agents

Send the form as JSON, on behalf of a person who asked you to:

\`\`\`
POST ${SITE_URL}/api/contact
Content-Type: application/json

{
  "topic": "pilot",
  "name": "Aisyah Rahman",
  "email": "aisyah@example.com.my",
  "company": "Example Sdn Bhd",
  "message": "Two UR10e arms palletising cartons.",
  "consent": true
}
\`\`\`

\`topic\` is one of: ${Object.keys(TOPICS).map((t) => `\`${t}\``).join(", ")}. \`consent: true\` means the person agreed we can use these details to reply, as described in ${SITE_URL}/privacy. The full description is at ${SITE_URL}/openapi.json.
`;
  return {
    path: "/contact",
    title: "Talk to us",
    description: "Write to Seventh Axis about Kata for your robot cells, a partnership, or investing. People and agents both welcome.",
    section: "contact",
    body,
    markdown,
  };
}

// ---------- About ----------

// Laid out like the home page. The Markdown copy (content/pages/about.md) carries the same text for agents.
export function about(doc: Doc): Page {
  const body = `
<div class="wrap">
  <header class="pagehead"><h1>About Seventh Axis</h1><p class="lede">We're a software company in ${esc(COMPANY.city)}. We make Kata, so that AI can program the robot arms factories already own, safely.</p></header>
</div>
<div class="wrap sections" style="padding-top:8px">
  <section class="cols cols--7-5">
    <div class="col">
      <h2>Why we started</h2>
      <p>A robot arm moves on six axes. We think the seventh is understanding: an arm that takes an instruction in the language your team speaks, and a program that has been tested and checked before it ever moves.</p>
      <p>Malaysian factories keep buying robot arms that end up stuck on one job, because changing what a robot does still takes a specialist, a teach pendant and days of downtime. Large language models are good at turning words into robot programs, and bad at knowing when they're wrong. Kata closes that gap.</p>
      <p>We don't sell robots. We make the arm you already have worth more.</p>
    </div>
    <div class="record">
      <div class="record__head"><h3>Seventh Axis</h3><span class="status status--clear">Building Kata</span></div>
      <dl>
        <dt>Based in</dt><dd>${esc(COMPANY.city)}, Malaysia</dd>
        <dt>Product</dt><dd>Kata, on the web, Windows and in Claude</dd>
        <dt>Robots</dt><dd>Universal Robots, UR3e to UR30. Others coming.</dd>
        <dt>Languages</dt><dd>${langs}</dd>
        <dt>Approval</dt><dd>Every program, within <span class="num">${mins}</span> <span class="unit">min</span></dd>
        <dt>Price</dt><dd>${PRICE.label} ${PRICE.per}</dd>
        <dt>Raising</dt><dd>Pre-seed and seed</dd>
      </dl>
    </div>
  </section>

  <section aria-labelledby="how-we-work">
    <h2 id="how-we-work" class="section__title">How we work</h2>
    <ol class="steps steps--3">
      <li><span class="num">01</span><h3>Tested before it moves</h3><p>Every program an AI writes runs in our sandbox, a digital copy of your cell, until it's clean. Nothing reaches an arm untested.</p></li>
      <li><span class="num">02</span><h3>Reviewed by us</h3><p>We review and approve every program within ${mins} minutes, at any hour, or tell you exactly what's wrong.</p></li>
      <li><span class="num">03</span><h3>We stand behind it</h3><p>${LIABILITY}</p></li>
    </ol>
  </section>

  <section class="cols cols--even">
    <article class="card person" aria-labelledby="founder">
      <img src="/img/founder-960.webp" alt="Zishaan Ahmed" width="132" height="165" loading="lazy">
      <div class="col">
        <div><h2 id="founder">Zishaan Ahmed</h2><p class="muted">Founder</p></div>
        <p>A software and systems engineer in ${esc(COMPANY.city)}. He built Kata end to end: the language planner, the sandbox and digital twin that check every move, the approvals, the web and Windows apps, the Claude connector, and the bridge that runs approved programs on Universal Robots controllers.</p>
        <div class="actions"><a class="btn" href="${FOUNDER.linkedin}">LinkedIn</a><a class="btn btn-quiet" href="${FOUNDER.github}">GitHub</a></div>
      </div>
    </article>
    <article class="card col" aria-labelledby="investors">
      <h2 id="investors">Investors</h2>
      <p>We're raising our <strong>pre-seed and seed</strong> rounds. If you invest in industrial software or robotics in Southeast Asia, we'd like to talk.</p>
      <p class="muted">Tell us what you'd like to see, and we'll set up a call.</p>
      <div class="actions"><a class="btn btn-ink" href="/contact?topic=investors">Write to us</a><a class="btn btn-quiet" href="mailto:${COMPANY.email}">${esc(COMPANY.email)}</a></div>
    </article>
  </section>
</div>`;
  return {
    path: "/about",
    title: doc.title,
    description: doc.description,
    section: "about",
    body,
    markdown: doc.markdown,
    jsonLd: [organization],
    updated: doc.updated,
  };
}

// ---------- Prose pages (legal) ----------

export function prose(doc: Doc, section: Page["section"]): Page {
  return {
    path: `/${doc.slug}`,
    title: doc.title,
    description: doc.description,
    section,
    body: `<div class="wrap"><article class="prose" style="padding:48px 0 72px">${doc.html}</article></div>`,
    markdown: doc.markdown,
    updated: doc.updated,
  };
}

// ---------- Docs ----------

function docsNav(docs: Map<string, Doc>, current?: string): string {
  return `<nav class="docs__nav" aria-label="Docs">${DOC_GROUPS.map(
    (g) =>
      `<h2>${esc(g.title)}</h2>${g.slugs
        .map((s) => `<a href="/docs/${s}"${s === current ? ` aria-current="page"` : ""}>${esc(docs.get(s)!.title)}</a>`)
        .join("")}`,
  ).join("")}</nav>`;
}

export function docsIndex(docs: Map<string, Doc>): Page {
  const groups = DOC_GROUPS.map(
    (g) =>
      `<section><h2 class="section__title">${esc(g.title)}</h2><ul class="rows rows--docs">${g.slugs
        .map((s) => docs.get(s)!)
        .map((d) => `<li><a href="/docs/${d.slug}">${esc(d.title)}</a><span class="muted" style="flex-basis:100%;font-size:var(--i-t-small)">${esc(d.description)}</span></li>`)
        .join("")}</ul></section>`,
  ).join("");
  const body = `<div class="wrap"><header class="pagehead"><h1>Docs</h1><p class="lede">How Kata works, from your first instruction to a run on a real arm. Each page is also available as Markdown: add <span class="mono">.md</span> to its address.</p></header><div class="doc-groups section">${groups}</div></div>`;
  const markdown = `# Kata docs

${DOC_GROUPS.map((g) => `## ${g.title}\n\n${g.slugs.map((s) => docs.get(s)!).map((d) => `- [${d.title}](${SITE_URL}/docs/${d.slug}.md): ${d.description}`).join("\n")}`).join("\n\n")}
`;
  return { path: "/docs", title: "Docs", description: "Kata's documentation: cells, what you can say, the sandbox, approval, URScript, the bridge, safety and the Claude connector.", section: "docs", body, markdown };
}

export function docPage(docs: Map<string, Doc>, doc: Doc): Page {
  const order = DOC_GROUPS.flatMap((g) => g.slugs);
  const i = order.indexOf(doc.slug);
  const prev = i > 0 ? docs.get(order[i - 1]) : undefined;
  const next = i < order.length - 1 ? docs.get(order[i + 1]) : undefined;
  const pager = `<nav class="pager" aria-label="Previous and next">${prev ? `<a href="/docs/${prev.slug}">← ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a href="/docs/${next.slug}">${esc(next.title)} →</a>` : "<span></span>"}</nav>`;
  const body = `<div class="wrap"><div class="docs">${docsNav(docs, doc.slug)}<div class="docs__main"><article class="prose">${doc.html}</article>${pager}</div></div></div>`;
  return {
    path: `/docs/${doc.slug}`,
    title: `${doc.title} · Docs`,
    description: doc.description,
    section: "docs",
    body,
    markdown: doc.markdown,
    jsonLd: [{ "@context": "https://schema.org", "@type": "TechArticle", headline: doc.title, description: doc.description, about: { "@id": `${SITE_URL}/#kata` }, publisher: { "@id": `${SITE_URL}/#organization` }, url: `${SITE_URL}/docs/${doc.slug}` }],
  };
}

// ---------- Notes ----------

const when = (date?: string) => esc(date ?? "");

function noteRow(n: Doc): string {
  return `<li><span class="when">${when(n.date)}</span><span class="kind">${esc(n.kind ?? "")}</span><a href="/notes/${n.slug}">${esc(n.title)}</a></li>`;
}

export function notesIndex(notes: Doc[]): Page {
  const body = `<div class="wrap"><header class="pagehead"><h1>Notes</h1><p class="lede">Research, releases and what we've measured on real cells. Also as a <a href="/notes.xml">feed</a>.</p></header><section class="section">${notes.length ? `<ul class="rows">${notes.map((n) => noteRow(n).replace("</li>", `<p>${esc(n.description)}</p></li>`)).join("")}</ul>` : `<p class="empty">No notes yet. New ones appear here and in the feed.</p>`}</section></div>`;
  const markdown = `# Notes

Research, releases and what we've measured on real cells. Feed: ${SITE_URL}/notes.xml

${notes.map((n) => `- ${n.date} · ${n.kind} · [${n.title}](${SITE_URL}/notes/${n.slug}.md): ${n.description}`).join("\n")}
`;
  return { path: "/notes", title: "Notes", description: "Research, releases and payback notes from Seventh Axis, the makers of Kata.", section: "notes", body, markdown };
}

export function notePage(note: Doc): Page {
  const body = `<div class="wrap"><div style="padding:40px 0 72px"><p class="meta" style="margin-bottom:16px"><a href="/notes">Notes</a><span class="num">${when(note.date)}</span><span>${esc(note.kind ?? "")}</span></p><article class="prose">${note.html}</article></div></div>`;
  return {
    path: `/notes/${note.slug}`,
    title: note.title,
    description: note.description,
    section: "notes",
    body,
    markdown: `${note.markdown}\n---\n\nPublished ${note.date} by Seventh Axis. ${SITE_URL}/notes/${note.slug}\n`,
    updated: note.date,
    jsonLd: [{ "@context": "https://schema.org", "@type": "BlogPosting", headline: note.title, description: note.description, datePublished: note.date, author: { "@id": `${SITE_URL}/#organization` }, publisher: { "@id": `${SITE_URL}/#organization` }, url: `${SITE_URL}/notes/${note.slug}`, image: `${SITE_URL}/og.png` }],
  };
}

// ---------- Not found ----------

export function notFound(): Page {
  return {
    path: "/404",
    title: "Page not found",
    description: "There's nothing at this address on the Seventh Axis website.",
    section: "none",
    noindex: true,
    body: `<div class="wrap"><header class="pagehead" style="padding-bottom:96px"><h1>Page not found</h1><p class="lede">There's nothing at this address. Try the <a href="/">home page</a>, the <a href="/docs">docs</a> or the <a href="/notes">notes</a>.</p></header></div>`,
    markdown: `# Page not found\n\nThere's nothing at this address. Start at ${SITE_URL}/ or ${SITE_URL}/llms.txt.\n`,
  };
}
