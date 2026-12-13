/*
  BIOGRAPHY (biography.html)
  The biography, appointments, teaching, and the short bios and headshot for event organizers and media.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Each paragraph is one "…" item in a list.
  - Wrap a title in *asterisks* to show it in italics. Write links as [the words](https://...).
  - Write the biography and bios in the third person (“Lai-Tze Fan is…”).
  - The headshot is set in home.js (headshot and photoCredit).
*/

window.SITE = window.SITE || {};

SITE.biography = {
  lede: "",
  bio: [
    "Lai-Tze Fan is an interdisciplinary researcher who combines media studies, science and technology studies, science communication, interactive storytelling, critical design, and research-creation to understand complex systems of technology and to communicate their benefits and risks.",
    "She is the Canada Research Chair (SSHRC Tier 2) in Technology and Social Change at the University of Waterloo and an Associate Professor II in the [Center for Digital Narrative](https://www.uib.no/en/cdn) at the University of Bergen.",
    "Dr. Fan founded and directs the [U&AI Lab](https://uai-lab.github.io/), which studies the unseen social implications of AI. With Nobel Laureate Donna Strickland, she co-directs the [TRuST Network](https://uwaterloo.ca/trust-research-undertaken-science-technology-scholarly-network/), which focuses on public trust in science, technology, and health research.",
    "Her awards include the Canadian Society for Digital Humanities’ Outstanding Early Career Award (2026), Waterloo’s Arts Award for Excellence in Research (2023), the Electronic Literature Organization’s N. Katherine Hayles Award for Criticism (2022), and the Alliance of Digital Humanities Organizations’ Young Scholar Prize (2015)."
  ],
  /* The Pronunciation button plays audio (a recording in assets/audio/); url is the fallback page. */
  pronunciation: { text: "“Ly Chee”", audio: "assets/audio/lai-tze-fan-name.mp3", url: "https://www.name-coach.com/lai-tze-fan" },
  appointments: [
    "Canada Research Chair in Technology and Social Change (SSHRC Tier 2), University of Waterloo",
    "Associate Professor, School of Social, Political and Historical Research and School of Critical and Creative Humanities, University of Waterloo",
    "Associate Professor II, Center for Digital Narrative, University of Bergen",
    "Founder and Director, [U&AI Lab](https://uai-lab.github.io/)",
    "Co-Director, TRuST Network"
  ],
  editorialTitle: "Editorial and board roles",
  editorial: [
    "Editor, *electronic book review*",
    "Editor, *the digital review*",
    "Board of Directors, Electronic Literature Organization"
  ],

  teaching: {
    statement: [
      "Dr. Fan teaches undergraduate and graduate courses in the Department of Sociology and Legal Studies at the University of Waterloo, where she is cross-appointed in the Department of English Language and Literature. Her courses, from Digital Cultures and Technology and Inequality to graduate seminars on AI and diplomacy and on critical design methods, draw students from across the Arts, Engineering, and other faculties. She pairs critical theory with hands-on, experiential methods, such as visualizing data or taking hardware apart to trace how it was designed, so that students build critical digital literacies they can carry into further study, work, and research. She has also taught at Lingnan University, Hong Kong, and the Johannes Gutenberg University of Mainz, Germany.",
      "Through the U&AI Lab and her funded research projects, Dr. Fan has trained more than 35 undergraduate and graduate research assistants and postdoctoral fellows from the social sciences, humanities, and engineering. Weekly lab meetings, annual workshops on writing grants, abstracts, conference papers, and journal articles, and mock conference panels prepare trainees to share their work. Many co-author papers with her and present on international panels she organizes, and her former trainees now work as professors, postdoctoral fellows, and professionals in technology, policy, and communications.",
      "Her teaching initiatives include a Lingnan University grant for long-term training in digital making and practice; courses at the Digital Humanities Summer Institute on electronic literature, digital publishing, and games as methods of advocacy; an annual showcase, with Waterloo’s Critical Media Lab, where students exhibit research-creation from her courses and projects; and workshops on digital storytelling with Twine. She also mentors early career scholars, including through her widely shared *Hook & Eye* guide to academic cover letters. Teaching materials and guides are on the [Resources page](resources.html#teaching)."
    ],
    coursesTitle: "Recent courses at the University of Waterloo",
    courses: [
      { title: "Critical Design Methods (ENGL 701/SOC 719/SYDE 663)", detail: "Graduate, Fall 2026" },
      { title: "AI and Diplomacy (SOC 719)", detail: "Graduate, Spring 2026" },
      { title: "Technology and Inequality (LS 496/SOC 462)", detail: "Undergraduate" },
      { title: "Digital Cultures (SOC 324)", detail: "Undergraduate" },
      { title: "Technology and Gender (SOC 719)", detail: "Graduate" },
      { title: "Technology and Society (SOC 430)", detail: "Undergraduate" }
    ]
  },

  /* Bios for event organizers and media. Paste each bio into its text list (one "…" item per paragraph).
     A bio with empty text shows “Coming soon.” */
  biosNote: "For event programs, introductions, and media. Please use the headshot with its photo credit.",
  bios: [
    { words: 50, text: [] },
    { words: 100, text: [] },
    { words: 250, text: [] },
    { words: 500, text: [] }
  ]
};
