// Records a full walkthrough of the wedding site (demo mode) to video.
const path = require("path");
const { chromium } = require("playwright");
const OUT = path.join(__dirname, "out");
const W = 430, H = 900;
const BASE = (process.env.SITE_URL || process.argv[2] || "http://localhost:8766").replace(/\/$/, "");
const URL = `${BASE}/?to=Ravi%20%26%20family&side=groom&grp=college&seats=3`;

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: W, height: H }, deviceScaleFactor: 2, hasTouch: false,
    recordVideo: { dir: OUT, size: { width: W, height: H } }   // Playwright captures at viewport size; upscale later with ffmpeg,
  });
  const page = await ctx.newPage();
  const wait = ms => page.waitForTimeout(ms);
  const step = async (name, fn) => { try { await fn(); } catch (e) { console.log("skip", name, e.message.split("\n").slice(0,12).join(" | ")); } };
  const to = async (sel, ms = 1800) => {
    await page.evaluate(s => document.querySelector(s)?.scrollIntoView({ behavior: "smooth", block: "start" }), sel);
    await wait(ms);
  };
  const glide = async (px, steps = 12, ms = 90) => { for (let i = 0; i < steps; i++) { await page.mouse.wheel(0, px / steps); await wait(ms); } };
  const click = async (sel, ms = 700, force = false) => { await page.locator(sel).first().click({ timeout: 4000, force }); await wait(ms); };
  const type = async (sel, text) => { await page.locator(sel).first().click(); await page.keyboard.type(text, { delay: 35 }); };
  page.on("dialog", d => d.dismiss());

  await page.goto(URL, { waitUntil: "networkidle" });
  await page.mouse.move(W / 2, H / 2);
  await wait(2500);

  // 1. Temple-doors opening
  await step("open", async () => { await click("#gate [data-open]", 3800); });

  // 2. Hero + scratch card + countdown
  await glide(400, 14, 110); await wait(800);
  await step("scratch", async () => {
    await to("#date", 1500);
    const b = await page.locator("#scratchCanvas").boundingBox();
    await page.mouse.move(b.x + 10, b.y + 10); await page.mouse.down();
    for (let row = 0; row <= 6; row++) {
      const y = b.y + 8 + (b.height - 16) * row / 6;
      await page.mouse.move(row % 2 ? b.x + 8 : b.x + b.width - 8, y, { steps: 14 });
    }
    await page.mouse.up(); await wait(2200);
  });

  // 3. Events, rituals, family, venue
  for (const s of ["#events", "#rituals", "#family", "#venue"]) { await to(s, 1400); await glide(500, 12, 120); await wait(500); }

  // 4. RSVP → thank-you + keepsake card
  await step("rsvp", async () => {
    await to("#rsvp", 1200);
    await type("#fName", "Ravi Kumar");
    await click("#rsvpForm [name=attending][value=Yes] + span", 400);
    await type("#fCity", "Madurai");
    await page.locator("#rsvpForm").evaluate(f => f.querySelector("#fEvents input")?.click());
    await page.locator("#rsvpForm textarea[name=message]").scrollIntoViewIfNeeded();
    await type("#rsvpForm textarea[name=message]", "So happy for you both! See you at the muhurtham 🌸");
    await wait(500);
    await click("#submitBtn", 2500);
    await click("#keepsakeBtn", 3000);
    await page.evaluate(() => document.querySelector("#thanks .modal, #thanks")?.scrollBy?.(0, 600));
    await wait(1500);
    await click("#closeThanks", 800);
  });

  // 5. Tug-of-war: join a side, then switch
  await step("tug", async () => {
    await to("#tug", 1500);
    await click("#tugBox .btn.join[data-side=groom]", 2200);
    await click("#tugBox .linkish", 2600);
  });

  // 6. Kili Josiyam
  await step("josiyam", async () => { await to("#josiyam", 1300); await click("#josAsk", 4500); });

  // 7. Who said it (college group only)
  await step("whosaid", async () => {
    await to("#whosaid", 1300);
    for (let i = 0; i < 6; i++) { await click(`#wsBox [data-a=${i % 3 ? "groom" : "bride"}]`, 1100); }
    await type("#wsBox .ws-save input", "Ravi");
    await click("#wsBox .ws-save button", 2000);
  });

  // 8. Ask the couple
  await step("ask", async () => {
    await to("#ask", 1200);
    await type("#askForm textarea[name=question]", "Who is the better cook?");
    await click("#askForm button[type=submit], #askForm .btn", 1800);
    await to("#qaWall", 1600);
  });

  // 9. Sangeeth dedications
  await step("sangeeth", async () => {
    await to("#sangeeth", 1200);
    await type("#sangForm input[name=song]", "Arabic Kuthu");
    await click("#sangForm button[type=submit], #sangForm .btn", 2000);
    await to("#sangTop", 1600);
  });

  // 10. Time capsule
  await step("capsule", async () => {
    await to("#capsule", 1200);
    await type("#capsuleForm textarea[name=letter]", "Open this on your first anniversary: still fighting over the AC remote?");
    await click("#capsuleForm button[type=submit], #capsuleForm .btn", 2600);
  });

  // 11. Coming from + blessings wall
  await step("cities", async () => { await to("#cities", 2200); });
  await step("wishes", async () => {
    await to("#wishes", 2500);
    await page.locator("#blessForm").scrollIntoViewIfNeeded();
    await type("#blessForm textarea[name=message]", "Adjust, adapt, and always share the last bajji.");
    await type("#blessForm input[name=name]", "Ravi");
    await click("#blessForm button[type=submit], #blessForm .btn", 2200);
    await to("#wishes", 2500);
  });
  await glide(1500, 15, 100); await wait(1500);

  // 12. Demo Studio: themes
  await step("studio-themes", async () => {
    await to("#hero", 1500);
    await click("#studioFab", 1200);
    for (const th of ["malligai", "night", "envelope", "brass", "rose", "silk"]) await click(`[data-theme-pick=${th}]`, 1800);
  });

  // 13. Studio: openings
  await step("studio-openings", async () => {
    await click("[data-tab=Opening]", 800);
    // Envelope
    await click("[name=stOp][value=envelope]", 600);
    await click("#studioClose", 1800);
    await wait(1200); await click("#gate .seal", 4500, true);
    // Curtain
    await click("#studioFab", 800); await click("[data-tab=Opening]", 500);
    await click("[name=stOp][value=curtain]", 600);
    await click("#studioClose", 1800);
    await click("#gate [data-open]", 4000, true);
    // Lamp: light wicks one by one
    await click("#studioFab", 800); await click("[data-tab=Opening]", 500);
    await click("[name=stOp][value=lamp]", 600);
    await click("#studioClose", 1800);
    const wicks = page.locator("#gate .wick");
    const n = await wicks.count();
    for (let i = 0; i < n; i++) { await wicks.nth(i).click({ force: true }); await wait(700); }
    await wait(4000);
  });

  // 14. Studio: effects, sections, guest, links
  await step("studio-rest", async () => {
    await click("#studioFab", 800);
    await click("[data-tab=Effects]", 900);
    await click("#stBurst", 2200);
    for (const tab of ["Music", "Sections", "Guest", "Links", "Share"]) await click(`[data-tab=${tab}]`, 1800);
    await click("#studioClose", 1500);
  });

  // Put the default opening back (doors) so the saved hash is clean
  await page.evaluate(() => localStorage.clear());
  await wait(800);
  await ctx.close();
  await browser.close();
  console.log("done");
})();
