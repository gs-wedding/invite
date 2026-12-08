# Wedding invitation site (static, GitHub Pages ready)

Plain HTML/CSS/JS, no build step. Every detail lives in `js/config.js` (currently dummy data). The design plan is in `PLAN.md`.

## Demo Studio (⚙ button, bottom right)
| Tab | What it does |
|---|---|
| Look | 6 themes: Silk, Malligai, Night, Envelope, Kumbakonam Brass, Pastel Rose, plus an accent colour |
| Opening | Temple doors, Envelope + wax seal, Silk curtain, Light the lamp, None, plus the envelope colour |
| Effects | Petal type and amount, thoranam on/off |
| Music | Upload a song (kept only in this browser) or paste a direct mp3 link (included in share links) |
| Sections | Show/hide and reorder every section |
| Guest | Preview as a guest: name, & family, side, group, seats, language |
| Links | Personal invite links with invite codes (single + bulk) and WhatsApp share |
| Share | A showcase link that carries all settings, plus "copy settings" for config.js |

To hide the Studio when you go live, set `demoBar: false`. The host can still open the link generator with `?admin=1`.

## Guest sections
RSVP (asks the city too) · Tug-of-war · Kili Josiyam · Who said it? (only for `?grp=college`) · Ask the Couple (anonymous) · Sangeeth dedications · Time-capsule letters · Coming from · Prediction board (off by default) · Blessings & elders' advice · Thamboolam keepsake card after RSVP.

Without an Apps Script URL everything runs in **demo mode**, using sample data kept in your browser.

## URL parameters
`?to=Ravi%20Uncle&fam=1&side=groom&seats=3&grp=college&g=K7Q2X&theme=night&lang=ta`

## Google Sheet backend
1. Create a Google Sheet, then go to Extensions → Apps Script and paste `apps-script/Code.gs`.
2. Deploy → Web app → Execute as **Me**, access **Anyone**, then copy the `/exec` URL into `config.js → rsvp.endpoint`.
3. Paste the bulk list from Studio → Links into the **Guests** tab. This makes the tug-of-war, quiz and predictions count one entry per invited guest.
4. Moderation: type `no` in **Show** to hide a blessing, and type a reply in **Answer** to publish a question.
5. Keep `CFG.TUG_CLOSES` in Code.gs the same as `tug.closes` in config.js. Set `COUNT_NO_CODE: false` to count only invited guests in the tug-of-war.

## Publish
Set `demoBar: false`, push to GitHub, then Settings → Pages → deploy from `main` / root.
