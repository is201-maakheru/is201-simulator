/* Who Grades the Grade? — scoring engine (draft calibration, Dec 1 2026).
   Every indicator starts at 50. Selected options add their effects, interaction
   rules add more when two choices meet, and each score is capped at 0–100.
   All numbers are hypothetical calibration values; they illustrate trade-offs
   and do not predict real outcomes. */
(function (global) {
  "use strict";
  var D = global.WGG_DATA;
  var IND = D.indicators.map(function (i) { return i.key; });
  var HUMAN = "Human only";
  var FB = "AI feedback only, no grade";
  var SUG = "AI suggests, instructor decides";
  var AUTO = "AI grades automatically (low-stakes)";
  var GATED = ["Verification", "Transparency", "Appeal", "Data route", "Rollout"];
  var GRADE_ONLY = ["Verification", "Appeal"];

  function isActive(decision, p) {
    if (GATED.indexOf(decision) >= 0 && p["AI involvement"] === HUMAN) return false;
    if (GRADE_ONLY.indexOf(decision) >= 0 && p["AI involvement"] === FB) return false;
    return true;
  }

  // Interaction conditions, keyed by rule id (effects live in data.js)
  var COND = {
    IR1: function (p) { return p["AI involvement"] === AUTO && p["Verification"] === "None"; },
    IR2: function (p) { return (p["AI involvement"] === SUG || p["AI involvement"] === AUTO) && p["Rubric"] === "General criteria"; },
    IR3a: function (p) { return isActive("Appeal", p) && p["Transparency"] === "Full explanation" && p["Appeal"] === "Open appeal, human review"; },
    IR3b: function (p) { return isActive("Appeal", p) && p["Transparency"] === "No disclosure" && p["Appeal"] !== "No appeal of AI grades"; },
    IR4a: function (p) { return isActive("Verification", p) && p["Rollout"] === "Every course at once" && p["Verification"] !== "Spot-checks + bias audit with corrective review"; },
    IR4b: function (p) { return isActive("Verification", p) && p["Rollout"] === "One-term pilot" && p["Verification"] === "Spot-checks + bias audit with corrective review"; },
    IR5: function (p) { return p["AI involvement"] === AUTO && p["Rollout"] === "Every course at once"; },
    IR6: function (p) { return p["AI involvement"] === AUTO && p["Appeal"] === "Open appeal, human review"; },
    IR7: function (p) { return isActive("Data route", p) && p["Transparency"] === "No disclosure" && p["Data route"] === "Named work to public AI"; }
  };

  function score(p) {
    var s = {}, raw = {}, steps = [], fired = [];
    IND.forEach(function (k) { s[k] = 50; });
    D.decisions.forEach(function (dec) {
      if (!isActive(dec.name, p)) return;
      var opt = dec.options.filter(function (o) { return o.name === p[dec.name]; })[0];
      steps.push({ kind: "option", decision: dec.name, label: opt.name, effects: opt.effects });
      Object.keys(opt.effects).forEach(function (k) { s[k] += opt.effects[k]; });
    });
    D.interactions.forEach(function (x) {
      if (COND[x.id](p)) {
        fired.push(x.id);
        steps.push({ kind: "interaction", decision: x.id, label: x.short, effects: x.effects });
        Object.keys(x.effects).forEach(function (k) { s[k] += x.effects[k]; });
      }
    });
    IND.forEach(function (k) { raw[k] = s[k]; s[k] = Math.max(0, Math.min(100, s[k])); });
    return { scores: s, raw: raw, steps: steps, fired: fired };
  }

  // The same policy graded without AI: same rubric, AI involvement = Human only
  function baseline(p) {
    var b = {}; Object.keys(p).forEach(function (k) { b[k] = p[k]; });
    b["AI involvement"] = HUMAN;
    return score(b);
  }

  global.WGG = { IND: IND, isActive: isActive, score: score, baseline: baseline, COND: COND, HUMAN: HUMAN, FB: FB };
})(typeof window !== "undefined" ? window : globalThis);
