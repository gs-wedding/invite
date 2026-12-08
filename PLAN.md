# Wedding site: Plan v5

A static site for GitHub Pages. All details live in `js/config.js`, all looks and feature switches are in the **Demo Studio**, and guest data goes to **Google Sheets** through Apps Script.

## Decisions so far
| Area | Decision |
|---|---|
| Kolam | **Removed everywhere.** Malligai uses hanging jasmine strings instead |
| Akshathai from afar | Dropped |
| Cousins-lifting idea | Dropped. The tug-of-war is a plain silk rope, bride's side vs groom's side |
| Ganesha art | ✅ Option A (minimal one-stroke, Pixabay #5652940) in `assets/ganesha.png`, tinted per theme; Studio toggle |
| Music | Studio Music tab: upload a file (it stays only in this browser) or paste a link (works in share links). For the final site, put the file in `assets/` |

## Looks (Studio → Look)
Silk · Malligai · Night · **Envelope** (in the style of the reference site) · **Kumbakonam Brass** · **Pastel Rose**, plus an accent colour picker.

## Openings (Studio → Opening)
Temple doors · **Envelope + wax-seal monogram** · **Silk curtain (thirai)** · **Light the lamp** (tap all 5 wicks) · None.

## Sections (Studio → Sections: show/hide and move up/down)
| Section | Status | Notes |
|---|---|---|
| Hero, Save-the-date scratch + countdown, Events, Rituals, Family, Venue, RSVP | ✅ | RSVP now also asks **"Coming from (city)"** |
| **Tug-of-war** (Team Bride vs Team Groom) | ✅ | One vote per person: pick a side, the rope leans to the bigger side (see below) |
| **Ask the Couple** (anonymous) | ✅ | Only answered questions appear on the site |
| **Sangeeth dedications** | ✅ | Song, for whom, "I'll perform 🎤". Shows top songs and the number of volunteers |
| **Time-capsule letters** | ✅ | Sealed until the 1st anniversary, with a counter on the site |
| **Coming from** | ✅ simple | City chips with counts: "Guests from 12 cities". No map library |
| **Who said it? Bride or Groom** | ✅ friends only | Shows only with `?grp=college`, which you set per guest in the link generator. Has a leaderboard |
| **Blessings & Elders' advice** | ✅ | Blessings wall + "Paati's advice" tag; a form to leave either |
| **Kili Josiyam** (parrot fortune card) | ✅ | Fun fortune per guest, can be shared on WhatsApp |
| **Thamboolam keepsake card** | ✅ | After RSVP: a personalised thank-you image (saved or shared) |
| **Prediction board** | Optional, off | Studio toggle |
| Kasi "Stop the groom", banana-leaf picker, photo drop, selfie frame, day-of mode, live reactions | Later | Not in this build |

## Tug-of-war: one vote per person (only Google Sheets, no other server)
- **No tapping.** Each guest picks a side once ("Join Ponnu Veedu" / "Join Maapillai Veedu"). The rope leans towards the side with more people, and the counts read e.g. "48 guests · 45 guests". If the guest's invite link has `&side=`, that button is highlighted.
- **Switching is allowed.** It just moves the guest's single vote; nobody is counted twice.
- **Who counts as one person:**
  1. **Invite codes.** The link generator gives each guest a random code (`&g=K7Q2`). You paste the list into the **Guests** tab, and the Sheet keeps exactly one row per code, so a forwarded link is still one vote.
  2. **Device ID** for visitors without a code: one row per phone. Set `COUNT_NO_CODE: false` in Code.gs to count only invited guests.
- **Locking + 5-second cache** for totals. Voting closes on the wedding morning, then the winner is announced.

Predictions and quiz: one entry per person (code or device); answering again replaces the earlier answer.

## Google Sheet tabs (created automatically)
RSVPs · Blessings · Questions (+ Answer column) · Tug · Letters · Sangeeth · Quiz · Predictions · Guests (you paste these in)

## Demo mode
With no Apps Script URL, every feature runs in **demo mode** with sample data that stays in the browser, so you can show it to others before the Sheet is ready.

## Files
```
index.html
css/style.css      themes + base sections
css/extra.css      Studio, openings, new sections
js/config.js       all wedding details + feature defaults
js/api.js          Sheets calls + demo simulation + device/invite IDs
js/app.js          core rendering, effects, RSVP
js/openings.js     doors / envelope / curtain / lamp
js/interact.js     guest games and walls
js/studio.js       Demo Studio + link generator
apps-script/Code.gs
```

## Next phases
1. ✅ (this build) Everything marked ✅ above
2. 3-heart scratch variant, day-of mode
3. Mobile polish, WhatsApp preview image, QR code, publish to GitHub Pages
