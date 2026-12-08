/* =========================================================================
   Demo Studio — live customisation panel + personal link generator.
   Shown when config.demoBar is true, or with ?demo=1, or ?admin=1 (Links tab).
   ========================================================================= */
(() => {
  const { $, $$, C, state, look, THEMES } = APP;
  const p = APP.params;
  const showStudio = p.get("admin") === "1" || (p.has("demo") ? p.get("demo") === "1" : C.demoBar);
  if (!showStudio) return;

  const THEME_INFO = {
    silk: ["Kanchipuram Silk", "#5a0f1f", "#d9ab45"], malligai: ["Malligai Morning", "#fbf6ea", "#b9771a"],
    night: ["Thanjavur Night", "#0d1b3d", "#e8b95a"], envelope: ["Envelope", "#fbf3ee", "#a4532f"],
    brass: ["Kumbakonam Brass", "#2a1a0e", "#c9a14a"], rose: ["Pastel Rose", "#fff6f4", "#c96f86"],
  };
  const SECTION_NAMES = {
    date: "Save the date + countdown", events: "Events timeline", rituals: "Rituals", family: "Families + note", venue: "Venue + map",
    rsvp: "RSVP", tug: "Tug-of-war", josiyam: "Kili Josiyam", whosaid: "Who said it? (friends group)", ask: "Ask the couple",
    sangeeth: "Sangeeth dedications", capsule: "Time-capsule letters", cities: "Coming from", predictions: "Prediction board", wishes: "Blessings & advice",
  };
  const OPENINGS = { doors: "🚪 Temple doors", envelope: "✉️ Envelope + wax seal", curtain: "🎭 Silk curtain", lamp: "🪔 Light the lamp", none: "— None" };
  const ENV_COLORS = { Olive: "#4f5b3a", Maroon: "#6d1a2a", Ivory: "#efe3c8", Peacock: "#0f4c5c", Blush: "#e8c4bd" };

  const el = document.createElement("div");
  el.innerHTML = `
    <button class="studio-fab" id="studioFab" aria-label="Open Demo Studio">⚙ <span>Studio</span></button>
    <aside class="studio" id="studio" aria-label="Demo Studio" hidden>
      <header><b>Demo Studio</b><small>${API.isDemo() ? "demo data" : "live sheet"}</small><button class="x" id="studioClose" aria-label="Close">×</button></header>
      <nav class="tabs">${["Look", "Opening", "Effects", "Music", "Sections", "Guest", "Links", "Share"].map((n, i) => `<button data-tab="${n}" class="${i ? "" : "on"}">${n}</button>`).join("")}</nav>
      <div class="panes">
        <section data-pane="Look">
          <h5>Theme</h5><div class="swatches" id="stThemes"></div>
          <h5>Accent colour</h5><div class="row"><input type="color" id="stAccent"><button class="sbtn" id="stAccentReset">Theme default</button></div>
          <p class="hint">Fonts, background and decorations come with the theme.</p>
        </section>
        <section data-pane="Opening" hidden>
          <h5>Opening animation</h5><div class="radio-list" id="stOpenings"></div>
          <h5>Envelope colour</h5><div class="row" id="stEnv"></div>
          <button class="sbtn wide" id="stReplay">▶ Replay opening</button>
        </section>
        <section data-pane="Effects" hidden>
          <h5>Falling petals</h5>
          <select id="stPetals"><option value="auto">Auto (by theme)</option><option value="marigold">Marigold</option><option value="jasmine">Jasmine</option><option value="rose">Rose</option><option value="sparks">Gold sparks</option><option value="none">None</option></select>
          <h5>Amount <output id="stDensityOut"></output></h5><input type="range" id="stDensity" min="0" max="40">
          <label class="chk"><input type="checkbox" id="stThoranam"> Mango-leaf thoranam</label>
          <label class="chk"><input type="checkbox" id="stGanesha"> Ganesha line art</label>
          <button class="sbtn wide" id="stBurst">🌸 Test a petal shower</button>
        </section>
        <section data-pane="Music" hidden>
          <h5>Upload a song</h5><input type="file" id="stMusicFile" accept="audio/*">
          <p class="hint">Uploaded files stay <b>only in this browser</b> (great for showing on your phone). To play for everyone, paste a direct link below, or put the file in <code>assets/</code> and set <code>look.music</code> in config.js.</p>
          <h5>…or paste a direct mp3 link</h5><input type="url" id="stMusicUrl" placeholder="https://…/song.mp3">
          <h5>Volume <output id="stVolOut"></output></h5><input type="range" id="stVol" min="0" max="1" step=".05">
          <div class="row"><button class="sbtn" id="stPlay">▶ Play / pause</button><button class="sbtn" id="stMusicClear">Remove</button></div>
          <p class="hint" id="stMusicNow"></p>
        </section>
        <section data-pane="Sections" hidden>
          <p class="hint">Tick to show. Use the arrows to reorder.</p>
          <ol class="sec-list" id="stSections"></ol>
        </section>
        <section data-pane="Guest" hidden>
          <p class="hint">Preview exactly what a guest sees with their personal link.</p>
          <label>Guest name<input id="stTo" placeholder="Ravi Uncle"></label>
          <label class="chk"><input type="checkbox" id="stFam"> add "&amp; family"</label>
          <label>Invited by<select id="stSide"><option value="both">Both families</option><option value="bride">Bride's family</option><option value="groom">Groom's family</option></select></label>
          <label>Group<select id="stGrp"><option value="">Everyone</option></select></label>
          <label>Max guests (seats)<input id="stSeats" type="number" min="1" max="20"></label>
          <h5>Language</h5><div class="row"><button class="sbtn" data-lang="en">English</button><button class="sbtn" data-lang="ta">தமிழ்</button></div>
        </section>
        <section data-pane="Links" hidden>
          <p class="hint">Make personal invite links. Each gets a random <b>invite code</b> — paste the bulk list into the <b>Guests</b> tab of your Sheet so the tug-of-war and games count one entry per guest.</p>
          <label>Guest name<input id="lnName" placeholder="Ravi Uncle"></label>
          <div class="row">
            <label>Side<select id="lnSide"><option value="">Both</option><option value="bride">Bride</option><option value="groom">Groom</option></select></label>
            <label>Seats<input id="lnSeats" type="number" min="1" max="20" placeholder="any"></label>
          </div>
          <div class="row">
            <label>Group<select id="lnGrp"><option value="">Everyone</option></select></label>
            <label>Language<select id="lnLang"><option value="">Default</option><option value="en">English</option><option value="ta">தமிழ்</option></select></label>
          </div>
          <label class="chk"><input type="checkbox" id="lnFam"> add "&amp; family"</label>
          <label class="chk"><input type="checkbox" id="lnLook" checked> include current Studio look</label>
          <input id="lnOut" readonly>
          <div class="row"><button class="sbtn" id="lnCopy">Copy</button><a class="sbtn" id="lnWa" target="_blank" rel="noopener">WhatsApp</a></div>
          <h5>Bulk — one name per line</h5>
          <textarea id="lnBulk" rows="4" placeholder="Ravi Uncle&#10;Geetha Aunty&#10;Vignesh"></textarea>
          <textarea id="lnBulkOut" rows="5" readonly placeholder="Name ⇥ Code ⇥ Link (paste into the Guests tab)"></textarea>
          <button class="sbtn wide" id="lnBulkCopy">Copy bulk list</button>
        </section>
        <section data-pane="Share" hidden>
          <p class="hint">A <b>showcase link</b> carries every Studio setting, so whoever opens it sees exactly this look.</p>
          <input id="shOut" readonly>
          <div class="row"><button class="sbtn" id="shCopy">Copy showcase link</button><a class="sbtn" id="shWa" target="_blank" rel="noopener">WhatsApp</a></div>
          <h5>Make it permanent</h5>
          <p class="hint">Paste this into <code>look:</code> in <code>js/config.js</code> (and set <code>theme</code>).</p>
          <textarea id="shJson" rows="6" readonly></textarea>
          <button class="sbtn wide" id="shJsonCopy">Copy settings</button>
          <button class="sbtn wide danger" id="shReset">Reset everything</button>
        </section>
      </div>
    </aside>`;
  document.body.append(el);
  const studio = $("#studio");
  const open = tab => { studio.hidden = false; $("#studioFab").hidden = true; if (tab) switchTab(tab); };
  $("#studioFab").onclick = () => open();
  $("#studioClose").onclick = () => { studio.hidden = true; $("#studioFab").hidden = false; };
  const switchTab = n => { $$("[data-tab]", studio).forEach(b => b.classList.toggle("on", b.dataset.tab === n)); $$("[data-pane]", studio).forEach(s => (s.hidden = s.dataset.pane !== n)); if (n === "Share") refreshShare(); if (n === "Links") refreshLinks(); };
  $$("[data-tab]", studio).forEach(b => (b.onclick = () => switchTab(b.dataset.tab)));

  /* ---------- persistence (hash + query) ---------- */
  let musicIsBlob = false;
  function packed() {
    const lk = { ...look }; if (musicIsBlob) lk.music = "";
    const json = JSON.stringify({ theme: state.theme, lang: state.lang, look: lk });
    return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function sync() {
    const q = new URLSearchParams(location.search);
    ["theme", "lang"].forEach(k => q.set(k, state[k]));
    state.to ? q.set("to", state.to) : q.delete("to");
    state.side !== "both" ? q.set("side", state.side) : q.delete("side");
    state.grp ? q.set("grp", state.grp) : q.delete("grp");
    state.fam ? q.set("fam", "1") : q.delete("fam");
    history.replaceState(null, "", "?" + q + "#s=" + packed());
  }
  const changed = (full = true) => { full ? APP.render() : APP.applyLook(); sync(); };

  /* ---------- Look ---------- */
  $("#stThemes").innerHTML = THEMES.map(k => `<button class="sw" data-theme-pick="${k}" style="--a:${THEME_INFO[k][1]};--b:${THEME_INFO[k][2]}"><i></i><span>${THEME_INFO[k][0]}</span></button>`).join("");
  $$("[data-theme-pick]").forEach(b => (b.onclick = () => { state.theme = b.dataset.themePick; look.accent = ""; changed(); APP.drawScratch(true); APP.burst(25); refresh(); }));
  $("#stAccent").oninput = e => { look.accent = e.target.value; changed(false); APP.drawScratch(true); };
  $("#stAccentReset").onclick = () => { look.accent = ""; changed(false); APP.drawScratch(true); refresh(); };

  /* ---------- Opening ---------- */
  $("#stOpenings").innerHTML = Object.entries(OPENINGS).map(([k, v]) => `<label><input type="radio" name="stOp" value="${k}"> ${v}</label>`).join("");
  $$("[name=stOp]").forEach(r => (r.onchange = () => { look.opening = r.value; sync(); APP.openings.replay(); }));
  $("#stEnv").innerHTML = Object.entries(ENV_COLORS).map(([n, c]) => `<button class="dot" title="${n}" data-env="${c}" style="background:${c}"></button>`).join("") + `<input type="color" id="stEnvCustom">`;
  const setEnv = c => { look.envelopeColor = c; changed(false); if (look.opening === "envelope") APP.openings.replay(); };
  $$("[data-env]").forEach(b => (b.onclick = () => setEnv(b.dataset.env)));
  $("#stEnvCustom").oninput = e => setEnv(e.target.value);
  $("#stReplay").onclick = () => APP.openings.replay();

  /* ---------- Effects ---------- */
  $("#stPetals").onchange = e => { look.petals = e.target.value; sync(); APP.burst(20); };
  $("#stDensity").oninput = e => { look.density = +e.target.value; $("#stDensityOut").textContent = look.density; sync(); };
  $("#stThoranam").onchange = e => { look.thoranam = e.target.checked; changed(false); };
  $("#stGanesha").onchange = e => { look.ganesha = e.target.checked; changed(false); };
  $("#stBurst").onclick = () => APP.burst(60);

  /* ---------- Music (IndexedDB keeps uploads in this browser) ---------- */
  const idb = (mode, fn) => new Promise((res, rej) => {
    const r = indexedDB.open("wedding-studio", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("files");
    r.onsuccess = () => { const tx = r.result.transaction("files", mode); const q = fn(tx.objectStore("files")); tx.oncomplete = () => res(q && q.result); tx.onerror = () => rej(tx.error); };
    r.onerror = () => rej(r.error);
  });
  function useBlob(blob, name) { musicIsBlob = true; APP.setMusic(URL.createObjectURL(blob)); $("#stMusicNow").textContent = "Now: " + name + " (this browser only)"; }
  $("#stMusicFile").onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    useBlob(f, f.name); look.music = ""; sync();
    try { await idb("readwrite", s => s.put({ blob: f, name: f.name }, "music")); } catch (_) {}
    APP.playMusic();
  };
  $("#stMusicUrl").onchange = e => {
    const u = e.target.value.trim(); musicIsBlob = false; look.music = u; APP.setMusic(u); sync();
    $("#stMusicNow").textContent = u ? "Now: link (included in showcase links)" : "";
    if (u) APP.playMusic();
  };
  $("#stVol").oninput = e => { look.volume = +e.target.value; $("#stVolOut").textContent = Math.round(look.volume * 100) + "%"; if (APP.audio) APP.audio.volume = look.volume; sync(); };
  $("#stPlay").onclick = () => $("#musicBtn").click();
  $("#stMusicClear").onclick = async () => { musicIsBlob = false; look.music = ""; APP.setMusic(""); $("#stMusicNow").textContent = ""; $("#stMusicUrl").value = ""; sync(); try { await idb("readwrite", s => s.delete("music")); } catch (_) {} };
  if (!look.music) idb("readonly", s => s.get("music")).then(v => { if (v && v.blob) useBlob(v.blob, v.name); }).catch(() => {});

  /* ---------- Sections ---------- */
  function drawSections() {
    const ol = $("#stSections"); ol.innerHTML = "";
    look.order.forEach((id, i) => {
      const li = document.createElement("li");
      li.innerHTML = `<label class="chk"><input type="checkbox" ${look.hidden.includes(id) ? "" : "checked"}> <span></span></label><button aria-label="Move up">↑</button><button aria-label="Move down">↓</button>`;
      $("span", li).textContent = SECTION_NAMES[id] || id;
      $("input", li).onchange = e => { look.hidden = e.target.checked ? look.hidden.filter(x => x !== id) : [...look.hidden, id]; changed(false); };
      const [up, down] = $$("button", li);
      up.onclick = () => { if (i) { [look.order[i - 1], look.order[i]] = [look.order[i], look.order[i - 1]]; drawSections(); changed(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); } };
      down.onclick = () => { if (i < look.order.length - 1) { [look.order[i + 1], look.order[i]] = [look.order[i], look.order[i + 1]]; drawSections(); changed(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); } };
      ol.append(li);
    });
  }

  /* ---------- Guest preview ---------- */
  const grpOpts = `<option value="${C.whoSaid.group}">${C.whoSaid.group} (friends)</option>`;
  $("#stGrp").insertAdjacentHTML("beforeend", grpOpts);
  $("#lnGrp").insertAdjacentHTML("beforeend", grpOpts);
  $("#stTo").oninput = e => { state.to = e.target.value.trim().slice(0, 60); $("#fName").value = state.to; changed(); };
  $("#stFam").onchange = e => { state.fam = e.target.checked; changed(); };
  $("#stSide").onchange = e => { state.side = e.target.value; changed(); };
  $("#stGrp").onchange = e => { state.grp = e.target.value; changed(); if (state.grp) document.getElementById("whosaid").scrollIntoView({ behavior: "smooth" }); };
  $("#stSeats").oninput = e => { state.seats = Math.max(1, +e.target.value || C.rsvp.maxGuests); changed(); };
  $$("[data-lang]", studio).forEach(b => (b.onclick = () => { state.lang = b.dataset.lang; changed(); APP.drawScratch(true); refresh(); }));

  /* ---------- Links ---------- */
  const base = () => location.origin + location.pathname;
  const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), b => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[b % 31]).join("");
  function linkFor(name, code) {
    const u = new URL(base());
    if (name) u.searchParams.set("to", name);
    if ($("#lnFam").checked) u.searchParams.set("fam", "1");
    if ($("#lnSide").value) u.searchParams.set("side", $("#lnSide").value);
    if ($("#lnSeats").value) u.searchParams.set("seats", $("#lnSeats").value);
    if ($("#lnGrp").value) u.searchParams.set("grp", $("#lnGrp").value);
    if ($("#lnLang").value) u.searchParams.set("lang", $("#lnLang").value);
    if (code) u.searchParams.set("g", code);
    u.searchParams.set("demo", "0");
    return u + ($("#lnLook").checked ? "#s=" + packed() : "");
  }
  let singleCode = newCode();
  function refreshLinks() {
    const name = $("#lnName").value.trim();
    const link = linkFor(name, singleCode);
    $("#lnOut").value = link;
    $("#lnWa").href = "https://wa.me/?text=" + encodeURIComponent(`${name ? "Dear " + name + ", " : ""}with the blessings of our elders, we warmly invite you to our wedding 🌸\n${C.bride.name} & ${C.groom.name}\n${link}`);
    const names = $("#lnBulk").value.split("\n").map(s => s.trim()).filter(Boolean);
    $("#lnBulkOut").value = names.length ? "Name\tCode\tLink\n" + names.map(n => { const c = newCode(); return `${n}\t${c}\t${linkFor(n, c)}`; }).join("\n") : "";
  }
  $$("#studio [data-pane=Links] input, #studio [data-pane=Links] select").forEach(i => i.addEventListener("input", refreshLinks));
  $("#lnName").addEventListener("input", () => (singleCode = newCode()));
  $("#lnBulk").addEventListener("change", refreshLinks);
  const copy = (txt, btn) => navigator.clipboard.writeText(txt).then(() => { const o = btn.textContent; btn.textContent = "Copied ✓"; setTimeout(() => (btn.textContent = o), 1500); });
  $("#lnCopy").onclick = e => copy($("#lnOut").value, e.target);
  $("#lnBulkCopy").onclick = e => copy($("#lnBulkOut").value, e.target);

  /* ---------- Share ---------- */
  function refreshShare() {
    sync();
    const link = base() + "?demo=0#s=" + packed();
    $("#shOut").value = link;
    $("#shWa").href = "https://wa.me/?text=" + encodeURIComponent("Have a look at this wedding invite design ✨\n" + link);
    const lk = { ...look }; if (musicIsBlob) lk.music = "";
    $("#shJson").value = `theme: "${state.theme}",\nlook: ${JSON.stringify(lk, null, 2)},`;
  }
  $("#shCopy").onclick = e => copy($("#shOut").value, e.target);
  $("#shJsonCopy").onclick = e => copy($("#shJson").value, e.target);
  $("#shReset").onclick = () => { if (confirm("Reset all Studio changes?")) location.href = base(); };

  /* ---------- reflect state into controls ---------- */
  function refresh() {
    $$("[data-theme-pick]").forEach(b => b.classList.toggle("on", b.dataset.themePick === state.theme));
    $("#stAccent").value = look.accent || getComputedStyle(document.documentElement).getPropertyValue("--accent").trim().slice(0, 7) || "#d9ab45";
    $$("[name=stOp]").forEach(r => (r.checked = r.value === look.opening));
    $("#stPetals").value = look.petals; $("#stDensity").value = look.density; $("#stDensityOut").textContent = look.density;
    $("#stThoranam").checked = look.thoranam;
    $("#stGanesha").checked = look.ganesha !== false;
    $("#stMusicUrl").value = musicIsBlob ? "" : look.music || "";
    $("#stVol").value = look.volume ?? .5; $("#stVolOut").textContent = Math.round((look.volume ?? .5) * 100) + "%";
    $("#stTo").value = state.to; $("#stFam").checked = state.fam; $("#stSide").value = state.side; $("#stGrp").value = state.grp; $("#stSeats").value = state.seats;
    $$("[data-lang]", studio).forEach(b => b.classList.toggle("on", b.dataset.lang === state.lang));
    drawSections();
  }
  addEventListener("DOMContentLoaded", () => { refresh(); if (p.get("admin") === "1") open("Links"); });
})();
