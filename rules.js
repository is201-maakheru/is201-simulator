{
  const D = window.WGG_DATA, M = window.WGG;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lab = Object.fromEntries(D.indicators.map(i => [i.key, i.label]));
  const sign = v => (v > 0 ? "+" : "−") + Math.abs(v);
  const fx = e => Object.entries(e).map(([k, v]) => `<span class="${v > 0 ? "pos" : "neg"}">${esc(lab[k])} ${sign(v)}</span>`).join(", ");
  const tag = t => `<span class="tag ${t === "Sourced" ? "t-src" : t === "Mixed" ? "t-mix" : "t-rsn"}">${esc(t)}</span>`;
  // Course-concept codes ("DR (…) · PJ · ACM 2.5") link to their row in section 6
  const concepts = s => s.split(" · ").map(seg => {
    const code = seg.split(/[ (]/)[0];
    return D.concepts[code]
      ? `<a class="ccode" href="#concept-${esc(code)}" title="${esc(D.concepts[code])}">${esc(code)}</a>${esc(seg.slice(code.length))}`
      : esc(seg);
  }).join(" · ");
  // Each card sits in a slot that stays closed until its chip is selected.
  // hidden="until-found" keeps closed cards searchable with the browser's Find.
  const card = (title, ifText, r, id) => `
    <div class="rslot" id="${id}" hidden="until-found"><article class="rule">
      <h4>${title} ${tag(r.tag)}</h4>
      <dl>
        <dt>IF</dt><dd>${ifText}</dd>
        <dt>THEN</dt><dd>${fx(r.effects)}</dd>
        <dt>BECAUSE</dt><dd>${esc(r.because)}</dd>
        <dt>Evidence</dt><dd>${esc(r.evidence)}</dd>
        <dt>How the weight was set</dt><dd>${esc(r.weight)}</dd>
        <dt>Course concepts</dt><dd>${concepts(r.concepts)}</dd>
        <dt>Assumption</dt><dd>${esc(r.assumption)}</dd>
      </dl>
    </article></div>`;

  // A row of chips (one per rule) above the cards; one card opens at a time.
  const picker = (label, items) => `
    <div class="rpick">
      <div class="rchips" role="group" aria-label="${esc(label)}">${items.map(it =>
        `<button type="button" class="rchip" aria-expanded="false" aria-controls="${it.id}">${it.chip}</button>`).join("")}</div>
      <div class="rpanels">${items.map(it => it.card).join("")}</div>
    </div>`;
  const tools = (hint, n) => `<p class="rtools"><span>${hint}</span> <button type="button" class="rall" aria-pressed="false" data-n="${n}">Show all ${n} cards</button></p>`;
  const nOpts = D.decisions.reduce((t, d) => t + d.options.length, 0);

  document.getElementById("ruleslist").innerHTML = tools("Select an option to open its rule card; select it again to close it.", nOpts) + D.decisions.map((d, i) => `
    <h3>${esc(d.name)} <span style="font-weight:400;font-size:15px;color:var(--soft)">· applies: ${esc(d.applies.toLowerCase().replace(/\bai\b/g, "AI"))}</span></h3>
    <p>${esc(d.about)}</p>
    ${picker(`${d.name} options`, d.options.map((o, j) => ({
      id: `rule-d${i}-o${j}`, chip: esc(o.name),
      card: card(esc(o.name), `${esc(d.name)} = ${esc(o.name)}`, o, `rule-d${i}-o${j}`) })))}`).join("");

  document.getElementById("xlist").innerHTML = tools("Select a rule to open its card; select it again to close it.", D.interactions.length) +
    picker("Interaction rules", D.interactions.map(x => ({
      id: `rule-${x.id.toLowerCase()}`, chip: `<b>${esc(x.id)}</b> ${esc(x.short)}`,
      card: card(`${esc(x.id)} · ${esc(x.pair)}: ${esc(x.short)}`, esc(x.if), x, `rule-${x.id.toLowerCase()}`) })));

  // Open / close behaviour
  const setOpen = (slot, open) => {
    if (open) slot.removeAttribute("hidden"); else slot.setAttribute("hidden", "until-found");
    const b = document.querySelector(`.rchip[aria-controls="${slot.id}"]`);
    if (b) b.setAttribute("aria-expanded", String(open));
  };
  const setAll = (list, on) => {
    list.querySelectorAll(".rslot").forEach(s => setOpen(s, on));
    list.querySelectorAll(".rpanels").forEach(p => p.classList.toggle("all", on));
    const t = list.querySelector(".rall");
    t.setAttribute("aria-pressed", String(on));
    t.textContent = on ? "Close all cards" : `Show all ${t.dataset.n} cards`;
  };
  const openOnly = slot => {
    const list = slot.closest("#ruleslist, #xlist");
    if (list.querySelector(".rpanels.all")) setAll(list, false);
    slot.parentElement.querySelectorAll(".rslot").forEach(s => setOpen(s, s === slot));
  };
  document.addEventListener("click", e => {
    const chip = e.target.closest(".rchip");
    if (chip) {
      const slot = document.getElementById(chip.getAttribute("aria-controls"));
      const list = slot.closest("#ruleslist, #xlist");
      if (chip.getAttribute("aria-expanded") === "true" && !list.querySelector(".rpanels.all")) setOpen(slot, false);
      else openOnly(slot);
      return;
    }
    const all = e.target.closest(".rall");
    if (all) setAll(all.closest("#ruleslist, #xlist"), all.getAttribute("aria-pressed") !== "true");
  });
  // Find-in-page match inside a closed card, or a link to #rule-…: open that card
  document.querySelectorAll(".rslot").forEach(s => s.addEventListener("beforematch", () => openOnly(s)));
  const fromHash = () => {
    const s = location.hash && document.getElementById(location.hash.slice(1));
    if (s && s.classList.contains("rslot")) { openOnly(s); s.scrollIntoView(); }
  };
  window.addEventListener("hashchange", fromHash);
  fromHash();

  document.getElementById("indtable").innerHTML = `<thead><tr><th>Indicator</th><th>Definition</th><th>Course area</th><th>Who it matters to most</th></tr></thead><tbody>` +
    D.indicators.map(i => `<tr><td data-l="Indicator"><strong>${esc(i.label)}</strong></td><td data-l="High score means">${esc(i.means)}</td><td data-l="Course area">${esc(i.area)}</td><td data-l="Who">${esc(i.who)}</td></tr>`).join("") + "</tbody>";

  document.getElementById("ctable").innerHTML = `<thead><tr><th>Code</th><th>Concept</th></tr></thead><tbody>` +
    Object.entries(D.concepts).map(([k, v]) => `<tr id="concept-${esc(k)}"><td data-l="Code"><strong>${esc(k)}</strong></td><td data-l="Concept">${esc(v)}</td></tr>`).join("") + "</tbody>";

  // Worked example, calculated with the live model
  const A = D.presets["Assisted-review configuration"];
  const B = Object.assign({}, A, { Verification: "None" });
  const C = Object.assign({}, B, { Rubric: "General criteria" });
  const Dp = Object.assign({}, C, { "AI involvement": "AI grades automatically (low-stakes)" });
  const rows = [["Policy A: Assisted-review configuration", A], ["Policy B: A without verification", B], ["Policy C: B with general criteria", C], ["Policy D: C with automatic grading", Dp]];
  const short = { Accuracy: "Acc", Fairness: "Fair", Procedural: "Proc", Accountability: "Acct", Privacy: "Priv", Workload: "Work", Environment: "Env" };
  document.getElementById("worked").innerHTML = `<thead><tr><th>Policy</th>${M.IND.map(k => `<th class="num">${short[k]}</th>`).join("")}<th>Interactions fired</th></tr></thead><tbody>` +
    rows.map(([n, p]) => { const r = M.score(p); return `<tr><td>${esc(n)}</td>${M.IND.map(k => `<td class="num">${r.scores[k]}</td>`).join("")}<td>${r.fired.length ? esc(r.fired.join(", ")) : "none"}</td></tr>`; }).join("") + "</tbody>";
  const a = M.score(A).scores, c = M.score(C).scores, d = M.score(Dp).scores;
  document.getElementById("workednote").textContent =
    `Under these weights, removing verification and switching to general criteria buys ${c.Workload - a.Workload} more staff-workload points and costs ${a.Accuracy - c.Accuracy} points of accuracy. Letting AI then set the grade itself fires IR1 as well: ${d.Workload - c.Workload} more staff-workload points cost a further ${c.Accuracy - d.Accuracy} points of accuracy and ${c.Accountability - d.Accountability} of governance accountability.`;
}
