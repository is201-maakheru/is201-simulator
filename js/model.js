/* ================================================================
   THE MODEL: single source of truth for the whole website.

   Page 2 (Simulator) and Page 3 (How the Model Works) both read
   this file, so the numbers on both pages always match.

   HOW TO EDIT (no coding skill needed, just keep the commas):
   - Text in [square brackets] shows up highlighted in yellow on
     the site. That means "still a placeholder, replace me".
   - Every number in "effects" is HYPOTHETICAL until your group
     justifies it on Page 3 (field: rule.weight).
   - Effect keys (equity, accountability, ...) must match an
     indicator "id" below. Typos are reported in the browser
     console (right-click > Inspect > Console).

   EVERYTHING BELOW IS AN EXAMPLE built from Pao's topic-form
   draft ("The AI Registrar", angle C). Replace it with the final
   topic. Keep the structure.
   ================================================================ */

const MODEL = {
  baseline: 50, // every indicator starts here
  min: 0,
  max: 100,

  /* ---------- CONSEQUENCE INDICATORS (need 5+) ----------
     Must cover: Equity and Social Justice, Technology Governance,
     Computing and Sustainability. Higher score = better outcome. */
  indicators: [
    {
      id: "equity",
      short: "Equity",
      name: "Fair treatment of irregular records",
      area: "Equity and social justice",
      higherMeans: "Students with non-standard records (transferees, returning and working students) get decisions as accurate and timely as everyone else."
    },
    {
      id: "accountability",
      short: "Accountability",
      name: "Accountability and contestability",
      area: "Technology governance",
      higherMeans: "A named person answers for each decision, and students can challenge it."
    },
    {
      id: "sustainability",
      short: "Sustainability",
      name: "Energy and carbon footprint",
      area: "Computing and sustainability",
      higherMeans: "Less computing energy used per semester (higher is greener)."
    },
    {
      id: "privacy",
      short: "Privacy",
      name: "Student data privacy",
      area: "Privacy and data rights",
      higherMeans: "Student records stay under university control and are kept only as long as needed."
    },
    {
      id: "speed",
      short: "Speed",
      name: "Service speed",
      area: "Efficiency",
      higherMeans: "Holds, clearances, and eligibility checks are resolved faster."
    }
  ],

  /* ---------- DECISION VARIABLES (need 5+, each 2+ options) ----------
     Each option has:
       effects  : points added to indicators (main rule)
       why      : one sentence shown under "Why the scores changed"
       gains    : who benefits and how
       loses    : who pays and how
     Each variable has a "rule" block shown on Page 3. */
  variables: [
    {
      id: "autonomy",
      code: "V1",
      name: "AI decision autonomy",
      question: "How much may the AI decide on its own about enrollment holds, clearances, and graduation eligibility?",
      defaultOption: "draft",
      options: [
        {
          id: "auto",
          label: "AI decides automatically",
          effects: { speed: 30, accountability: -20, equity: -10, sustainability: -10 },
          why: "The AI issues holds and clearances with no human sign-off, so decisions are fast but nobody checks them before they reach students.",
          gains: [
            { who: "Registrar office", text: "clears its backlog quickly." },
            { who: "Students with regular records", text: "get decisions in minutes." }
          ],
          loses: [
            { who: "Non-traditional students", text: "errors on irregular records are applied before anyone looks." },
            { who: "Faculty and advisers", text: "are cut out of decisions they used to check." }
          ]
        },
        {
          id: "draft",
          label: "AI drafts, staff verify and sign",
          effects: { speed: 15, accountability: 5, sustainability: -5 },
          why: "The AI prepares each decision and registrar staff verify and sign it, so a named person stays accountable.",
          gains: [
            { who: "Students", text: "get faster service and still have a human check." },
            { who: "Registrar staff", text: "keep the final say." }
          ],
          loses: [
            { who: "Faculty and advisers", text: "risk becoming “rubber stamps” if they sign AI drafts without reading them." }
          ]
        },
        {
          id: "manual",
          label: "No AI, staff decide manually",
          effects: { speed: -15, accountability: 10, equity: 5, sustainability: 10 },
          why: "Staff decide every case by hand, as before. Human judgment stays, but queues grow.",
          gains: [
            { who: "Non-traditional students", text: "a person reads the context of their record." },
            { who: "Environment", text: "no AI computing is used." }
          ],
          loses: [
            { who: "All students", text: "wait longer for holds and clearances." },
            { who: "Registrar staff", text: "carry the full workload." }
          ]
        }
      ],
      rule: {
        what: "More AI autonomy makes service faster but removes the human check, so accountability and fairness drop and computing use rises.",
        evidence: "Example: RA 10173 (Data Privacy Act of 2012), Sec. 16(c)(6): students have a right to information on automated processes when these are the sole basis of a decision that significantly affects them. [Add a second source on automation speed or error rates.]",
        weight: "[Explain why “AI decides automatically” gets +30 speed and −20 accountability. Example method: rank effects as small (5), medium (10–15), or large (20–30) and give the evidence for each rank.]",
        concepts: "Human oversight (Topic 5: Human Oversight and Determination); professional responsibility; consequentialism (speed weighed against harm from errors).",
        assumption: "[Write the assumption, e.g., “Assumes AI drafts are mostly accurate for regular records.”]"
      }
    },

    {
      id: "irregular",
      code: "V2",
      name: "Handling of irregular records",
      question: "What happens to records that don't follow the usual path (transferees, shiftees, returning and working students)?",
      defaultOption: "flag",
      options: [
        {
          id: "same",
          label: "Same automated process for all",
          effects: { equity: -10, speed: 5 },
          why: "Every record goes through the same automated path, including records that don't fit the usual pattern.",
          gains: [
            { who: "Registrar office", text: "runs one simple process." }
          ],
          loses: [
            { who: "Transferees, returning and working students", text: "their records may be misread as incomplete." }
          ]
        },
        {
          id: "flag",
          label: "AI flags them for human review",
          effects: { equity: 5, accountability: 5, speed: -5 },
          why: "The AI spots records that don't follow the standard path and sends them to a person.",
          gains: [
            { who: "Non-traditional students", text: "a person sees the context of their record." }
          ],
          loses: [
            { who: "Registrar staff", text: "handle an extra review queue." }
          ]
        },
        {
          id: "staff",
          label: "Staff handle them fully",
          effects: { equity: 10, speed: -10 },
          why: "Irregular records skip the AI entirely and go straight to staff.",
          gains: [
            { who: "Non-traditional students", text: "get a full human evaluation." }
          ],
          loses: [
            { who: "Non-traditional students", text: "wait longer than classmates with regular records." },
            { who: "Registrar staff", text: "carry a heavier workload." }
          ]
        }
      ],
      rule: {
        what: "Routing irregular records to people protects students whose records don't fit the pattern, at the cost of speed.",
        evidence: "[GAP: no equity source yet. Find evidence that automated systems handle non-standard cases worse, e.g., research on algorithmic bias against atypical records, or the equity and inclusion sections of UNESCO (2023).]",
        weight: "[Explain why the equity effects are −10 / +5 / +10.]",
        concepts: "Fairness and non-discrimination; equity and social justice.",
        assumption: "Assumes irregular records are more error-prone for the AI. [This came from the topic form (Q6) and needs evidence before the group relies on it.]"
      }
    },

    {
      id: "appeals",
      code: "V3",
      name: "Student appeals",
      question: "How can a student challenge a decision they think is wrong?",
      defaultOption: "human",
      options: [
        {
          id: "none",
          label: "No formal appeal",
          effects: { accountability: -20, equity: -5, speed: 5 },
          why: "Students cannot challenge a decision, so mistakes stay.",
          gains: [
            { who: "Registrar office", text: "has no appeals to process." }
          ],
          loses: [
            { who: "All students", text: "have no due process when a decision is wrong." }
          ]
        },
        {
          id: "autoreview",
          label: "Automated re-evaluation only",
          effects: { accountability: -5, sustainability: -5, speed: 5 },
          why: "A student can ask for a re-run, but the same AI checks the same record again.",
          gains: [
            { who: "Registrar office", text: "handles appeals with no extra staff." }
          ],
          loses: [
            { who: "Students", text: "the same error can simply be repeated." },
            { who: "Environment", text: "every appeal is another model run." }
          ]
        },
        {
          id: "human",
          label: "Human review within 5 working days",
          effects: { accountability: 15, equity: 5, speed: -10 },
          why: "A registrar staff member reviews any appealed decision within 5 working days.",
          gains: [
            { who: "Students", text: "their right to dispute errors becomes real." },
            { who: "Data Protection Officer", text: "can show compliance with the right to dispute errors." }
          ],
          loses: [
            { who: "Registrar staff", text: "take on appeal reviews." },
            { who: "Students who appeal", text: "may wait up to 5 working days." }
          ]
        }
      ],
      rule: {
        what: "A real human appeal restores accountability and catches errors, but slows service.",
        evidence: "Example: RA 10173, Sec. 16(d): data subjects may dispute inaccuracy or error in their personal data and have it corrected. [Add a second source, e.g., the human-agency section of UNESCO (2023); find the exact page before citing.]",
        weight: "[Explain why “No formal appeal” is −20 accountability.]",
        concepts: "Rights and duty-based ethics (due process); transparency and explainability (Topic 5); human oversight.",
        assumption: "[e.g., “Assumes staff actually have time to review appeals within 5 days.”]"
      }
    },

    {
      id: "privacy",
      code: "V4",
      name: "Student record privacy",
      question: "Where are student records processed, and how long are they kept?",
      defaultOption: "zdr",
      options: [
        {
          id: "vendor",
          label: "Cloud vendor may keep and train on data",
          effects: { privacy: -25, speed: 10 },
          why: "Records go to a cloud AI vendor that may keep them and use them to train its models.",
          gains: [
            { who: "University administration", text: "gets the cheapest, fastest setup." }
          ],
          loses: [
            { who: "Students", text: "lose control over their records." },
            { who: "Data Protection Officer", text: "carries legal risk under RA 10173." }
          ]
        },
        {
          id: "zdr",
          label: "Zero-data-retention contract",
          effects: { privacy: 10 },
          why: "The vendor must delete data right after use and may not train on it.",
          gains: [
            { who: "Students", text: "their records are not reused." },
            { who: "Data Protection Officer", text: "has a clear contractual safeguard." }
          ],
          loses: [
            { who: "University administration", text: "pays more and must trust the vendor's word." }
          ]
        },
        {
          id: "onprem",
          label: "On-campus model, 30-day auto-delete",
          effects: { privacy: 20, accountability: 5, speed: -5, sustainability: -5 },
          why: "The university runs its own model on campus servers and deletes data after 30 days.",
          gains: [
            { who: "Students and the DPO", text: "data never leaves the university." }
          ],
          loses: [
            { who: "University IT", text: "must buy and maintain servers." },
            { who: "Environment", text: "small campus servers may use energy less efficiently than large data centers." }
          ]
        }
      ],
      rule: {
        what: "Keeping data in-house and deleting it sooner protects privacy, but costs speed and some efficiency.",
        evidence: "Example: RA 10173 (Data Privacy Act of 2012), general data privacy principles (transparency, legitimate purpose, proportionality); Topic 6, Privacy by design. [Add the exact section numbers.]",
        weight: "[Explain why vendor training is −25 privacy.]",
        concepts: "Privacy and data protection; privacy by design (Topic 6).",
        assumption: "[Campus servers less energy-efficient than cloud data centers: needs a source or label it as an assumption.]"
      }
    },

    {
      id: "compute",
      code: "V5",
      name: "Compute and sustainability",
      question: "How much computing power may the system use?",
      defaultOption: "tiered",
      options: [
        {
          id: "large",
          label: "One large model, no limit",
          effects: { sustainability: -25, speed: 10 },
          why: "One big general-purpose model answers every request, however simple.",
          gains: [
            { who: "Students", text: "get the most capable answers every time." }
          ],
          loses: [
            { who: "Environment and local community", text: "carry the highest energy and carbon cost." }
          ]
        },
        {
          id: "tiered",
          label: "Tiered routing (small model first)",
          effects: { sustainability: 10, speed: 5 },
          why: "A small model handles routine requests; only complex cases go to the large model.",
          gains: [
            { who: "Environment", text: "routine requests use far less energy." }
          ],
          loses: [
            { who: "University IT", text: "must build and maintain the routing." }
          ]
        },
        {
          id: "caps",
          label: "Semester caps, green hosting",
          effects: { sustainability: 25, speed: -5 },
          why: "Each semester has a fixed compute budget on renewable-powered hosting. When the budget runs low, requests wait.",
          gains: [
            { who: "Environment and local community", text: "the lowest footprint." }
          ],
          loses: [
            { who: "Students", text: "requests slow down late in the semester." }
          ]
        }
      ],
      rule: {
        what: "Limiting or routing compute lowers the energy footprint, with some cost to speed.",
        evidence: "Example: Luccioni, Jernite, & Strubell (2024): general-purpose generative models use orders of magnitude more energy than task-specific models for the same task, which supports tiered routing.",
        weight: "[Explain why the sustainability effects are −25 / +10 / +25.]",
        concepts: "Computing and sustainability; consequentialism.",
        assumption: "[e.g., “Assumes green hosting actually runs on renewable power.”]"
      }
    }
  ],

  /* ---------- INTERACTIONS (need 4+, each a DIFFERENT pair) ----------
     An interaction adds extra points only when ALL "when" conditions
     match. Use variable ids and option ids from above.
     These 4 are UNVERIFIED IDEAS from the topic-form notes. Each
     needs evidence or ethical reasoning before you keep it. */
  interactions: [
    {
      id: "X1",
      when: { autonomy: "auto", appeals: "none" },
      effects: { accountability: -15, equity: -5 },
      why: "When the AI decides alone and students can't appeal, nobody ever catches an AI error.",
      rule: {
        evidence: "[Source or reasoning: why does an appeal matter MORE when the AI decides alone?]",
        weight: "[Why −15 and −5?]",
        concepts: "Human oversight; due process (rights-based ethics).",
        assumption: "[...]"
      }
    },
    {
      id: "X2",
      when: { autonomy: "auto", irregular: "same" },
      effects: { equity: -15 },
      why: "Irregular records go straight into automated decisions with no flag and no human check, so misreads become final holds.",
      rule: {
        evidence: "[Source or reasoning: why is flagging only important when the AI decides on its own?]",
        weight: "[Why −15?]",
        concepts: "Fairness and non-discrimination; human oversight.",
        assumption: "[...]"
      }
    },
    {
      id: "X3",
      when: { irregular: "same", appeals: "autoreview" },
      effects: { equity: -10 },
      why: "Automated re-evaluation reruns the same process on the same irregular record, so it tends to repeat the mistake.",
      rule: {
        evidence: "[Source or reasoning.]",
        weight: "[Why −10?]",
        concepts: "Fairness; transparency and explainability (Topic 5).",
        assumption: "[...]"
      }
    },
    {
      id: "X4",
      when: { autonomy: "auto", compute: "large" },
      effects: { sustainability: -10 },
      why: "Full automation sends every case through the large model, so energy use climbs fastest in this combination.",
      rule: {
        evidence: "[Source, e.g., Luccioni et al. (2024) on energy per request × number of requests.]",
        weight: "[Why −10?]",
        concepts: "Computing and sustainability.",
        assumption: "[...]"
      }
    }
  ],

  /* ---------- EXAMPLE SETUPS (buttons on the Simulator) ----------
     Handy for the video demo: "contrasting decisions". */
  presets: [
    { name: "Speed first", choices: { autonomy: "auto", irregular: "same", appeals: "none", privacy: "vendor", compute: "large" } },
    { name: "Human in the loop", choices: { autonomy: "draft", irregular: "flag", appeals: "human", privacy: "zdr", compute: "tiered" } },
    { name: "Maximum caution", choices: { autonomy: "manual", irregular: "staff", appeals: "human", privacy: "onprem", compute: "caps" } }
  ]
};

/* ---------- ENGINE (shared by Page 2 and Page 3; no need to edit) ---------- */
const Engine = {
  matches(when, state) {
    return Object.entries(when).every(([v, opt]) =>
      Array.isArray(opt) ? opt.includes(state[v]) : state[v] === opt
    );
  },

  defaultState() {
    const s = {};
    MODEL.variables.forEach(v => (s[v.id] = v.defaultOption || v.options[0].id));
    return s;
  },

  option(variableId, optionId) {
    const v = MODEL.variables.find(x => x.id === variableId);
    return v && v.options.find(o => o.id === optionId);
  },

  // Returns { scores, parts, active }.
  // parts[indicatorId] = list of { src, label, d } that explain the score.
  compute(state) {
    const scores = {}, parts = {};
    MODEL.indicators.forEach(i => { scores[i.id] = MODEL.baseline; parts[i.id] = []; });

    const add = (effects, src, label) => {
      Object.entries(effects || {}).forEach(([k, d]) => {
        if (!(k in scores)) { console.warn(`model.js: "${k}" in ${src} is not an indicator id`); return; }
        scores[k] += d;
        parts[k].push({ src, label, d });
      });
    };

    MODEL.variables.forEach(v => {
      const o = v.options.find(x => x.id === state[v.id]);
      if (o) add(o.effects, v.code, o.label);
    });

    const active = MODEL.interactions.filter(x => Engine.matches(x.when, state));
    active.forEach(x => add(x.effects, x.id, "interaction"));

    Object.keys(scores).forEach(k => {
      scores[k] = Math.max(MODEL.min, Math.min(MODEL.max, scores[k]));
    });
    return { scores, parts, active };
  },

  // Self-check for the team: open the console to see problems.
  validate() {
    const ids = new Set(MODEL.indicators.map(i => i.id));
    const problems = [];
    if (MODEL.variables.length < 5) problems.push("Need 5+ decision variables.");
    if (MODEL.indicators.length < 5) problems.push("Need 5+ indicators.");
    if (MODEL.interactions.length < 4) problems.push("Need 4+ interactions.");
    const pairs = new Set();
    MODEL.interactions.forEach(x => {
      const key = Object.keys(x.when).sort().join("+");
      if (pairs.has(key)) problems.push(`${x.id} reuses the pair ${key}; each interaction needs a different pair.`);
      pairs.add(key);
      Object.keys(x.effects).forEach(k => { if (!ids.has(k)) problems.push(`${x.id}: unknown indicator "${k}"`); });
    });
    MODEL.variables.forEach(v => {
      if (v.options.length < 2) problems.push(`${v.code} needs 2+ options.`);
      v.options.forEach(o => Object.keys(o.effects || {}).forEach(k => {
        if (!ids.has(k)) problems.push(`${v.code} / ${o.id}: unknown indicator "${k}"`);
      }));
    });
    problems.length ? console.warn("Model check:\n- " + problems.join("\n- ")) : console.info("Model check: OK");
    return problems;
  }
};

/* Turns "[text]" into a yellow placeholder highlight; escapes HTML. */
function fmt(text) {
  const esc = String(text ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  return esc.replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');
}

/* Signed number with a real minus sign: +30, −20 */
function signed(n) {
  return n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : "0";
}
