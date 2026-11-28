/* Page 2: Simulator. Reads MODEL from model.js. No need to edit. */
(function () {
  const $ = id => document.getElementById(id);
  const form = $("decisions");
  const indEl = $("indicators");
  let state = readHash() || Engine.defaultState();
  let pinned = null; // { scores, label }

  Engine.validate();

  /* ---------- URL hash: lets you share or bookmark a setup ---------- */
  function readHash() {
    if (!location.hash) return null;
    const s = Engine.defaultState();
    const params = new URLSearchParams(location.hash.slice(1));
    let ok = false;
    params.forEach((val, key) => {
      if (Engine.option(key, val)) { s[key] = val; ok = true; }
    });
    return ok ? s : null;
  }
  function writeHash() {
    const h = new URLSearchParams(state).toString();
    history.replaceState(null, "", "#" + h);
  }

  /* ---------- Decisions form ---------- */
  function buildForm() {
    form.innerHTML = MODEL.variables.map(v => `
      <fieldset class="var">
        <legend><span class="code">${v.code}</span> ${fmt(v.name)}</legend>
        <p class="var-q">${fmt(v.question)}</p>
        <div class="opts">
          ${v.options.map(o => `
            <label class="opt">
              <input type="radio" name="${v.id}" value="${o.id}" ${state[v.id] === o.id ? "checked" : ""}>
              <span>${fmt(o.label)}</span>
            </label>`).join("")}
        </div>
      </fieldset>`).join("");

    form.addEventListener("change", e => {
      if (e.target.name) { state[e.target.name] = e.target.value; update(true); }
    });
  }

  function syncForm() {
    MODEL.variables.forEach(v => {
      const r = form.querySelector(`input[name="${v.id}"][value="${state[v.id]}"]`);
      if (r) r.checked = true;
    });
  }

  /* ---------- Presets ---------- */
  function buildPresets() {
    const box = $("presets");
    if (!box) return;
    box.innerHTML = `<span class="presets-label">Try an example setup:</span>` +
      MODEL.presets.map((p, i) => `<button type="button" class="btn btn-ghost" data-preset="${i}">${fmt(p.name)}</button>`).join("") +
      `<button type="button" class="btn btn-link" data-preset="reset">Reset</button>`;
    box.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      state = b.dataset.preset === "reset"
        ? Engine.defaultState()
        : Object.assign(Engine.defaultState(), MODEL.presets[+b.dataset.preset].choices);
      syncForm();
      update(true);
    });
  }

  /* ---------- Indicators ---------- */
  function renderIndicators(res) {
    indEl.innerHTML = MODEL.indicators.map(ind => {
      const s = res.scores[ind.id];
      const low = s < 35 ? " low" : "";
      const mathParts = res.parts[ind.id];
      const raw = MODEL.baseline + mathParts.reduce((a, p) => a + p.d, 0);
      const math = `${MODEL.baseline} start` +
        mathParts.map(p => ` ${p.d < 0 ? "−" : "+"} ${Math.abs(p.d)} (${p.src})`).join("") +
        (raw !== s ? ` = ${raw}, capped at ${s}` : ` = ${s}`);
      let pin = "", delta = "";
      if (pinned) {
        const ps = pinned.scores[ind.id];
        const d = s - ps;
        pin = `<span class="pin-mark" style="left:${ps}%" title="Pinned: ${ps}"></span>`;
        delta = `<span class="delta ${d > 0 ? "up" : d < 0 ? "down" : ""}">${d === 0 ? "no change" : signed(d)}</span>`;
      }
      return `
        <div class="ind">
          <div class="ind-head">
            <div>
              <div class="ind-name">${fmt(ind.name)}</div>
              <div class="ind-area">${fmt(ind.area)}</div>
            </div>
            <div class="ind-score"><span class="num${low}">${s}</span>${delta}</div>
          </div>
          <div class="bar" role="img" aria-label="${ind.name}: ${s} out of 100">
            <span class="fill${low}" style="width:${s}%"></span>${pin}
          </div>
          <p class="ind-mean">Higher means: ${fmt(ind.higherMeans)}</p>
          <p class="ind-math">${math}</p>
        </div>`;
    }).join("");
  }

  /* ---------- Explanations ---------- */
  function renderExplanations(res) {
    const why = [];
    MODEL.variables.forEach(v => {
      const o = Engine.option(v.id, state[v.id]);
      why.push(`<li><span class="code">${v.code}</span> <strong>${fmt(o.label)}.</strong> ${fmt(o.why)}</li>`);
    });
    res.active.forEach(x => {
      why.push(`<li class="interaction"><span class="code">${x.id}</span> <strong>Interaction on.</strong> ${fmt(x.why)}</li>`);
    });
    $("why").innerHTML = why.join("");

    const gains = [], loses = [];
    MODEL.variables.forEach(v => {
      const o = Engine.option(v.id, state[v.id]);
      (o.gains || []).forEach(g => gains.push(`<li><strong>${fmt(g.who)}:</strong> ${fmt(g.text)}</li>`));
      (o.loses || []).forEach(l => loses.push(`<li><strong>${fmt(l.who)}:</strong> ${fmt(l.text)}</li>`));
    });
    $("gains").innerHTML = gains.join("");
    $("loses").innerHTML = loses.join("");
  }

  /* ---------- Trade-off (computed from the rules) ---------- */
  function renderTradeoff(res, animate) {
    const list = MODEL.indicators.map(i => ({ ind: i, s: res.scores[i.id] }));
    const best = list.reduce((a, b) => (b.s > a.s ? b : a));
    const worst = list.reduce((a, b) => (b.s < a.s ? b : a));
    let text;
    if (best.s === worst.s) {
      text = `Every indicator is at ${best.s}. Change a decision to see what gets traded off.`;
    } else {
      text = `This setup is strongest on <strong>${fmt(best.ind.name)} (${best.s})</strong> and weakest on <strong>${fmt(worst.ind.name)} (${worst.s})</strong>.`;
      // Biggest drag on the weakest indicator, and what that choice buys elsewhere.
      const drag = res.parts[worst.ind.id].filter(p => p.d < 0).sort((a, b) => a.d - b.d)[0];
      if (drag) {
        const v = MODEL.variables.find(x => x.code === drag.src);
        if (v) {
          const o = Engine.option(v.id, state[v.id]);
          const ups = Object.entries(o.effects).filter(([, d]) => d > 0).sort((a, b) => b[1] - a[1]);
          text += ` The biggest drag is ${v.code} “${fmt(o.label)}” (${signed(drag.d)})`;
          if (ups.length) {
            const ind = MODEL.indicators.find(i => i.id === ups[0][0]);
            text += `, which is also what lifts ${fmt(ind.name)} (${signed(ups[0][1])}). Raising one means giving up some of the other.`;
          } else {
            text += `.`;
          }
        } else {
          const x = MODEL.interactions.find(i => i.id === drag.src);
          if (x) text += ` Interaction ${x.id} is pulling it down (${signed(drag.d)}): ${fmt(x.why)}`;
        }
      }
    }
    const box = $("tradeoff");
    box.innerHTML = `<span class="stamp">Trade-off</span><p>${text}</p>`;
    if (animate) {
      const st = box.querySelector(".stamp");
      st.classList.add("stamp-in");
    }
  }

  /* ---------- Pin to compare ---------- */
  function setupPin() {
    const btn = $("pin");
    const status = $("pin-status");
    btn.addEventListener("click", () => {
      if (pinned) {
        pinned = null;
        btn.textContent = "Pin this setup to compare";
        status.textContent = "";
      } else {
        pinned = { scores: Engine.compute(state).scores };
        btn.textContent = "Unpin";
        status.textContent = "Pinned. Change decisions to see the difference (the purple tick is the pinned score).";
      }
      update(false);
    });
  }

  $("show-math").addEventListener("change", e => {
    indEl.classList.toggle("show-math", e.target.checked);
  });

  function update(animate) {
    const res = Engine.compute(state);
    renderIndicators(res);
    renderExplanations(res);
    renderTradeoff(res, animate);
    writeHash();
  }

  buildForm();
  buildPresets();
  setupPin();
  update(false);
})();
