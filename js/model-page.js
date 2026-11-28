/* Page 3: renders indicators, rules and interactions from model.js.
   No need to edit: change the text in model.js instead. */
(function () {
  const $ = id => document.getElementById(id);
  const IND = MODEL.indicators;
  const varById = id => MODEL.variables.find(v => v.id === id);

  Engine.validate();

  // Indicators table
  $("indicator-table").innerHTML = `
    <div class="table-wrap"><table>
      <thead><tr><th scope="col">Indicator</th><th scope="col">Area it covers</th><th scope="col">Higher score means</th></tr></thead>
      <tbody>${IND.map(i => `<tr><th scope="row">${fmt(i.name)}</th><td>${fmt(i.area)}</td><td>${fmt(i.higherMeans)}</td></tr>`).join("")}</tbody>
    </table></div>`;

  // Overview matrix: every variable x every indicator
  const interactionRefs = (varId, indId) =>
    MODEL.interactions.filter(x => varId in x.when && indId in x.effects).map(x => x.id);

  $("matrix").innerHTML = `
    <div class="table-wrap"><table class="matrix">
      <thead><tr><th scope="col">Decision (options in order)</th>${IND.map(i => `<th scope="col">${fmt(i.short)}</th>`).join("")}</tr></thead>
      <tbody>${MODEL.variables.map(v => `
        <tr>
          <th scope="row"><span class="code">${v.code}</span> ${fmt(v.name)}<br><small>${v.options.map(o => fmt(o.label)).join(" / ")}</small></th>
          ${IND.map(i => {
            const vals = v.options.map(o => (o.effects || {})[i.id] || 0);
            const refs = interactionRefs(v.id, i.id);
            const cell = vals.some(n => n !== 0) ? vals.map(signed).join(" / ") : "";
            return `<td>${cell}${refs.length ? `<small class="xref">${cell ? "+ " : ""}${refs.join(", ")}</small>` : ""}</td>`;
          }).join("")}
        </tr>`).join("")}
      </tbody>
    </table></div>`;

  const meta = r => `
    <dl class="rule-meta">
      ${r.what ? `<dt>What it does</dt><dd>${fmt(r.what)}</dd>` : ""}
      <dt>Evidence or reasoning</dt><dd>${fmt(r.evidence)}</dd>
      <dt>How the weight was set</dt><dd>${fmt(r.weight)}</dd>
      <dt>Course concepts applied</dt><dd>${fmt(r.concepts)}</dd>
      <dt>Assumption</dt><dd>${fmt(r.assumption)}</dd>
    </dl>`;

  // Main rules, one per variable
  $("rules").innerHTML = MODEL.variables.map(v => {
    const used = IND.filter(i => v.options.some(o => (o.effects || {})[i.id]));
    return `
    <article class="rule" id="rule-${v.code}">
      <h3><span class="code">${v.code}</span> ${fmt(v.name)}</h3>
      <p class="var-q">${fmt(v.question)}</p>
      <div class="table-wrap"><table class="effects">
        <thead><tr><th scope="col">If the user picks</th>${used.map(i => `<th scope="col">${fmt(i.short)}</th>`).join("")}</tr></thead>
        <tbody>${v.options.map(o => `<tr><th scope="row">${fmt(o.label)}</th>${used.map(i => {
          const d = (o.effects || {})[i.id] || 0;
          return `<td class="${d > 0 ? "pos" : d < 0 ? "neg" : ""}">${d ? signed(d) : "0"}</td>`;
        }).join("")}</tr>`).join("")}</tbody>
      </table></div>
      ${meta(v.rule)}
    </article>`;
  }).join("");

  // Interactions
  $("interactions").innerHTML = MODEL.interactions.map(x => {
    const vars = Object.keys(x.when).map(varById);
    const cond = Object.entries(x.when).map(([vid, oid]) => {
      const v = varById(vid);
      const ids = Array.isArray(oid) ? oid : [oid];
      const labels = ids.map(id => `“${fmt(Engine.option(vid, id).label)}”`).join(" or ");
      return `${v.code} is ${labels}`;
    }).join(" and ");
    const eff = Object.entries(x.effects).map(([k, d]) =>
      `<span class="${d > 0 ? "pos" : "neg"}">${signed(d)} ${fmt(IND.find(i => i.id === k).short)}</span>`).join(", ");
    return `
    <article class="rule" id="rule-${x.id}">
      <h3><span class="code">${x.id}</span> ${vars.map(v => fmt(v.name)).join(" × ")}</h3>
      <p><strong>When</strong> ${cond}, <strong>then</strong> ${eff}, <strong>because</strong> ${fmt(x.why.charAt(0).toLowerCase() + x.why.slice(1))}</p>
      ${meta(x.rule)}
    </article>`;
  }).join("");
})();
