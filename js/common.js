/* Shared behaviour for all 4 pages. No need to edit. */
(function () {
  const root = document.documentElement;
  const KEY = "guides-hidden";

  function store(get, val) {
    try { return get ? localStorage.getItem(KEY) : localStorage.setItem(KEY, val); } catch (e) { return null; }
  }

  // Fill in site settings (group name, simulator title).
  document.querySelectorAll("[data-site]").forEach(el => {
    const v = SITE[el.dataset.site];
    if (v) el.innerHTML = fmtSite(v);
  });

  function fmtSite(v) {
    return String(v).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]))
      .replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');
  }

  // Guide notes: on/off.
  if (!SITE.showGuides) {
    root.classList.add("guides-off");
  } else {
    if (store(true) === "1") root.classList.add("guides-off");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "guide-toggle";
    const label = () => (btn.textContent = root.classList.contains("guides-off") ? "Show guide notes" : "Hide guide notes");
    label();
    btn.addEventListener("click", () => {
      root.classList.toggle("guides-off");
      store(false, root.classList.contains("guides-off") ? "1" : "0");
      label();
    });
    document.body.appendChild(btn);
  }

  // YouTube embed on the Home page.
  const video = document.getElementById("video");
  if (video) {
    if (SITE.youtubeId) {
      video.innerHTML =
        `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(SITE.youtubeId)}"
          title="Group presentation and demo video" loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen></iframe>`;
    } else {
      video.classList.add("video-empty");
      video.innerHTML = `<p><span class="ph">[Video goes here]</span><br>Add the YouTube ID in <code>js/config.js</code>.</p>`;
    }
  }
})();
