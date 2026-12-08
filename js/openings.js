/* =========================================================================
   Openings: doors | envelope | curtain | lamp | none
   ========================================================================= */
(() => {
  const { $, $$, t, C, state, look } = APP;
  const gate = $("#gate");
  APP.addStrings({
    en: { lampHint: "Light the kuthuvilakku — tap each of the 5 wicks", lightAll: "Light all", lampDone: "Mangalam! ✨" },
    ta: { lampHint: "குத்துவிளக்கை ஏற்றுங்கள் — ஐந்து திரிகளையும் தொடவும்", lightAll: "அனைத்தையும் ஏற்று", lampDone: "மங்களம்! ✨" },
  });

  const initials = () => (C.bride.name[0] + C.groom.name[0]).toUpperCase();
  const dearLine = () => (state.to ? t("gateDear", state.to) : "");
  const names = () => `<span>${esc(APP.coupleName("bride"))}</span> <em>&amp;</em> <span>${esc(APP.coupleName("groom"))}</span>`;
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }

  const BUILD = {
    doors: () => `
      <div class="door left"><span class="knocker"></span></div>
      <div class="door right"><span class="knocker"></span></div>
      <div class="gate-center">
        <div class="pillaiyar">உ</div>
        <div class="gate-lamp">${APP.SVG.lamp()}</div>
        <p class="gate-dear">${esc(dearLine())}</p>
        <h1 class="gate-names">${names()}</h1>
        <button class="gate-btn" data-open>${esc(t("tapOpen"))}</button>
      </div>`,
    envelope: () => `
      <div class="env-stage">
        <p class="env-dear">${esc(dearLine())}</p>
        <div class="env">
          <div class="env-back"></div>
          <div class="env-card"><div class="ganesha"></div><h1 class="gate-names">${names()}</h1><small>${esc(APP.fmt(C.muhurtham.start, { day: "numeric", month: "long", year: "numeric" }))}</small></div>
          <div class="env-front"></div>
          <div class="env-flap"></div>
          <button class="seal" data-open aria-label="${esc(t("tapOpen"))}"><span>${initials()[0]}<i>&amp;</i>${initials()[1]}</span></button>
        </div>
        <p class="env-tap">${esc(t("tapOpen"))}</p>
        <div class="env-light"></div>
      </div>`,
    curtain: () => `
      <div class="curtain left"><span class="tassel"></span></div>
      <div class="curtain right"><span class="tassel"></span></div>
      <div class="curtain-valance"></div>
      <div class="curtain-center">
        <div class="pillaiyar">உ</div>
        <p class="gate-dear">${esc(dearLine())}</p>
        <h1 class="gate-names">${names()}</h1>
        <button class="gate-btn" data-open>${esc(t("tapOpen"))}</button>
      </div>`,
    lamp: () => `
      <div class="lamp-stage">
        <p class="gate-dear">${esc(dearLine())}</p>
        <h1 class="gate-names">${names()}</h1>
        <div class="big-lamp unlit">${APP.SVG.lamp(5)}</div>
        <p class="lamp-hint">${esc(t("lampHint"))}</p>
        <button class="lamp-all" data-light-all>${esc(t("lightAll"))}</button>
      </div>`,
  };

  let opened = false;
  function build(type) {
    opened = false;
    gate.className = "gate op-" + type;
    if (type === "none") { gate.classList.add("gone"); APP.afterOpen(); return; }
    document.body.classList.add("locked");
    gate.innerHTML = BUILD[type]();
    $$("[data-open]", gate).forEach(b => b.addEventListener("click", open));
    gate.onclick = type === "doors" || type === "curtain" ? open : null;   // replaced on every rebuild
    if (type === "envelope") $(".env", gate).addEventListener("click", open);
    if (type === "lamp") setupLamp();
  }

  function setupLamp() {
    const lit = new Set();
    const lamp = $(".big-lamp", gate);
    const light = i => {
      if (lit.has(i)) return;
      lit.add(i);
      $(`.flame[data-wick="${i}"]`, lamp).classList.add("lit");
      APP.burst(4);
      if (lit.size === 5) {
        lamp.classList.add("all-lit");
        $(".lamp-hint", gate).textContent = t("lampDone");
        setTimeout(open, 900);
      }
    };
    $$(".wick, .flame", lamp).forEach(w => w.addEventListener("click", e => { e.stopPropagation(); light(+w.dataset.wick); }));
    $("[data-light-all]", gate).addEventListener("click", () => [0, 1, 2, 3, 4].forEach((i, k) => setTimeout(() => light(i), k * 180)));
  }

  function open(e) {
    if (e) e.stopPropagation();
    if (opened) return;
    opened = true;
    gate.classList.add("open");
    const delay = { doors: 1900, envelope: 2600, curtain: 1700, lamp: 1200 }[look.opening] || 1500;
    setTimeout(() => APP.afterOpen(), look.opening === "envelope" ? 1400 : 200);
    setTimeout(() => gate.classList.add("gone"), delay);
  }

  APP.openings = {
    build,
    replay(type = look.opening) { scrollTo(0, 0); build(type); },
  };
  // Build once strings/theme are in place.
  let first = true;
  APP.onRender(() => { if (first) { first = false; build(look.opening); } });
})();
