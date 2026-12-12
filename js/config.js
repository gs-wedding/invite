/* =========================================================================
   WEDDING CONFIG — edit only this file to change every detail on the site.
   All values below are DUMMY placeholders.
   ========================================================================= */
window.WEDDING = {
  // Look: silk | malligai | night | envelope | brass | rose   (guest link can override: ?theme=)
  theme: "silk",
  lang: "en",                 // "en" or "ta"   (?lang=ta)
  demoBar: true,              // shows the ⚙ Demo Studio button. Set false before going live.

  // Defaults the Demo Studio can change live
  look: {
    opening: "doors",         // doors | envelope | curtain | lamp | none
    envelopeColor: "#4f5b3a", // olive (try #6d1a2a maroon, #f1e6d0 ivory, #0f4c5c peacock)
    petals: "auto",           // auto | marigold | jasmine | rose | sparks | none
    density: 9,               // max petals on screen at once
    thoranam: true,
    ganesha: true,            // Ganesha line art (assets/ganesha.png, Pixabay licence)
    accent: "",               // "" = theme default, or e.g. "#c9a14a"
    music: "",                // a direct mp3 link, or put a file in assets/ e.g. "assets/music.mp3"
    volume: 0.5,
    order: ["date", "events", "rituals", "family", "venue", "rsvp", "tug", "josiyam", "whosaid",
            "ask", "sangeeth", "capsule", "cities", "predictions", "wishes"],
    hidden: ["predictions"],  // sections switched off by default
  },

  bride: {
    name: "Rajagowri G", ta: "மீனாட்சி",
    parents: "D/o Mr.K. Giridharan & Mrs. G. Rajeshwari",
    parentsTa: "திரு. ரா. சுந்தரம் – திருமதி. சு. வள்ளி அவர்களின் மகள்",
  },
  groom: {
    name: "Arunsivaram R", ta: "கார்த்திக்",
    parents: "S/o Mr. P. Ramamurthy & Mrs. R. Shanmugalakshmi",
    parentsTa: "திரு. க. ராமநாதன் – திருமதி. ரா. கமலா அவர்களின் மகன்",
  },

  inviters: {
    both:  { en: "The families of Giridharan & Ramamurthy", ta: "சுந்தரம் – ராமநாதன் குடும்பத்தினர்" },
    bride: { en: " Mr.K. Giridharan & Mrs. G. Rajeshwari", ta: "திரு. ரா. சுந்தரம் – திருமதி. சு. வள்ளி" },
    groom: { en: "Mr. P. Ramamurthy & Mrs. R. Shanmugalakshmi", ta: "திரு. க. ராமநாதன் – திருமதி. ரா. கமலா" },
  },

  blessing: {
    en: "With the divine grace of almighty and the blessings of our elders",
    ta: "ஸ்ரீ கபாலீஸ்வரர் – கற்பகாம்பாள் திருவருளாலும், பெரியோர்களின் ஆசியுடனும்",
  },

  muhurtham: {
    start: "2027-03-04T07:30:00+05:30",
    end:   "2027-03-04T09:00:00+05:30",
    tamilDate: "தை 28, பராபவ ஆண்டு",
    details: { en: "Uthiram Nakshatram · Meena Lagnam", ta: "உத்திர நட்சத்திரம் · மீன லக்னம்" },
  },

  venue: {
    name: "Saral Swaram Community Hall",
    address: "Anuvijay Township, Chettikulam, Koodankulam, Tirunelveli, Tamil Nadu 627120",
    mapQuery: "Anuvijay Township, Chettikulam",
    notes: [
      "Valet parking available at the mandapam",
      "Rooms blocked for outstation guests — call us",
      "Nearest station: Kanyakumari Railway Station",
    ],
  },

  events: [
    { day: 1, title: "Mehendi", ta: "சங்கீத்", icon: "🎶",
      start: "2027-03-02T10:00:00+05:30", end: "2027-03-02T22:30:00+05:30",
      desc: "Songs, dance-offs between the two families and a lot of laughter." },
    { day: 2, title: "Vratham & Kaapu Kattudhal", ta: "விரதம் & காப்பு கட்டுதல்", icon: "🪔",
      start: "2027-02-10T09:00:00+05:30", end: "2027-02-10T11:00:00+05:30",
      desc: "Ganapathi pooja and tying of the sacred thread to begin the rituals." },
    { day: 2, title: "Nichayathartham", ta: "நிச்சயதார்த்தம்", icon: "💍",
      start: "2027-02-10T16:00:00+05:30", end: "2027-02-10T18:00:00+05:30",
      desc: "Formal engagement — the lagna pathirikai is read aloud and gifts exchanged." },
    { day: 2, title: "Reception", ta: "வரவேற்பு", icon: "✨",
      start: "2027-02-10T18:30:00+05:30", end: "2027-02-10T22:00:00+05:30",
      desc: "Dinner and lots of photos. Dress code: festive & colourful." },
    { day: 3, title: "Kasi Yathirai & Oonjal", ta: "காசி யாத்திரை & ஊஞ்சல்", icon: "☂️",
      start: "2027-02-11T05:30:00+05:30", end: "2027-02-11T07:15:00+05:30",
      desc: "The groom 'leaves for Kasi' until the bride's father persuades him back; then the swing with laali songs." },
    { day: 3, title: "Muhurtham", ta: "முகூர்த்தம்", icon: "🔱", highlight: true,
      start: "2027-02-11T07:30:00+05:30", end: "2027-02-11T09:00:00+05:30",
      desc: "Kanyadhanam, Mangalya Dharanam and Saptapadhi — the moment the thali is tied." },
    { day: 3, title: "Kalyana Virundhu", ta: "கல்யாண விருந்து", icon: "🍃",
      start: "2027-02-11T11:30:00+05:30", end: "2027-02-11T14:00:00+05:30",
      desc: "A traditional feast served on banana leaf." },
  ],

  rituals: [
    { name: "Pandha Kaal", ta: "பந்தக்கால்", desc: "A bamboo post is planted and worshipped to bless the venue before the wedding." },
    { name: "Kasi Yathirai", ta: "காசி யாத்திரை", desc: "The groom pretends to renounce worldly life; the bride's father convinces him to marry instead." },
    { name: "Maalai Maatral", ta: "மாலை மாற்றல்", desc: "The couple exchange garlands three times." },
    { name: "Oonjal", ta: "ஊஞ்சல்", desc: "The couple sit on a swing while women sing laali and circle coloured rice balls to ward off evil." },
    { name: "Kanyadhanam", ta: "கன்னிகாதானம்", desc: "The bride's father places her hand in the groom's." },
    { name: "Mangalya Dharanam", ta: "மாங்கல்ய தாரணம்", desc: "The groom ties the thali with three knots as the nadaswaram plays the getti melam." },
    { name: "Saptapadhi", ta: "சப்தபதி", desc: "Seven steps around the sacred fire — seven vows for a life together." },
    { name: "Arundhati Darshanam", ta: "அருந்ததி தரிசனம்", desc: "The couple are shown the star Arundhati, a symbol of devotion and steadfastness." },
  ],

  families: {
    bride: ["Mr. R. Sundaram (Appa)", "Mrs. S. Valli (Amma)", "S. Arun (Brother)", "Paati: Mrs. Rajeswari"],
    groom: ["Mr. K. Ramanathan (Appa)", "Mrs. R. Kamala (Amma)", "R. Priya (Sister)", "Thatha: Mr. Krishnan"],
  },

  note: {
    en: "From college canteen debates to this — we can't wait to begin our new journey with you by our side. Your presence is the greatest gift.",
    ta: "உங்கள் வருகையே எங்களுக்குக் கிடைக்கும் மிகச் சிறந்த பரிசு. எங்கள் புதிய பயணத்தை உங்களுடன் தொடங்கக் காத்திருக்கிறோம்.",
  },

  rsvp: {
    // Paste your Google Apps Script Web App URL here (see apps-script/Code.gs).
    // Empty = DEMO mode: everything works with sample data kept in this browser only.
    endpoint: "",
    deadline: "2027-01-25",
    maxGuests: 6,
    events: ["Sangeeth", "Nichayathartham & Reception", "Muhurtham & Virundhu"],
    excited: ["Banana-leaf saapadu", "Nadaswaram & getti melam", "Sangeeth dance-off", "Oonjal & laali"],
  },

  /* ---------------- Guest interaction ---------------- */
  tug: {
    title: "Team Bride vs Team Groom",
    teams: { bride: "Ponnu Veedu", groom: "Maapillai Veedu" },   // shown under the rope
    closes: "2027-02-11T06:00:00+05:30",
    loserPays: "filter coffee for everyone ☕",
  },

  // Shown ONLY to guests whose link has ?grp=college (set it in the link generator)
  whoSaid: {
    group: "college",
    title: "Who said it? — College gang edition",
    quotes: [
      { q: "Attendance is a social construct.", a: "groom" },
      { q: "I'll start studying after this one episode.", a: "bride" },
      { q: "Canteen bajji is a food group.", a: "groom" },
      { q: "Machi, one last bunk, promise.", a: "groom" },
      { q: "Who needs sleep when there's filter coffee?", a: "bride" },
      { q: "I'm not late, everyone else is early.", a: "bride" },
    ],
  },

  // Kili Josiyam — the parrot picks one of these for each guest
  fortunes: [
    "The stars say: you WILL be pulled onto the Sangeeth stage. Practise one step tonight.",
    "A second helping of payasam is written in your destiny.",
    "You will catch the bouquet of jasmine — and an aunty's eye for an alliance. Beware!",
    "Your selfie with the couple will get the most likes in the family group.",
    "Kasi Yathirai alert: you'll be the one holding the groom's umbrella.",
    "Fortune smiles: the front row at the muhurtham is yours.",
    "You will dance the longest at the Sangeeth. The parrot has spoken.",
    "Your blessing will make the bride cry happy tears. Bring tissues.",
  ],

  sangeeth: {
    forWhom: ["The couple", "The bride", "The groom", "Both families", "Someone special"],
    sample: [
      { song: "Munbe Vaa", n: 6 }, { song: "Kannaana Kanney", n: 4 }, { song: "Vaathi Coming", n: 9 },
      { song: "Rowdy Baby", n: 5 },
    ],
    samplePerformers: 7,
  },

  capsule: { opens: "2028-02-11", sampleCount: 23 },

  predictions: [
    { q: "Will the muhurtham start exactly on time?", options: ["Yes, Iyer is strict", "5 mins late", "Indian Standard Time 😄"] },
    { q: "Who cries first at the thali tying?", options: ["Bride", "Groom", "Bride's Appa", "Groom's Amma"] },
    { q: "How many times will the photographer say 'one more'?", options: ["Under 20", "20–50", "I lost count"] },
  ],

  sampleQA: [
    { q: "Who proposed first?", a: "Karthik — badly, in the college canteen. Meenakshi said 'think about it' for 3 days.", by: "Curious cousin" },
    { q: "What's on the virundhu menu?", a: "Secret! But there will be three payasams. Yes, three.", by: "Hungry guest" },
  ],

  sampleCities: { Chennai: 42, Madurai: 18, Coimbatore: 15, Bengaluru: 11, Trichy: 6, Singapore: 4, Dubai: 3, "New Jersey": 2 },

  sampleWishes: [
    { name: "Lakshmi Paati", message: "Pathinarum petru peruvazhvu vaazhga! 🌸", kind: "blessing" },
    { name: "Rajeswari Paati", message: "Never go to bed angry. Eat the dosa hot, settle the fight cold.", kind: "advice" },
    { name: "Vignesh (college gang)", message: "Finally! Saving a spot near the saapadu hall.", kind: "blessing" },
    { name: "Krishnan Thatha", message: "Listen more than you speak — 52 years of marriage, it works.", kind: "advice" },
    { name: "Anitha & Ram", message: "Wishing you a lifetime of filter coffee mornings together ☕", kind: "blessing" },
  ],

  contacts: [
    { name: "Arun (bride's brother)", phone: "+91 90000 00001" },
    { name: "Priya (groom's sister)", phone: "+91 90000 00002" },
  ],
};
