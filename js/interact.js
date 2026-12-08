/* =========================================================================
   Guest interaction: tug-of-war, Kili Josiyam, Who-said-it, Ask the couple,
   Sangeeth dedications, time capsule, cities, predictions, blessings, keepsake.
   ========================================================================= */
(() => {
  const { $, $$, t, C, state, fmt } = APP;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const visible = new Set();
  const vio = new IntersectionObserver(es => es.forEach(e => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id))));
  $$(".sec").forEach(s => vio.observe(s));
  const hash = s => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

  APP.addStrings({
    en: {
      tugHint: "Whose side are you on? Pick one — every guest adds one pull to the rope.",
      tugPick: "Which side are you on?", tugJoin: team => `Join ${team}`, tugYou: team => `You're pulling for ${team} 💪`,
      tugSwitch: "Changed your mind? Switch side", tugPeople: n => `${n} ${n === 1 ? "guest" : "guests"}`,
      tugClosed: (w, pay) => `🏆 ${w} wins! The other side owes ${pay}`, tugEnds: d => `Rope closes ${d}`,
      josiyam: "Kili Josiyam", josiyamHint: "Our wedding parrot has picked a fortune just for you",
      josAsk: "Ask the parrot 🦜", josShare: "Share my fortune", josFor: n => `Fortune for ${n}`,
      wsHint: "Bride or groom? Swipe or tap. No cheating, machi.", wsScore: (s, n) => `You got ${s} / ${n}!`,
      wsSave: "Post my score", wsBoard: "Leaderboard", wsRight: "Correct! 🎯", wsWrong: "Nope 😅",
      ask: "Ask the Couple", askHint: "Anonymous! Ask anything — we'll answer the best ones here.",
      askQ: "Your question", askBy: "Sign as (optional nickname)", askSend: "Send anonymously", askThanks: "Got it! Watch this space for the answer 👀",
      sangeeth: "Sangeeth Dedications", sangeethHint: "Request a song or sign up to perform on Sangeeth night 🎶",
      sSong: "Song", sFor: "Dedicated to", sNote: "A note (optional)", sPerform: "I'll perform it myself 🎤", sSend: "Dedicate",
      sTop: "Most requested", sPerf: n => `🎤 ${n} performances signed up so far`,
      capsule: "Time-Capsule Letters", sealed: "letters sealed",
      capSub: d => `Write a letter the couple will open only on their 1st anniversary — ${d}.`,
      cLetter: "Your letter to the couple", cSeal: "Seal my letter", cDone: "Sealed with wax 🕯️ — see you next year!",
      cities: "Coming From", citySum: (g, c) => `${g} guests travelling from ${c} places 🧳`,
      predictions: "Prediction Board", predHint: "Place your (totally serious) bets",
      wishes: "Blessings & Elders' Advice", kBless: "🌸 Blessing", kAdvice: "👵 Advice for married life",
      bMsg: "Your words", bSend: "Add to the wall", advice: "Advice",
    },
    ta: {
      tugHint: "நீங்கள் எந்தப் பக்கம்? ஒருவருக்கு ஒரு இழுப்பு!", tugPick: "நீங்கள் எந்தப் பக்கம்?", tugJoin: team => `${team} பக்கம் சேர்`,
      tugYou: team => `நீங்கள் ${team} பக்கம் 💪`, tugSwitch: "பக்கம் மாற்ற", tugPeople: n => `${n} பேர்`,
      tugClosed: (w, pay) => `🏆 ${w} வெற்றி!`, tugEnds: d => `${d} வரை`,
      josiyam: "கிளி ஜோசியம்", josiyamHint: "எங்கள் கல்யாணக் கிளி உங்களுக்காக ஒரு சீட்டு எடுத்துள்ளது",
      josAsk: "கிளியிடம் கேளுங்கள் 🦜", josShare: "பகிர்", josFor: n => `${n} அவர்களுக்கான பலன்`,
      ask: "மணமக்களிடம் கேளுங்கள்", askHint: "பெயர் தேவையில்லை! எதையும் கேளுங்கள்.", askQ: "உங்கள் கேள்வி",
      askBy: "புனைப்பெயர் (விருப்பம்)", askSend: "அனுப்பு", askThanks: "கிடைத்தது! பதிலுக்குக் காத்திருங்கள் 👀",
      sangeeth: "சங்கீத் பாடல் அர்ப்பணிப்பு", sangeethHint: "ஒரு பாடலைக் கேளுங்கள் அல்லது நீங்களே பாடுங்கள் 🎶",
      sSong: "பாடல்", sFor: "யாருக்காக", sNote: "குறிப்பு", sPerform: "நானே பாடுகிறேன் / ஆடுகிறேன் 🎤", sSend: "அர்ப்பணி",
      sTop: "அதிகம் கேட்கப்பட்டவை", sPerf: n => `🎤 ${n} நிகழ்ச்சிகள் பதிவாகியுள்ளன`,
      capsule: "கால-பெட்டகக் கடிதங்கள்", sealed: "கடிதங்கள் முத்திரையிடப்பட்டன",
      capSub: d => `மணமக்கள் முதல் திருமண நாளில் (${d}) மட்டுமே திறப்பார்கள்.`,
      cLetter: "மணமக்களுக்கு உங்கள் கடிதம்", cSeal: "முத்திரையிடு", cDone: "முத்திரையிடப்பட்டது 🕯️",
      cities: "எங்கிருந்து வருகிறார்கள்", citySum: (g, c) => `${c} ஊர்களிலிருந்து ${g} விருந்தினர்கள் 🧳`,
      predictions: "கணிப்புப் பலகை", predHint: "உங்கள் கணிப்பைச் சொல்லுங்கள்",
      wishes: "வாழ்த்துகளும் பெரியோர் அறிவுரையும்", kBless: "🌸 வாழ்த்து", kAdvice: "👵 இல்லற அறிவுரை",
      bMsg: "உங்கள் வார்த்தைகள்", bSend: "சுவரில் சேர்", advice: "அறிவுரை",
    },
  });

  /* ================= TUG OF WAR (one vote per person) ================= */
  // Each guest picks a side once. The rope leans towards the side with more people.
  // Changing side just moves their one vote (the Sheet keeps one row per guest).
  const tug = { totals: { bride: 0, groom: 0 }, side: API.ls.get("tugSide", null) };
  const tugClosed = () => Date.now() > new Date(C.tug.closes);
  function renderTug() {
    $("#tugTitle").textContent = C.tug.title;
    const box = $("#tugBox");
    box.innerHTML = `
      <div class="tug-teams"><b class="tb"></b><b class="tg"></b></div>
      <div class="rope"><div class="rope-line"></div><div class="mid"></div><div class="knot"><i></i></div></div>
      <div class="tug-counts"><span class="cb"></span><span class="cg"></span></div>
      <div class="tug-bar"><i></i></div>
      <div class="tug-actions"></div>
      <p class="tug-ends"></p>`;
    $(".tb", box).textContent = "👰 " + C.tug.teams.bride;
    $(".tg", box).textContent = C.tug.teams.groom + " 🤵";
    $(".tug-ends", box).textContent = t("tugEnds", fmt(C.tug.closes, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }));
    drawTugActions(); drawTugBar();
  }
  function drawTugActions() {
    const a = $("#tugBox .tug-actions");
    if (tugClosed()) {
      const w = tug.totals.bride >= tug.totals.groom ? C.tug.teams.bride : C.tug.teams.groom;
      a.innerHTML = `<p class="tug-win"></p>`; $(".tug-win", a).textContent = t("tugClosed", w, C.tug.loserPays); return;
    }
    if (!tug.side) {
      a.innerHTML = `<p class="tug-q"></p><div class="btn-row"><button class="btn join" data-side="bride"></button><button class="btn join groom" data-side="groom"></button></div>`;
      $(".tug-q", a).textContent = t("tugPick");
      $$("[data-side]", a).forEach(b => {
        b.textContent = t("tugJoin", C.tug.teams[b.dataset.side]);
        if (state.side === b.dataset.side) b.classList.add("suggest");   // their invite link's side
        b.onclick = () => joinSide(b.dataset.side);
      });
      return;
    }
    a.innerHTML = `<p class="tug-you"></p><button class="linkish"></button>`;
    $(".tug-you", a).textContent = t("tugYou", C.tug.teams[tug.side]);
    $(".linkish", a).textContent = t("tugSwitch");
    $(".linkish", a).onclick = () => joinSide(tug.side === "bride" ? "groom" : "bride");
  }
  async function joinSide(side) {
    const prev = tug.side;
    if (prev === side) return;
    if (prev) tug.totals[prev] = Math.max(0, tug.totals[prev] - 1);
    tug.totals[side]++;
    tug.side = side; API.ls.set("tugSide", side);
    const k = $("#tugBox .knot"); k.classList.remove("yank-bride", "yank-groom"); void k.offsetWidth; k.classList.add("yank-" + side);
    drawTugBar(); drawTugActions(); APP.burst(25);
    try { await API.send("tug", { side }); } catch (_) {}
  }
  function drawTugBar() {
    const { bride, groom } = tug.totals, total = bride + groom || 1;
    const pb = Math.round((bride / total) * 100);
    const box = $("#tugBox"); if (!box.querySelector(".knot")) return;
    // Exaggerate the difference so the knot visibly moves (clamped 12-88%).
    $(".knot", box).style.left = Math.max(12, Math.min(88, 50 + (groom - bride) / total * 50 * 3)) + "%";
    $(".tug-bar i", box).style.width = pb + "%";
    $(".cb", box).textContent = t("tugPeople", bride);
    $(".cg", box).textContent = t("tugPeople", groom);
  }
  async function pollTug() {
    try {
      const r = await API.get("tug");
      if (r) { tug.totals = { bride: +r.bride || 0, groom: +r.groom || 0 }; drawTugBar(); if (tugClosed()) drawTugActions(); }
    } catch (_) {}
  }
  setInterval(() => { if (visible.has("tug") && !document.hidden) pollTug(); }, 15000);

  /* ================= KILI JOSIYAM ================= */
  const PARROT = `<svg viewBox="0 0 120 120" class="parrot"><g>
      <path d="M58 100 L46 118 L54 118 L62 102Z" fill="#2e8b3d"/>
      <ellipse cx="62" cy="72" rx="22" ry="30" fill="#3fb24f"/>
      <path d="M52 60 Q40 80 50 98 Q62 90 64 70Z" fill="#2e8b3d"/>
      <circle cx="66" cy="38" r="17" fill="#43c057"/>
      <path d="M78 34 Q92 38 82 50 Q80 44 76 42Z" fill="#e8402a"/>
      <circle cx="70" cy="34" r="3.2" fill="#111"/><circle cx="71" cy="33" r="1" fill="#fff"/>
      <path d="M58 50 Q66 56 76 50" stroke="#111" stroke-width="2" fill="none"/>
    </g></svg>`;
  function renderJosiyam() {
    const box = $("#josiyamBox");
    const idx = hash(state.to || API.device) % C.fortunes.length;
    box.innerHTML = `
      <div class="jos-stage">
        <div class="cage"><div class="bars"></div><div class="perch"></div>${PARROT}</div>
        <div class="deck">${[0, 1, 2, 3, 4].map(i => `<div class="jcard" style="--i:${i}"></div>`).join("")}</div>
        <div class="fortune"><div class="f-inner"><div class="f-front">🦜</div><div class="f-back"><small></small><p></p></div></div></div>
      </div>
      <div class="btn-row"><button class="btn" id="josAsk"></button><a class="btn ghost" id="josShare" target="_blank" rel="noopener" hidden></a></div>`;
    $("#josAsk").textContent = t("josAsk");
    $("#josShare").textContent = t("josShare");
    $(".f-back small", box).textContent = t("josFor", state.to || "you");
    $(".f-back p", box).textContent = C.fortunes[idx];
    $("#josAsk").onclick = () => {
      const stage = $(".jos-stage", box);
      stage.classList.remove("go"); void stage.offsetWidth; stage.classList.add("go");
      setTimeout(() => { APP.burst(20); $("#josShare").hidden = false; }, 2200);
      const msg = `🦜 Kili Josiyam at ${C.bride.name} & ${C.groom.name}'s wedding says: "${C.fortunes[idx]}"\n${location.origin + location.pathname}`;
      $("#josShare").href = "https://wa.me/?text=" + encodeURIComponent(msg);
    };
  }

  /* ================= WHO SAID IT ================= */
  const ws = { i: 0, score: 0, done: false };
  function renderWhoSaid() {
    $("#wsTitle").textContent = C.whoSaid.title;
    ws.i = 0; ws.score = 0; ws.done = false;
    drawWs();
  }
  function drawWs() {
    const box = $("#wsBox"), Q = C.whoSaid.quotes;
    if (ws.i >= Q.length) {
      box.innerHTML = `<div class="ws-end"><h4></h4><form class="ws-save"><input name="name" maxlength="40" required><button class="btn"></button></form><h5></h5><ol class="board"></ol></div>`;
      $("h4", box).textContent = t("wsScore", ws.score, Q.length);
      $("input", box).value = state.to; $("input", box).placeholder = t("fName");
      $(".ws-save button", box).textContent = t("wsSave");
      $("h5", box).textContent = t("wsBoard");
      $(".ws-save", box).onsubmit = async e => {
        e.preventDefault();
        await API.send("quiz", { name: $("input", box).value.trim(), score: ws.score, total: Q.length, grp: state.grp });
        $(".ws-save", box).remove(); drawBoard();
      };
      drawBoard(); APP.burst(40); return;
    }
    box.innerHTML = `<p class="ws-count">${ws.i + 1} / ${Q.length}</p>
      <div class="ws-card"><span>“</span><p></p></div><p class="ws-flash"></p>
      <div class="ws-btns"><button class="btn" data-a="bride"></button><button class="btn" data-a="groom"></button></div>`;
    $(".ws-card p", box).textContent = Q[ws.i].q;
    $$("[data-a]", box).forEach(b => { b.textContent = (b.dataset.a === "bride" ? "← 👰 " : "") + APP.coupleName(b.dataset.a) + (b.dataset.a === "groom" ? " 🤵 →" : ""); b.onclick = () => answer(b.dataset.a); });
    // swipe
    const card = $(".ws-card", box); let x0 = null;
    card.onpointerdown = e => { x0 = e.clientX; card.setPointerCapture(e.pointerId); };
    card.onpointermove = e => { if (x0 != null) card.style.transform = `translateX(${e.clientX - x0}px) rotate(${(e.clientX - x0) / 20}deg)`; };
    card.onpointerup = e => { const dx = e.clientX - x0; x0 = null; card.style.transform = ""; if (Math.abs(dx) > 70) answer(dx < 0 ? "bride" : "groom"); };
  }
  function answer(a) {
    const box = $("#wsBox"), ok = C.whoSaid.quotes[ws.i].a === a;
    if (ok) ws.score++;
    $(".ws-flash", box).textContent = ok ? t("wsRight") : t("wsWrong");
    $(".ws-card", box).classList.add(a === "bride" ? "out-left" : "out-right");
    setTimeout(() => { ws.i++; drawWs(); }, 650);
  }
  async function drawBoard() {
    const ol = $("#wsBox .board"); if (!ol) return;
    const rows = (await API.get("quiz", { grp: state.grp })) || [];
    ol.innerHTML = "";
    rows.slice(0, 8).forEach(r => { const li = document.createElement("li"); li.textContent = `${r.name} — ${r.score}`; ol.append(li); });
  }

  /* ================= ASK THE COUPLE ================= */
  $("#askForm").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, fd = new FormData(f);
    if (!fd.get("question").trim()) return;
    if (await APP.submitWith(f, () => API.send("question", { question: fd.get("question").trim(), nick: fd.get("nick").trim() }))) {
      $(".form-status", f).textContent = t("askThanks"); f.reset();
    }
  });
  async function loadQA() {
    const qa = (await API.get("answers")) || [];
    const wall = $("#qaWall"); wall.innerHTML = "";
    qa.forEach((x, i) => {
      const d = document.createElement("div"); d.className = "chit"; d.style.setProperty("--r", ((i % 3) - 1) * 1.5 + "deg");
      d.innerHTML = `<p class="q"></p><p class="a"></p><small></small>`;
      $(".q", d).textContent = "Q: " + x.q; $(".a", d).textContent = x.a; $("small", d).textContent = "— " + (x.by || "Anonymous");
      wall.append(d);
    });
  }

  /* ================= SANGEETH ================= */
  function renderSangeeth() {
    $("#sForWhom").innerHTML = C.sangeeth.forWhom.map(w => `<option>${esc(w)}</option>`).join("");
  }
  async function loadSangeeth() {
    const r = await API.get("sangeeth"); if (!r) return;
    const max = Math.max(1, ...r.top.map(x => x.n));
    const box = $("#sangTop");
    box.innerHTML = `<h4></h4>${r.top.map(x => `<div class="chart-row"><span>${esc(x.song)}</span><div class="barw"><i style="width:${(x.n / max) * 100}%"></i></div><b>${x.n}</b></div>`).join("")}<p class="perf"></p>`;
    $("h4", box).textContent = "🎵 " + t("sTop");
    $(".perf", box).textContent = t("sPerf", r.performers);
  }
  $("#sangForm").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, fd = new FormData(f);
    const data = { song: fd.get("song").trim(), forWhom: fd.get("forWhom"), note: fd.get("note").trim(), perform: fd.get("perform") ? "yes" : "no", name: state.to };
    if (!data.song) return;
    if (await APP.submitWith(f, () => API.send("sangeeth", data))) { f.reset(); loadSangeeth(); APP.burst(15); }
  });

  /* ================= TIME CAPSULE ================= */
  async function loadCapsule() {
    $("#capsuleSub").textContent = t("capSub", fmt(C.capsule.opens + "T09:00:00+05:30", { day: "numeric", month: "long", year: "numeric" }));
    const r = await API.get("capsule"); if (r) $("#capsuleCount").textContent = r.count;
  }
  $("#capsuleForm").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, fd = new FormData(f);
    if (!fd.get("letter").trim()) return;
    if (await APP.submitWith(f, () => API.send("letter", { letter: fd.get("letter").trim(), name: fd.get("name").trim() || state.to }))) {
      $(".form-status", f).textContent = t("cDone"); f.reset();
      const w = $(".wax"); w.classList.remove("stamp"); void w.offsetWidth; w.classList.add("stamp");
      loadCapsule();
    }
  });
  $("#capsuleForm [name=name]").value = state.to;

  /* ================= CITIES ================= */
  async function loadCities() {
    const c = (await API.get("cities")) || {};
    const entries = Object.entries(c).filter(([k]) => k).sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((s, [, n]) => s + +n, 0), max = Math.max(1, ...entries.map(e => +e[1]));
    $("#citySummary").textContent = t("citySum", total, entries.length);
    $("#cityCloud").innerHTML = entries.map(([city, n]) => `<span class="city" style="--s:${(0.85 + (n / max) * 0.9).toFixed(2)}">📍 ${esc(city)} <b>${n}</b></span>`).join("");
  }

  /* ================= PREDICTIONS ================= */
  async function loadPredictions() {
    const counts = (await API.get("predictions")) || [];
    const box = $("#predList"); box.innerHTML = "";
    C.predictions.forEach((p, i) => {
      const voted = API.ls.get("pred" + i, null);
      const c = counts[i] || p.options.map(() => 0), tot = c.reduce((a, b) => a + b, 0) || 1;
      const card = document.createElement("div"); card.className = "pred form-card";
      card.innerHTML = `<h4></h4>` + p.options.map((o, j) => `<button class="opt ${voted === j ? "mine" : ""}" data-j="${j}"><i style="width:${voted != null ? (c[j] / tot) * 100 : 0}%"></i><span></span><b>${voted != null ? Math.round((c[j] / tot) * 100) + "%" : ""}</b></button>`).join("");
      $("h4", card).textContent = p.q;
      $$(".opt span", card).forEach((s, j) => (s.textContent = p.options[j]));
      $$(".opt", card).forEach(b => (b.onclick = async () => {
        API.ls.set("pred" + i, +b.dataset.j);
        await API.send("predict", { qi: i, choice: b.dataset.j });
        loadPredictions();
      }));
      box.append(card);
    });
  }

  /* ================= BLESSINGS WALL ================= */
  let wishes = [];
  function drawWishes() {
    const row = $("#wishRow"); row.innerHTML = "";
    const list = wishes.length < 4 ? [...wishes, ...wishes, ...wishes] : wishes;
    [...list, ...list].forEach(w => {
      const d = document.createElement("div"); d.className = "wish" + (w.kind === "advice" ? " advice" : "");
      d.innerHTML = (w.kind === "advice" ? `<em class="tag"></em>` : "") + "<p></p><b></b>";
      if (w.kind === "advice") $(".tag", d).textContent = "👵 " + t("advice");
      $("p", d).textContent = w.message; $("b", d).textContent = "— " + w.name;
      row.append(d);
    });
  }
  async function loadWishes() { try { wishes = (await API.get("wishes")) || C.sampleWishes; } catch (_) { wishes = C.sampleWishes; } drawWishes(); }
  APP.on("blessing", w => { wishes.unshift(w); drawWishes(); });
  $("#blessForm").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, fd = new FormData(f);
    const w = { name: fd.get("name").trim(), message: fd.get("message").trim(), kind: fd.get("kind") };
    if (!w.name || !w.message) return;
    if (await APP.submitWith(f, () => API.send("blessing", w))) { if (!API.isDemo()) APP.emit("blessing", w); else { wishes.unshift(w); drawWishes(); } f.reset(); APP.burst(20); }
  });
  $("#blessForm [name=name]").value = state.to;

  /* ================= KEEPSAKE (thamboolam card) ================= */
  $("#keepsakeBtn").onclick = async () => {
    const data = API.ls.get("rsvp", {}) || {};
    const name = data.name || state.to || "Dear Guest";
    await Promise.all(["48px 'Great Vibes'", "600 40px Cinzel", "30px 'Cormorant Garamond'", "40px 'Noto Serif Tamil'"].map(f => document.fonts.load(f).catch(() => {})));
    const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const x = cv.getContext("2d"), cs = getComputedStyle(document.documentElement);
    const v = n => cs.getPropertyValue(n).trim();
    x.fillStyle = v("--bg"); x.fillRect(0, 0, W, H);
    const rg = x.createRadialGradient(W / 2, 300, 50, W / 2, 300, 900); rg.addColorStop(0, v("--bg2")); rg.addColorStop(1, "transparent");
    x.fillStyle = rg; x.fillRect(0, 0, W, H);
    x.strokeStyle = v("--accent"); x.lineWidth = 6; x.strokeRect(40, 40, W - 80, H - 80); x.lineWidth = 2; x.strokeRect(62, 62, W - 124, H - 124);
    // thoranam
    for (let i = 0; i < 15; i++) {
      const lx = 90 + i * ((W - 180) / 14);
      x.fillStyle = i % 2 ? v("--flower") : v("--leaf");
      x.beginPath();
      if (i % 2) x.arc(lx, 92, 14, 0, 7); else x.ellipse(lx, 120, 13, 40, 0, 0, 7);
      x.fill();
    }
    x.textAlign = "center"; x.fillStyle = v("--accent");
    const g = await new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = "assets/ganesha.png"; });
    if (g && document.documentElement.classList.contains("no-ganesha") === false) {
      const gh = 150, gw = gh * g.width / g.height, oc = document.createElement("canvas"); oc.width = gw; oc.height = gh;
      const o = oc.getContext("2d"); o.drawImage(g, 0, 0, gw, gh); o.globalCompositeOperation = "source-in"; o.fillStyle = v("--accent"); o.fillRect(0, 0, gw, gh);
      x.drawImage(oc, W / 2 - gw / 2, 150);
    } else { x.font = "60px 'Noto Serif Tamil'"; x.fillText("உ", W / 2, 260); }
    x.font = "600 40px Cinzel"; x.fillText("THAMBOOLAM", W / 2, 340);
    x.fillStyle = v("--ink"); x.font = "italic 38px 'Cormorant Garamond'"; x.fillText("With heartfelt thanks to", W / 2, 470);
    const fit = (txt, size, font, y) => { do { x.font = `${size}px ${font}`; size -= 4; } while (x.measureText(txt).width > W - 220 && size > 30); x.fillText(txt, W / 2, y); };
    x.fillStyle = v("--accent-2"); fit(name, 120, "'Great Vibes'", 610);
    x.fillStyle = v("--ink"); x.font = "italic 38px 'Cormorant Garamond'"; x.fillText("for blessing the wedding of", W / 2, 720);
    x.fillStyle = v("--accent"); fit(`${C.bride.name} & ${C.groom.name}`, 130, "'Great Vibes'", 880);
    x.fillStyle = v("--muted"); x.font = "600 34px Cinzel";
    x.fillText(fmt(C.muhurtham.start, { day: "numeric", month: "long", year: "numeric" }).toUpperCase(), W / 2, 1000);
    x.font = "32px 'Cormorant Garamond'"; x.fillText(C.venue.name, W / 2, 1060);
    x.font = "30px serif"; x.fillText("🌼  🍃  🌼  🍃  🌼", W / 2, 1180);
    const img = $("#keepsakeImg");
    img.src = cv.toDataURL("image/png"); img.hidden = false;
    cv.toBlob(async blob => {
      const file = new File([blob], `thamboolam-${name.replace(/\W+/g, "-")}.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: "Thamboolam" }); return; } catch (_) {} }
      APP.download(blob, file.name);
    });
  };

  /* ================= wire up ================= */
  let loaded = false;
  APP.onRender(() => {
    renderTug(); renderJosiyam(); renderWhoSaid(); renderSangeeth();
    drawWishes();
    if (!loaded) { loaded = true; pollTug(); loadQA(); loadSangeeth(); loadCapsule(); loadCities(); loadPredictions(); loadWishes(); }
    else { loadCapsule(); loadCities(); loadPredictions(); loadSangeeth(); }
  });
  APP.on("rsvp", () => loadCities());
})();
