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
    "She is the Canada Research Chair (SSHRC Tier 2) in Technology and Social Change at the University of Waterloo, Canada, where she is an Associate Professor in the School of Social, Political and Historical Research and the School of Critical and Creative Humanities. She is also an Associate Professor II in the [Center for Digital Narrative](https://www.uib.no/en/cdn) at the University of Bergen, Norway.",
    "Dr. Fan founded and directs the [U&AI Lab](https://uai-lab.github.io/), funded by the Canada Foundation for Innovation, which studies the unseen social implications of AI. With Professor Donna Strickland (2018 Nobel Laureate in Physics), she co-directs the [TRuST Network](https://uwaterloo.ca/trust-research-undertaken-science-technology-scholarly-network/), which focuses on public trust in science, technology, and health research.",
    "Her awards include the Canadian Society for Digital Humanities’ Outstanding Early Career Award (2026), Waterloo’s Arts Award for Excellence in Research (2023), the Electronic Literature Organization’s N. Katherine Hayles Award for Criticism (2022), and the Alliance of Digital Humanities Organizations’ Young Scholar Prize (2015).",
    "She is an Editor of [*electronic book review*](https://electronicbookreview.com/) and co-founder of [*the digital review*](https://thedigitalreview.com/), and she serves on advisory boards for research, community, and artistic groups."
  ],
  pronunciation: { text: "“Ly Chee”", url: "https://www.name-coach.com/lai-tze-fan" },
  appointments: [
    "Canada Research Chair in Technology and Social Change (SSHRC Tier 2), University of Waterloo",
    "Associate Professor, School of Social, Political and Historical Research and School of Critical and Creative Humanities, University of Waterloo",
    "Associate Professor II, Center for Digital Narrative, University of Bergen",
    "Founder and Director, [U&AI Lab](https://uai-lab.github.io/)",
    "Co-Director, TRuST Network"
  ],
  editorial: [
    "Editor, *electronic book review*",
    "Editor, *the digital review*",
    "Board of Directors, Electronic Literature Organization",
    "Board of Directors, *MediaTropes*"
  ],
  interests: ["Critical AI studies", "Media studies", "Science and technology studies", "Critical design", "Research-creation", "Interactive storytelling"],

  teaching: {
    statement: [
      "Dr. Fan teaches in the Department of Sociology and Legal Studies at the University of Waterloo and is cross-appointed in the Department of English Language and Literature. She has also taught in the Department of Cultural Studies at Lingnan University, Hong Kong; at the Johannes Gutenberg University of Mainz, Germany; and at the Digital Humanities Summer Institute, University of Victoria.",
      "Her courses cover media, communication, culture, storytelling, and design, with particular expertise in humanistic approaches to technology. Students meet digital media and culture every day, so her teaching combines theory and practice to build critical digital literacies and skills they can carry into further study, work, and research.",
      "Her attention to the needs of each student draws on earlier work teaching and tutoring recently immigrated high school students in English and Cantonese.",
      "A former student says that discussions in her classes “have at times been so intense and intriguing that [the time] has gone by in a flash!”"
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
