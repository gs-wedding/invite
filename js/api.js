/* =========================================================================
   Data layer: Google Apps Script when rsvp.endpoint is set, otherwise a
   local DEMO simulation (sample data + this browser's own submissions).
   ========================================================================= */
(() => {
  const C = window.WEDDING;
  const endpoint = () => (C.rsvp.endpoint || "").trim();
  const ls = {
    get(k, d) { try { const v = localStorage.getItem("wd:" + k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem("wd:" + k, JSON.stringify(v)); } catch (_) {} },
  };

  // Identity: invite code from the link (?g=) + a random per-device id.
  const params = new URLSearchParams(location.search);
  const code = (params.get("g") || "").replace(/[^A-Za-z0-9]/g, "").slice(0, 12);
  let device = ls.get("device");
  if (!device) { device = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); ls.set("device", device); }
  const who = () => ({ g: code, device });

  async function send(type, data) {
    const payload = { type, ...who(), ...data };
    if (endpoint()) {
      // Apps Script web apps do not return CORS headers on POST → fire-and-forget.
      await fetch(endpoint(), { method: "POST", mode: "no-cors", body: new URLSearchParams(payload) });
    } else {
      await new Promise(r => setTimeout(r, 400));
      const list = ls.get("demo:" + type, []);
      list.push({ ...payload, at: Date.now() });
      ls.set("demo:" + type, list);
      console.info("[DEMO] would send", type, payload);
    }
    return true;
  }

  async function get(action, extra = {}) {
    if (endpoint()) {
      const u = new URL(endpoint());
      u.searchParams.set("action", action);
      Object.entries({ ...who(), ...extra }).forEach(([k, v]) => u.searchParams.set(k, v));
      const r = await fetch(u.toString());
      return r.json();
    }
    return demoGet(action);
  }

  /* ---------- Demo simulation ---------- */
  const mine = type => ls.get("demo:" + type, []);
  function demoGet(action) {
    switch (action) {
      case "wishes":
        return [...mine("blessing").map(x => ({ name: x.name, message: x.message, kind: x.kind })).reverse(), ...C.sampleWishes];
      case "answers":
        return C.sampleQA;
      case "tug": {
        // One vote per person: sample counts + this browser's latest choice.
        const base = { bride: 48, groom: 45 };
        const last = mine("tug").pop();
        if (last) base[last.side]++;
        return base;
      }
      case "sangeeth": {
        const songs = Object.fromEntries(C.sangeeth.sample.map(s => [s.song, s.n]));
        let perf = C.sangeeth.samplePerformers;
        mine("sangeeth").forEach(x => { songs[x.song] = (songs[x.song] || 0) + 1; if (x.perform === "yes") perf++; });
        return { top: Object.entries(songs).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([song, n]) => ({ song, n })), performers: perf };
      }
      case "capsule":
        return { count: C.capsule.sampleCount + mine("letter").length };
      case "cities": {
        const c = { ...C.sampleCities };
        mine("rsvp").forEach(x => { if (x.city) c[x.city] = (c[x.city] || 0) + (+x.guests || 1); });
        return c;
      }
      case "predictions": {
        return C.predictions.map((p, i) => {
          const counts = p.options.map((_, j) => 8 + ((i * 7 + j * 13) % 17));
          const m = mine("predict").filter(x => +x.qi === i).pop();
          if (m) counts[+m.choice]++;
          return counts;
        });
      }
      case "quiz":
        return [
          ...mine("quiz").slice(-1).map(x => ({ name: x.name + " (you)", score: +x.score })),
          { name: "Vignesh", score: 5 }, { name: "Divya", score: 4 }, { name: "Hari", score: 3 },
        ].sort((a, b) => b.score - a.score);
      default:
        return null;
    }
  }

  window.API = { send, get, ls, who, code, device, isDemo: () => !endpoint() };
})();
