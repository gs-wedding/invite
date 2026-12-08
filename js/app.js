/* =========================================================================
   Core: rendering, effects, RSVP. Exposes window.APP for the other modules.
   URL params (all optional):
     ?to=Ravi%20Uncle  &fam=1  &side=bride|groom  &seats=3  &grp=college  &g=INVITECODE
     &theme=silk|malligai|night|envelope|brass|rose   &lang=en|ta   &demo=0|1   &admin=1
     #s=...   Studio settings packed by the "Share" tab
   ========================================================================= */
(() => {
  const C = window.WEDDING;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const params = new URLSearchParams(location.search);
  const THEMES = ["silk", "malligai", "night", "envelope", "brass", "rose"];
  const pick = (v, allowed, d) => (allowed.includes(v) ? v : d);

  // Studio overrides packed into the URL hash (#s=base64 JSON)
  let shared = {};
  try { const m = location.hash.match(/s=([^&]+)/); if (m) shared = JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g, "+").replace(/_/g, "/"))))); } catch (_) {}
  const look = { ...C.look, ...(shared.look || {}) };
  if (shared.content) deepMerge(C, shared.content);
  function deepMerge(t, s) { Object.keys(s).forEach(k => { if (s[k] && typeof s[k] === "object" && !Array.isArray(s[k])) deepMerge(t[k] = t[k] || {}, s[k]); else t[k] = s[k]; }); }

  const state = {
    theme: pick(params.get("theme") || shared.theme, THEMES, C.theme),
    lang: pick(params.get("lang") || shared.lang, ["en", "ta"], C.lang),
    to: (params.get("to") || "").trim().slice(0, 60),
    fam: params.get("fam") === "1",
    side: pick(params.get("side"), ["bride", "groom"], "both"),
    grp: (params.get("grp") || "").trim().toLowerCase(),
    seats: Math.max(1, Math.min(C.rsvp.maxGuests, parseInt(params.get("seats"), 10) || C.rsvp.maxGuests)),
  };

  /* ---------------- i18n ---------------- */
  const T = {
    en: {
      tapOpen: "Tap to open", invocation: "Sri Ganeshaya Namaha", muhurtham: "Muhurtham",
      saveDate: "Save the Date", scratchHint: "Scratch the gold to reveal our big day",
      day: "Day", month: "Month", year: "Year", days: "Days", hours: "Hours", mins: "Mins", secs: "Secs",
      addCal: "Add to Google Calendar", icsAll: "Download all events (.ics)",
      events: "The Celebrations", rituals: "The Rituals", ritualsHint: "Tap a card to know what's happening on stage",
      family: "Our Families", brideSide: "Bride's family", groomSide: "Groom's family",
      venue: "The Venue", directions: "Get directions",
      rsvp: "Will you bless us with your presence?", fName: "Your name", fPhone: "Phone (optional)", fCity: "Coming from (city)",
      fAttend: "Will you attend?", yes: "Joyfully accept", no: "Regretfully decline",
      fGuests: "Number of guests (including you)", fEvents: "Which events will you join?", fExcited: "What are you most excited for?",
      fMsg: "A blessing or wish for the couple", send: "Send RSVP", thanks: "Nandri!", close: "Close", keepsake: "Get my thamboolam card",
      dayN: n => `Day ${n}`, dear: n => `Dear ${n}${state.fam ? " & family" : ""},`,
      gateDear: n => `${n}, you are invited`,
      inviteLine: inv => `${inv} request the pleasure of your company at the wedding of`,
      deadline: d => `Kindly respond by ${d}`, addThis: "+ Add to calendar", tapFlip: "TAP ↻",
      sending: "Sending…", sent: "Received with love!", err: "Couldn't send — please try again.",
      needName: "Please tell us your name 🙏", needAttend: "Please choose whether you can attend",
      thanksYes: n => `We can't wait to see you${n ? ", " + n : ""}! Your seat at the virundhu is reserved.`,
      thanksNo: n => `We'll miss you${n ? ", " + n : ""}! Thank you for your blessings.`,
      already: n => `We already have your RSVP${n ? ", " + n : ""} — submitting again will update it.`,
      married: "Just married! 🎉", call: "For any help:",
    },
    ta: {
      tapOpen: "திறக்க தொடவும்", invocation: "ஸ்ரீ கணேசாய நம:", muhurtham: "முகூர்த்தம்",
      saveDate: "சுப தினம்", scratchHint: "தங்கத்தைச் சுரண்டி எங்கள் திருநாளைக் காணுங்கள்",
      day: "தேதி", month: "மாதம்", year: "ஆண்டு", days: "நாட்கள்", hours: "மணி", mins: "நிமிடம்", secs: "வினாடி",
      addCal: "கூகுள் நாட்காட்டியில் சேர்", icsAll: "அனைத்து நிகழ்வுகளும் (.ics)",
      events: "திருமண நிகழ்ச்சிகள்", rituals: "சடங்குகள்", ritualsHint: "ஒவ்வொரு சடங்கின் பொருளை அறிய அட்டையைத் தொடவும்",
      family: "எங்கள் குடும்பத்தினர்", brideSide: "மணமகள் வீட்டார்", groomSide: "மணமகன் வீட்டார்",
      venue: "திருமண மண்டபம்", directions: "வழி காட்டு",
      rsvp: "தங்கள் வருகையை உறுதி செய்யுங்கள்", fName: "உங்கள் பெயர்", fPhone: "தொலைபேசி (விருப்பம்)", fCity: "எந்த ஊரிலிருந்து வருகிறீர்கள்?",
      fAttend: "வருகிறீர்களா?", yes: "மகிழ்ச்சியுடன் வருகிறோம்", no: "வர இயலவில்லை",
      fGuests: "வருபவர்கள் எண்ணிக்கை", fEvents: "எந்த நிகழ்ச்சிகளுக்கு வருகிறீர்கள்?", fExcited: "எதற்காக அதிகம் காத்திருக்கிறீர்கள்?",
      fMsg: "மணமக்களுக்கு உங்கள் வாழ்த்து", send: "அனுப்பு", thanks: "நன்றி!", close: "மூடு", keepsake: "என் தாம்பூல அட்டை",
      dayN: n => `நாள் ${n}`, dear: n => `அன்புள்ள ${n}${state.fam ? " குடும்பத்தினருக்கு" : ""},`,
      gateDear: n => `${n}, உங்களுக்கு அழைப்பு`,
      inviteLine: inv => `${inv} அன்புடன் அழைக்கும் திருமண விழா`,
      deadline: d => `${d} க்குள் பதில் அளிக்கவும்`, addThis: "+ நாட்காட்டியில் சேர்", tapFlip: "தொடவும் ↻",
      sending: "அனுப்புகிறோம்…", sent: "அன்புடன் பெற்றோம்!", err: "அனுப்ப முடியவில்லை — மீண்டும் முயலவும்.",
      needName: "உங்கள் பெயரைக் குறிப்பிடவும் 🙏", needAttend: "வருகையைத் தேர்ந்தெடுக்கவும்",
      thanksYes: n => `உங்களைக் காணக் காத்திருக்கிறோம்${n ? ", " + n : ""}!`,
      thanksNo: n => `உங்களை மிஸ் செய்வோம்${n ? ", " + n : ""}! உங்கள் ஆசிக்கு நன்றி.`,
      already: n => `உங்கள் பதில் ஏற்கனவே கிடைத்துள்ளது${n ? ", " + n : ""} — மீண்டும் அனுப்பினால் புதுப்பிக்கப்படும்.`,
      married: "திருமணம் இனிதே நிறைவுற்றது! 🎉", call: "உதவிக்கு:",
    },
  };
  const t = (k, ...a) => { const v = T[state.lang][k] ?? T.en[k] ?? k; return typeof v === "function" ? v(...a) : v; };
  const addStrings = s => Object.keys(s).forEach(l => Object.assign(T[l], s[l]));
  const L = obj => (obj && typeof obj === "object" ? obj[state.lang] || obj.en : obj);
  const locale = () => (state.lang === "ta" ? "ta-IN" : "en-IN");
  const fmt = (iso, o) => new Intl.DateTimeFormat(locale(), { timeZone: "Asia/Kolkata", ...o }).format(new Date(iso));
  const fmtTime = iso => fmt(iso, { hour: "numeric", minute: "2-digit" });
  const coupleName = w => (state.lang === "ta" ? C[w].ta : C[w].name);

  /* ---------------- SVG decor ---------------- */
  const SVG = {
    thoranam() {
      const n = 22, w = 1000, yAt = x => { const u = x / w; return (1 - u) ** 2 * 6 + 2 * (1 - u) * u * 34 + u * u * 6; };
      let s = `<svg viewBox="0 0 ${w} 110" preserveAspectRatio="none"><path d="M0 6 Q500 62 1000 6" stroke="var(--accent)" stroke-width="2" fill="none"/>`;
      for (let i = 0; i <= n; i++) {
        const x = (i + .5) * (w / (n + 1)), y = yAt(x);
        s += i % 2 === 0
          ? `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="leaf" style="animation-delay:${(i * .17).toFixed(2)}s"><path d="M0 0 C13 18 11 52 0 74 C-11 52 -13 18 0 0Z" fill="var(--leaf)"/><path d="M0 4 L0 70" stroke="rgba(255,255,255,.35)" stroke-width="1.2"/></g></g>`
          : `<g transform="translate(${x.toFixed(1)} ${(y + 12).toFixed(1)})"><circle r="11" fill="var(--flower)"/><circle r="6.5" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="2" stroke-dasharray="2 2"/><circle r="3" fill="var(--flower-2)"/></g>`;
      }
      return s + "</svg>";
    },
    gopuram() {
      let s = `<svg viewBox="0 0 300 300" fill="var(--accent)" stroke="var(--accent)"><rect x="40" y="240" width="220" height="60"/><path d="M130 300 V265 Q150 245 170 265 V300Z" fill="var(--bg)"/>`;
      let y = 240;
      for (let k = 0; k < 6; k++) {
        const wb = 200 - k * 24, wt = wb - 16, h = 24, cx = 150;
        s += `<polygon points="${cx - wb / 2},${y} ${cx + wb / 2},${y} ${cx + wt / 2},${y - h} ${cx - wt / 2},${y - h}"/>`;
        for (let j = -2; j <= 2; j++) s += `<rect x="${cx + j * (wt / 6) - 4}" y="${y - h + 6}" width="8" height="12" fill="var(--bg)" stroke="none"/>`;
        y -= h + 2;
      }
      s += `<path d="M95 ${y} Q150 ${y - 50} 205 ${y} Z"/>`;
      for (let j = -2; j <= 2; j++) { const x = 150 + j * 18; s += `<circle cx="${x}" cy="${y - 34 + Math.abs(j) * 8}" r="5"/><path d="M${x} ${y - 39 + Math.abs(j) * 8} l0 -10" stroke-width="2"/>`; }
      return s + "</svg>";
    },
    jasmine() {
      // Hanging strings of jasmine buds with a few orange kanakambaram flowers.
      let s = `<svg viewBox="0 0 120 420">`;
      [20, 60, 100].forEach((x, k) => {
        const len = 260 + k * 50;
        s += `<g class="strand" style="animation-delay:${k * .6}s"><path d="M${x} 0 V${len}" stroke="var(--leaf)" stroke-width="1"/>`;
        for (let y = 10; y < len; y += 14) {
          const orange = (y / 14 + k) % 7 === 0;
          s += orange
            ? `<circle cx="${x}" cy="${y}" r="5" fill="#f58b2a"/>`
            : `<ellipse cx="${x + (y % 28 ? 3 : -3)}" cy="${y}" rx="3.4" ry="6" fill="#fffdf4" stroke="#e8e0c4" stroke-width=".6" transform="rotate(${y % 28 ? 25 : -25} ${x} ${y})"/>`;
        }
        s += `<circle cx="${x}" cy="${len + 8}" r="6" fill="#f58b2a"/></g>`;
      });
      return s + "</svg>";
    },
    lamp(flames = 3) {
      const fx = flames === 5 ? [10, 30, 50, 70, 90] : [16, 50, 84];
      return `<svg viewBox="0 0 100 240" class="lamp-svg">
        <defs><linearGradient id="brass" x1="0" x2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".7"/><stop offset=".5" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".6"/></linearGradient>
        <radialGradient id="fl"><stop offset="0" stop-color="#fff6c8"/><stop offset=".6" stop-color="#ffb43a"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient></defs>
        <g fill="url(#brass)">
          <path d="M50 8 C58 18 58 28 50 34 C42 28 42 18 50 8Z"/><rect x="47" y="34" width="6" height="40"/>
          <path d="M4 74 Q50 100 96 74 L90 74 Q50 92 10 74Z"/><path d="M6 72 H94 Q50 98 6 72Z"/>
          <rect x="45" y="90" width="10" height="110"/><ellipse cx="50" cy="120" rx="12" ry="5"/><ellipse cx="50" cy="160" rx="14" ry="6"/>
          <path d="M14 228 Q50 196 86 228 L92 236 H8Z"/>
        </g>
        <g fill="url(#fl)">${fx.map((x, i) => `<ellipse class="flame" data-wick="${i}" cx="${x}" cy="${x === 50 ? 60 : 62}" rx="6" ry="13" style="animation-delay:${i * .06}s"/>`).join("")}</g>${fx.map((x, i) => `<circle class="wick" data-wick="${i}" cx="${x}" cy="74" r="9" fill="transparent"/>`).join("")}</svg>`;
    },
  };
  function paintSvgs(root = document) { $$("[data-svg]", root).forEach(el => (el.innerHTML = SVG[el.dataset.svg]())); }
  paintSvgs();

  /* ---------------- Look (theme, accent, sections, thoranam) ---------------- */
  function applyLook() {
    const html = document.documentElement;
    html.dataset.theme = state.theme;
    html.lang = state.lang;
    look.accent ? html.style.setProperty("--accent", look.accent) : html.style.removeProperty("--accent");
    html.style.setProperty("--envelope", look.envelopeColor || "#4f5b3a");
    html.classList.toggle("no-thoranam", !look.thoranam);
    html.classList.toggle("no-ganesha", look.ganesha === false);
    $('meta[name="theme-color"]').content = getComputedStyle(html).getPropertyValue("--bg").trim() || "#5a0f1f";
    applySections();
  }
  function applySections() {
    const main = $("#main"), footer = $(".footer");
    look.order.forEach(id => { const s = document.getElementById(id); if (s) main.insertBefore(s, footer); });
    $$(".sec").forEach(s => {
      let hide = look.hidden.includes(s.id);
      if (s.hasAttribute("data-group-only") && state.grp !== (C.whoSaid.group || "").toLowerCase()) hide = true;
      s.hidden = hide;
    });
    // alternate backgrounds on visible sections only
    $$(".sec:not([hidden])").forEach((s, i) => s.classList.toggle("alt", i % 2 === 1));
  }

  /* ---------------- Render content ---------------- */
  const hooks = [];
  function render() {
    applyLook();
    $$("[data-i18n]").forEach(el => (el.textContent = t(el.dataset.i18n)));
    $$("[data-bind=bride]").forEach(el => (el.textContent = coupleName("bride")));
    $$("[data-bind=groom]").forEach(el => (el.textContent = coupleName("groom")));

    $("#blessing").textContent = L(C.blessing);
    $("#dear").textContent = state.to ? t("dear", state.to) : "";
    $("#inviteLine").textContent = t("inviteLine", L(C.inviters[state.side]));
    $("#brideParents").textContent = state.lang === "ta" ? C.bride.parentsTa : C.bride.parents;
    $("#groomParents").textContent = state.lang === "ta" ? C.groom.parentsTa : C.groom.parents;
    const m = C.muhurtham;
    $("#heroDate").textContent = fmt(m.start, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    $("#heroTime").textContent = `${fmtTime(m.start)} – ${fmtTime(m.end)} · ${L(m.details)}`;
    $("#tamilDate").textContent = m.tamilDate;
    $("#sDay").textContent = fmt(m.start, { day: "2-digit" });
    $("#sMonth").textContent = fmt(m.start, { month: "short" });
    $("#sYear").textContent = fmt(m.start, { year: "numeric" });
    $("#gcalMain").href = gcalLink({ title: "Muhurtham", start: m.start, end: m.end, desc: L(m.details) });

    const days = [...new Set(C.events.map(e => e.day))];
    $("#eventDays").innerHTML = "";
    $("#eventDays").style.setProperty("--cols", Math.min(days.length, 3));
    days.forEach(d => {
      const evs = C.events.filter(e => e.day === d);
      const col = document.createElement("div");
      col.className = "reveal";
      col.innerHTML = `<div class="day-head"></div><div class="day-date"></div><div class="timeline"></div>`;
      col.querySelector(".day-head").textContent = t("dayN", d);
      col.querySelector(".day-date").textContent = fmt(evs[0].start, { weekday: "long", day: "numeric", month: "long" });
      evs.forEach(e => {
        const card = document.createElement("article");
        card.className = "ev" + (e.highlight ? " highlight" : "");
        card.innerHTML = `<div class="ev-time"></div><h4></h4><div class="ta"></div><p></p><a target="_blank" rel="noopener"></a>`;
        card.querySelector(".ev-time").textContent = `${e.icon || ""} ${fmtTime(e.start)} – ${fmtTime(e.end)}`;
        card.querySelector("h4").textContent = state.lang === "ta" ? e.ta : e.title;
        card.querySelector(".ta").textContent = state.lang === "ta" ? e.title : e.ta;
        card.querySelector("p").textContent = e.desc;
        const a = card.querySelector("a"); a.textContent = t("addThis"); a.href = gcalLink(e);
        col.querySelector(".timeline").append(card);
      });
      $("#eventDays").append(col);
    });

    $("#ritualGrid").innerHTML = "";
    C.rituals.forEach(r => {
      const b = document.createElement("button");
      b.className = "ritual reveal"; b.type = "button";
      b.innerHTML = `<div class="ritual-inner"><div class="ritual-face front"><b></b><span></span><i></i></div><div class="ritual-face back"></div></div>`;
      b.querySelector("b").textContent = state.lang === "ta" ? r.ta : r.name;
      b.querySelector("span").textContent = state.lang === "ta" ? r.name : r.ta;
      b.querySelector("i").textContent = t("tapFlip");
      b.querySelector(".back").textContent = r.desc;
      b.onclick = () => b.classList.toggle("flipped");
      $("#ritualGrid").append(b);
    });

    const list = (el, items) => { el.innerHTML = ""; items.forEach(x => { const li = document.createElement("li"); li.textContent = x; el.append(li); }); };
    list($("#famBride"), C.families.bride);
    list($("#famGroom"), C.families.groom);
    $("#coupleNote").textContent = L(C.note);
    $("#venueName").textContent = C.venue.name;
    $("#venueAddr").textContent = C.venue.address;
    list($("#venueNotes"), C.venue.notes);
    $("#directions").href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(C.venue.name + ", " + C.venue.address);
    const mapSrc = "https://www.google.com/maps?q=" + encodeURIComponent(C.venue.mapQuery) + "&output=embed";
    if ($("#venueMap").src !== mapSrc) $("#venueMap").src = mapSrc;
    $("#contacts").textContent = t("call") + " " + C.contacts.map(c => `${c.name} · ${c.phone}`).join("   |   ");
    $("#hashtag").textContent = (C.bride.name + "Weds" + C.groom.name).replace(/\s/g, "");
    document.title = `${C.bride.name} weds ${C.groom.name}`;

    renderForm();
    hooks.forEach(fn => { try { fn(); } catch (e) { console.error(e); } });
    observeReveals();
    drawScratch();
  }

  /* ---------------- Calendar ---------------- */
  const utc = iso => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  function gcalLink(e) {
    const u = new URL("https://calendar.google.com/calendar/render");
    u.searchParams.set("action", "TEMPLATE");
    u.searchParams.set("text", `${e.title} · ${C.bride.name} & ${C.groom.name}`);
    u.searchParams.set("dates", `${utc(e.start)}/${utc(e.end)}`);
    u.searchParams.set("location", `${C.venue.name}, ${C.venue.address}`);
    u.searchParams.set("details", e.desc || "");
    return u.toString();
  }
  $("#icsAll").onclick = () => {
    const esc = s => String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//wedding-site//EN", "CALSCALE:GREGORIAN"];
    C.events.forEach((e, i) => lines.push("BEGIN:VEVENT", `UID:${utc(e.start)}-${i}@wedding`, `DTSTAMP:${utc(new Date().toISOString())}`,
      `DTSTART:${utc(e.start)}`, `DTEND:${utc(e.end)}`, `SUMMARY:${esc(e.title + " · " + C.bride.name + " & " + C.groom.name)}`,
      `LOCATION:${esc(C.venue.name + ", " + C.venue.address)}`, `DESCRIPTION:${esc(e.desc)}`, "END:VEVENT"));
    lines.push("END:VCALENDAR");
    download(new Blob([lines.join("\r\n")], { type: "text/calendar" }), `${C.bride.name}-${C.groom.name}-wedding.ics`);
  };
  function download(blob, name) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  /* ---------------- Petals ---------------- */
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const petalBox = $("#petals");
  const PETALS = {
    marigold: ["#f29a1d", "#ffd34d", "#e8590c"],
    jasmine: ["#ffffff", "#fffbe8", "#f6f1d8"],
    rose: ["#e8a0a8", "#f4c2c2", "#c94f62"],
    sparks: ["--accent", "#fff3c4", "#ffffff"],
  };
  const AUTO = { silk: "marigold", malligai: "jasmine", night: "sparks", envelope: "rose", brass: "marigold", rose: "rose" };
  function petal() {
    const kind = look.petals === "auto" ? AUTO[state.theme] : look.petals;
    if (kind === "none") return;
    const p = document.createElement("i");
    const pal = PETALS[kind], c = pal[Math.floor(Math.random() * pal.length)];
    const col = c.startsWith("--") ? getComputedStyle(document.documentElement).getPropertyValue(c) : c;
    p.className = "petal" + (kind === "sparks" || Math.random() < .3 ? " round" : "");
    p.style.background = col;
    if (kind === "sparks") p.style.boxShadow = "0 0 8px " + col;
    p.style.left = Math.random() * 100 + "vw";
    p.style.setProperty("--sway", (Math.random() * 120 - 60).toFixed(0) + "px");
    p.style.animationDuration = 6 + Math.random() * 6 + "s";
    p.addEventListener("animationend", () => p.remove());
    petalBox.append(p);
  }
  function burst(n) { if (reduced) return; for (let i = 0; i < n; i++) setTimeout(petal, i * 40); }
  if (!reduced) setInterval(() => { if (!document.hidden && petalBox.childElementCount < look.density) petal(); }, 1400);

  /* ---------------- Scratch card ---------------- */
  let scratched = false;
  function drawScratch(reset) {
    const cv = $("#scratchCanvas");
    if (reset) { scratched = false; cv.classList.remove("done"); }
    if (scratched) return;
    const r = cv.getBoundingClientRect(), dpr = devicePixelRatio || 1;
    if (!r.width) return;
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    const ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
    const gold = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    const g = ctx.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, gold); g.addColorStop(.45, "#fff1c1"); g.addColorStop(.55, gold); g.addColorStop(1, "#8a6420");
    ctx.fillStyle = g; ctx.fillRect(0, 0, r.width, r.height);
    ctx.fillStyle = "rgba(0,0,0,.08)";
    for (let x = 10; x < r.width; x += 26) for (let y = 10; y < r.height; y += 26) { ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill(); }
    ctx.fillStyle = "rgba(60,30,0,.75)"; ctx.textAlign = "center";
    ctx.font = `600 18px ${state.lang === "ta" ? "Noto Serif Tamil" : "Cinzel"}, serif`;
    ctx.fillText(state.lang === "ta" ? "✦ இங்கே சுரண்டவும் ✦" : "✦ SCRATCH HERE ✦", r.width / 2, r.height / 2 + 6);
  }
  (() => {
    const cv = $("#scratchCanvas"); let down = false, moves = 0, last = null;
    const scratch = e => {
      if (!down || scratched) return;
      const r = cv.getBoundingClientRect(), ctx = cv.getContext("2d"), dpr = devicePixelRatio || 1;
      const pt = [e.clientX - r.left, e.clientY - r.top];
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 44; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(...(last || pt)); ctx.lineTo(...pt); ctx.stroke();
      last = pt;
      if (++moves % 6 === 0) {
        const d = ctx.getImageData(0, 0, cv.width, cv.height).data; let clear = 0;
        for (let i = 3; i < d.length; i += 64) if (d[i] === 0) clear++;
        if (clear / (d.length / 64) > .45) { scratched = true; cv.classList.add("done"); burst(70); }
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    cv.addEventListener("pointerdown", e => { down = true; last = null; cv.setPointerCapture(e.pointerId); scratch(e); });
    cv.addEventListener("pointermove", scratch);
    cv.addEventListener("pointerup", e => { scratch(e); down = false; last = null; });
    addEventListener("resize", () => drawScratch());
  })();

  /* ---------------- Countdown ---------------- */
  function tick() {
    const diff = new Date(C.muhurtham.start) - Date.now();
    if (diff <= 0) { $("#countdown").textContent = t("married"); return; }
    const s = Math.floor(diff / 1000);
    $("#cdD").textContent = Math.floor(s / 86400);
    $("#cdH").textContent = String(Math.floor(s / 3600) % 24).padStart(2, "0");
    $("#cdM").textContent = String(Math.floor(s / 60) % 60).padStart(2, "0");
    $("#cdS").textContent = String(s % 60).padStart(2, "0");
  }
  tick(); setInterval(tick, 1000);

  /* ---------------- Reveal on scroll ---------------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  function observeReveals() { $$(".reveal:not(.in)").forEach(el => io.observe(el)); }

  /* ---------------- Form helpers ---------------- */
  function pills(fs, name, opts, type) {
    $$(".pill", fs).forEach(p => p.remove());
    opts.forEach(o => {
      const l = document.createElement("label"); l.className = "pill";
      l.innerHTML = `<input type="${type}" name="${name}"><span></span>`;
      l.querySelector("input").value = o; l.querySelector("span").textContent = o;
      fs.append(l);
    });
  }
  async function submitWith(form, fn) {
    const status = $(".form-status", form), btn = $("button[type=submit]", form);
    btn.disabled = true; status.textContent = t("sending");
    try { await fn(); status.textContent = t("sent"); return true; }
    catch (e) { console.error(e); status.textContent = t("err"); return false; }
    finally { btn.disabled = false; }
  }

  /* ---------------- RSVP ---------------- */
  const form = $("#rsvpForm");
  function renderForm() {
    const keep = new FormData(form);
    pills($("#fEvents"), "days", C.rsvp.events, "checkbox");
    pills($("#fExcited"), "excited", C.rsvp.excited, "radio");
    keep.getAll("days").forEach(v => { const i = $$(`[name=days]`).find(i => i.value === v); if (i) i.checked = true; });
    const ex = keep.get("excited"); if (ex) { const i = $$(`[name=excited]`).find(i => i.value === ex); if (i) i.checked = true; }
    $("#fGuests").max = state.seats;
    $("#cityList").innerHTML = Object.keys(C.sampleCities).map(c => `<option value="${c.replace(/"/g, "")}">`).join("");
    $("#rsvpDeadline").textContent = t("deadline", fmt(C.rsvp.deadline + "T23:59:00+05:30", { day: "numeric", month: "long" }));
    if (!$("#fName").value && state.to) $("#fName").value = state.to;
    const prev = API.ls.get("rsvp", null);
    $("#alreadyNote").hidden = !prev;
    if (prev) $("#alreadyNote").textContent = t("already", prev.name);
  }
  $$(".stepper button").forEach(b => (b.onclick = () => {
    const i = $("#fGuests"); i.value = Math.min(state.seats, Math.max(1, +i.value + +b.dataset.step));
  }));
  form.addEventListener("change", e => { if (e.target.name === "attending") $(".if-yes").classList.toggle("off", e.target.value === "No"); });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const fd = new FormData(form), status = $("#formStatus");
    if (!fd.get("name")?.trim()) { status.textContent = t("needName"); $("#fName").focus(); return; }
    if (!fd.get("attending")) { status.textContent = t("needAttend"); return; }
    const data = {
      name: fd.get("name").trim(), phone: fd.get("phone") || "", city: (fd.get("city") || "").trim(),
      attending: fd.get("attending"), guests: fd.get("attending") === "Yes" ? fd.get("guests") : 0,
      days: fd.getAll("days").join(" | "), excited: fd.get("excited") || "",
      message: (fd.get("message") || "").trim(), invitedAs: state.to, side: state.side, theme: state.theme, lang: state.lang,
    };
    const ok = await submitWith(form, () => API.send("rsvp", data));
    if (!ok) return;
    API.ls.set("rsvp", data);
    if (data.message) APP.emit("blessing", { name: data.name, message: data.message, kind: "blessing" });
    APP.emit("rsvp", data);
    $("#thanksMsg").textContent = data.attending === "Yes" ? t("thanksYes", data.name) : t("thanksNo", data.name);
    $("#keepsakeImg").hidden = true;
    $("#thanks").hidden = false; burst(80);
    renderForm();
  });
  $("#closeThanks").onclick = () => ($("#thanks").hidden = true);

  /* ---------------- Music ---------------- */
  let audio = null;
  function setMusic(src) {
    if (audio) { audio.pause(); audio = null; }
    $("#musicBtn").classList.remove("playing");
    $("#musicBtn").hidden = !src;
    if (src) { audio = new Audio(src); audio.loop = true; audio.volume = look.volume ?? .5; }
  }
  function playMusic() {
    if (!audio) return;
    audio.volume = look.volume ?? .5;
    audio.play().then(() => $("#musicBtn").classList.add("playing")).catch(() => {});
  }
  $("#musicBtn").onclick = () => {
    if (!audio) return;
    if (audio.paused) playMusic(); else { audio.pause(); $("#musicBtn").classList.remove("playing"); }
  };
  setMusic(look.music);

  /* ---------------- Events bus ---------------- */
  const bus = {};
  const on = (ev, fn) => (bus[ev] = bus[ev] || []).push(fn);
  const emit = (ev, d) => (bus[ev] || []).forEach(fn => fn(d));

  window.APP = {
    C, state, look, shared, THEMES, $, $$, t, L, fmt, addStrings, coupleName, render, applyLook, applySections,
    onRender: fn => hooks.push(fn), burst, paintSvgs, SVG, drawScratch, setMusic, playMusic, download, pills,
    submitWith, on, emit, params, get audio() { return audio; },
    afterOpen() { document.body.classList.remove("locked"); burst(50); playMusic(); },
  };
  document.body.classList.add("locked");
  // First render after all modules have registered their hooks.
  addEventListener("DOMContentLoaded", render);
})();
