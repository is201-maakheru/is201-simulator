{
  const D = window.WGG_DATA, M = window.WGG;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const IND = D.indicators;
  const lab = Object.fromEntries(IND.map(i => [i.key, i.label]));
  const short = { Accuracy: "Acc", Fairness: "Fair", Procedural: "Proc", Accountability: "Acct", Privacy: "Priv", Workload: "Work", Environment: "Env" };
  const sign = v => (v > 0 ? "+" : v < 0 ? "−" : "±") + Math.abs(v);
  const cls = v => (v > 0 ? "pos" : v < 0 ? "neg" : "");
  const lc = s => s.toLowerCase().replace(/\bai\b/g, "AI");
  // Link to an interaction rule's card on the model page (rules.js opens the card from the hash)
  const ruleHref = id => "model.html#rule-" + encodeURIComponent(id.toLowerCase());
  // Wording that depends on other choices (the rule and its weights are unchanged)
  const whyText = (d, o, st) => {
    const ai = st["AI involvement"];
    if (d === "Verification" && o.name === "None" && ai === "AI suggests, instructor decides") return "No one checks AI-influenced grades beyond the instructor's own decision: it saves time, but errors the instructor misses go uncaught.";
    if (ai === M.FB) {
      if (d === "Transparency" && o.name === "Full explanation") return "Students see how AI drafted their feedback and the rubric basis for their instructor-set grade: strong procedural fairness, but explanations take time.";
      if (d === "Transparency" && o.name === "Disclose AI use") return "Students are told AI drafted their feedback, but not how: they can ask questions, and instructors spend some time answering them.";
      if (d === "Transparency" && o.name === "No disclosure") return "Students are not told AI drafted their feedback: it saves explanation time, but they cannot judge where the comments came from.";
      if (d === "Data route" && o.name.startsWith("Pseudonymized")) return "Names and student numbers are replaced with codes before AI sees the work, and the university keeps a secure key: stronger privacy protection at an administrative cost.";
    }
    return o.why;
  };

  // Stakeholders and the indicators they care about most (fixed mapping, not AI-written)
  const STAKE = [
    { who: "Instructors and teaching assistants", keys: ["Workload"] },
    { who: "Students", keys: ["Accuracy", "Procedural"] },
    { who: "Multilingual and non-standard-English writers", keys: ["Fairness"] },
    { who: "University administration", keys: ["Accountability"] },
    { who: "Students, as data subjects", keys: ["Privacy"] },
    { who: "The environment and local communities", keys: ["Environment"] }
  ];

  const start = JSON.parse(JSON.stringify(D.presets["Assisted-review configuration"]));
  let state = start;
  try { const saved = JSON.parse(localStorage.getItem("wgg-policy") || "null"); if (saved && D.decisions.every(d => d.options.some(o => o.name === saved[d.name]))) state = saved; } catch (e) {}

  // Interaction aura: an option glows when picking it would set off an interaction rule with the
  // current choices; a chosen option is ringed while it is part of a rule that is firing now.
  const IRX = Object.fromEntries(D.interactions.map(x => [x.id, x]));
  const pairOf = id => IRX[id].pair.split(" × ");
  const dir = ids => { const v = ids.flatMap(id => Object.values(IRX[id].effects)); return v.every(n => n > 0) ? "up" : v.every(n => n < 0) ? "down" : "mixed"; };
  const glyph = { up: "+", down: "−", mixed: "±" };
  const sayIR = id => { const x = IRX[id]; return `${x.id}, ${lc(x.short)} (${Object.entries(x.effects).map(([k, v]) => lab[k] + " " + sign(v)).join(", ")})`; };

  const form = document.getElementById("decisions");
  form.innerHTML = `<p class="auranote"><i class="sw sw-aura" aria-hidden="true"></i>A glowing option would set off an interaction rule with your current choices (+ raises scores, − lowers them). <i class="sw sw-ring" aria-hidden="true"></i>A ringed choice is part of a rule that is active now.</p>` +
    D.decisions.map((d, i) => `
    <fieldset id="f${i}"><legend>${esc(d.name)}</legend>
      <p class="about">${esc(d.about)}</p>
      <p class="note" id="n${i}"></p>
      <div class="opts">${d.options.map((o, j) => `
        <label><input type="radio" name="d${i}" id="d${i}o${j}" value="${esc(o.name)}"><span>${esc(o.name)}</span><i class="irt" aria-hidden="true"></i><small class="vh"></small></label>`).join("")}
      </div>
    </fieldset>`).join("");

  // Example policies. render() marks the one that matches the current choices as pressed.
  document.getElementById("presets").innerHTML = Object.keys(D.presets).map(n => `<button type="button" data-p="${esc(n)}" aria-pressed="false"><i class="pk" aria-hidden="true"></i>${esc(n)}</button>`).join("");
  document.getElementById("presets").addEventListener("click", e => {
    const b = e.target.closest("button[data-p]"); if (!b) return;
    state = JSON.parse(JSON.stringify(D.presets[b.dataset.p])); render();
  });
  form.addEventListener("change", e => {
    const i = +e.target.name.slice(1); state[D.decisions[i].name] = e.target.value; render();
  });

  document.getElementById("scores").innerHTML = IND.map(i => `
    <div class="score" id="s-${i.key}">
      <div class="nm">${esc(i.label)}</div>
      <div class="val">50</div>
      <div class="ar">${esc(i.area)} · <span class="delta"></span></div>
      <div class="bar"><i style="width:50%"></i><b style="left:50%"></b></div>
      <div class="pinv"></div>
    </div>`).join("");

  // Pin a setup to compare: keeps a snapshot of one policy's scores beside the current one
  let pinned = null;
  // The example policy the current choices match, if any. Choices that do not apply are ignored,
  // because settings that differ only in those are the same policy.
  const matchPreset = st => Object.keys(D.presets).find(n => D.decisions.every(d => !M.isActive(d.name, st) || D.presets[n][d.name] === st[d.name]));
  const presetName = st => matchPreset(st) || "your custom setup";
  document.getElementById("pin").addEventListener("click", () => {
    pinned = { name: presetName(state), scores: M.score(state).scores };
    document.getElementById("unpin").hidden = false; render();
  });
  document.getElementById("unpin").addEventListener("click", () => {
    pinned = null; document.getElementById("unpin").hidden = true; render();
  });

  function render() {
    try { localStorage.setItem("wgg-policy", JSON.stringify(state)); } catch (e) {}
    const r = M.score(state), b = M.baseline(state);
    const human = state["AI involvement"] === M.HUMAN;
    const firing = new Set(r.fired);

    // The matching example stays pressed; changing any option that applies clears it
    const cur = matchPreset(state);
    document.querySelectorAll("#presets button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.p === cur)));

    D.decisions.forEach((d, i) => {
      const on = M.isActive(d.name, state), fs = document.getElementById("f" + i);
      fs.classList.toggle("off", !on);
      document.getElementById("n" + i).textContent = on ? "" : (human ? "Not used: no AI is involved, so this decision does not apply." : "Not used: under AI feedback only there is no AI grade to check or appeal.");
      d.options.forEach((o, j) => {
        const el = document.getElementById(`d${i}o${j}`), picked = state[d.name] === o.name;
        el.checked = picked; el.disabled = !on;
        // Aura: rules this option would newly set off, or (if chosen) the firing rules it belongs to
        const ids = !on ? [] : picked
          ? r.fired.filter(id => pairOf(id).includes(d.name))
          : M.score(Object.assign({}, state, { [d.name]: o.name })).fired.filter(id => !firing.has(id));
        const mode = ids.length ? (picked ? "inix" : "aura") : "";
        const lb = el.parentElement, t = lb.querySelector(".irt");
        lb.classList.toggle("aura", mode === "aura");
        lb.classList.toggle("inix", mode === "inix");
        t.textContent = mode ? glyph[dir(ids)] : "";
        t.dataset.d = mode ? dir(ids) : "";
        const say = mode === "aura" ? `Picking this also sets off interaction ${ids.map(sayIR).join("; and ")}.`
          : mode === "inix" ? `Part of interaction ${ids.map(sayIR).join("; and ")}, which is active now.` : "";
        lb.querySelector(".vh").textContent = say ? " " + say : "";
        if (say) lb.title = say; else lb.removeAttribute("title");
      });
    });

    const pb = document.getElementById("pinbox");
    if (pinned) {
      const diffs = IND.map(i => [i, r.scores[i.key] - pinned.scores[i.key]]).filter(x => x[1] !== 0).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])).slice(0, 3);
      pb.hidden = false;
      pb.innerHTML = `<strong>Pinned: ${esc(pinned.name)}.</strong> ` + (diffs.length
        ? `Compared with it, the current setup's biggest differences are: ${diffs.map(([i, d]) => `${esc(lc(i.label))} ${pinned.scores[i.key]} → ${r.scores[i.key]} (<span class="${cls(d)}">${sign(d)}</span>)`).join("; ")}.`
        : "The current setup scores the same on every indicator.");
    } else pb.hidden = true;
    IND.forEach(i => {
      const el = document.getElementById("s-" + i.key), v = r.scores[i.key], bv = b.scores[i.key], dv = v - bv;
      el.querySelector(".pinv").innerHTML = pinned ? `Pinned: ${pinned.scores[i.key]} · now ${v} (<span class="${cls(v - pinned.scores[i.key])}">${sign(v - pinned.scores[i.key])}</span>)` : "";
      el.querySelector(".val").textContent = v;
      el.classList.toggle("low", v < 35);
      el.querySelector(".bar i").style.width = v + "%";
      el.querySelector(".bar b").style.left = "calc(" + bv + "% - 1px)";
      const de = el.querySelector(".delta");
      de.textContent = human ? "no-AI baseline" : (dv === 0 ? "same as without AI" : sign(dv) + " vs without AI");
      de.className = "delta " + (human ? "" : cls(dv));
    });

    document.getElementById("mini").innerHTML = IND.map(i => `<span class="${r.scores[i.key] < 35 ? "low" : ""}"><small>${short[i.key]}</small>${r.scores[i.key]}</span>`).join("");
    // What drove these scores: one fixed sentence per active choice, then each interaction that fired
    const why = [];
    D.decisions.forEach(d => {
      if (!M.isActive(d.name, state)) return;
      const o = d.options.find(x => x.name === state[d.name]);
      why.push(`<li><strong>${esc(d.name)}: ${esc(o.name)}.</strong> ${esc(whyText(d.name, o, state))}</li>`);
    });
    D.interactions.filter(x => r.fired.includes(x.id)).forEach(x => {
      why.push(`<li><span class="ix"><a href="${ruleHref(x.id)}">Interaction ${esc(x.id)}: ${esc(x.short)}</a>.</span> ${esc(x.why)} (${Object.entries(x.effects).map(([k, v]) => esc(lab[k]) + " " + sign(v)).join(", ")})</li>`);
    });
    if (!r.fired.length) why.push(`<li>No interaction rules fired for this combination of choices.</li>`);
    document.getElementById("why").innerHTML = why.join("");

    // Who gains and who loses
    const who = document.getElementById("who");
    if (human) {
      who.innerHTML = `<li>This is the no-AI baseline: instructors grade everything, so nobody gains or loses relative to it. Choose an AI option to see how the policy shifts benefits and burdens.</li>` +
        STAKE.map(s => `<li><strong>${esc(s.who)}:</strong> ${s.keys.map(k => esc(lab[k]) + " " + r.scores[k]).join(", ")}.</li>`).join("");
    } else {
      who.innerHTML = STAKE.map(s => {
        const parts = s.keys.map(k => {
          const dv = r.scores[k] - b.scores[k];
          const verb = dv >= 10 ? "gain on" : dv <= -10 ? "lose on" : "little change on";
          return `${verb} ${esc(lc(lab[k]))} (<span class="${cls(dv)}">${sign(dv)}</span>)`;
        });
        return `<li><strong>${esc(s.who)}:</strong> ${parts.join("; ")}.</li>`;
      }).join("");
    }

    // What this policy gives up: lead with the comparison against the same policy without AI,
    // then name the choice that pulls the lowest score down and what that choice is buying
    const vals = IND.map(i => [i.key, r.scores[i.key]]);
    const lo = vals.reduce((a, c) => c[1] < a[1] ? c : a);
    let t = "";
    if (!human) {
      const ds = IND.map(i => [i.key, r.scores[i.key] - b.scores[i.key]]);
      const g = ds.reduce((a, c) => c[1] > a[1] ? c : a), l = ds.reduce((a, c) => c[1] < a[1] ? c : a);
      if (g[1] > 0 && l[1] < 0) t = `Against grading the same way without AI, this policy gains most in ${esc(lc(lab[g[0]]))} (${sign(g[1])}) and gives up most in ${esc(lc(lab[l[0]]))} (${sign(l[1])}). `;
      else if (l[1] < 0) t = `Against grading the same way without AI, this policy gains nothing and gives up most in ${esc(lc(lab[l[0]]))} (${sign(l[1])}). `;
      else if (g[1] > 0) t = `Against grading the same way without AI, this policy gains most in ${esc(lc(lab[g[0]]))} (${sign(g[1])}) and gives up nothing under these weights. `;
      else t = "This policy scores the same as grading the same way without AI. ";
    } else {
      t = "With no AI, instructors keep every grading decision. ";
    }
    const drag = r.steps.filter(st => (st.effects[lo[0]] || 0) < 0).sort((a, c) => a.effects[lo[0]] - c.effects[lo[0]])[0];
    t += `Its lowest score is ${esc(lc(lab[lo[0]]))} (${lo[1]}${lo[0] === "Workload" ? "; a low workload score means a heavy staff burden" : ""})`;
    if (drag) {
      const name = drag.kind === "interaction" ? `interaction ${esc(drag.decision)} (${esc(lc(drag.label))})` : `the choice "${esc(drag.label)}"`;
      t += `, pulled down most by ${name} (${sign(drag.effects[lo[0]])})`;
      const buys = Object.entries(drag.effects).filter(([, v]) => v > 0).sort((a, c) => c[1] - a[1])[0];
      t += buys ? `. That same choice adds ${sign(buys[1])} to ${esc(lc(lab[buys[0]]))}, so improving one means giving up some of the other.` : ".";
    } else t += ".";
    document.getElementById("trade").innerHTML = t;

    // Rules behind the numbers
    const head = `<thead><tr><th>Rule</th>${IND.map(i => `<th class="num">${short[i.key]}</th>`).join("")}</tr></thead>`;
    const row = (name, e) => `<tr><td>${name}</td>${IND.map(i => { const v = e[i.key] || 0; return `<td class="num ${cls(v)}">${v ? sign(v) : ""}</td>`; }).join("")}</tr>`;
    const startRow = `<tr><td>Start</td>${IND.map(() => `<td class="num">50</td>`).join("")}</tr>`;
    const body = r.steps.map(s => row(s.kind === "interaction" ? `<span class="ix"><a href="${ruleHref(s.decision)}">${esc(s.decision)}</a></span> ${esc(s.label)}` : `${esc(s.decision)}: ${esc(s.label)}`, s.effects)).join("");
    const total = `<tr><th>Score (capped 0–100)</th>${IND.map(i => `<th class="num">${r.scores[i.key]}</th>`).join("")}</tr>`;
    document.getElementById("calc").innerHTML = head + "<tbody>" + startRow + body + total + "</tbody>";
  }
  render();
}
