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
      "Dr. Fan teaches undergraduate and graduate courses at the University of Waterloo, Canada, where she is cross-appointed in the School of Social, Political and Historical Research and the School of Critical and Creative Humanities. Her courses draw students from across the Arts, Engineering, Computer Science, and other faculties. She pairs critical theory with hands-on, experiential methods, such as tracing how software and hardware were designed, so that students build technological literacies they can carry into further study, work, and research. She has also taught at Lingnan University, Hong Kong, and the University of Mainz, Germany.",
      "Through the U&AI Lab and her funded research projects, Dr. Fan has trained more than 35 undergraduate and graduate research assistants and postdoctoral fellows. Weekly lab meetings, grant-writing workshops, co-authorship opportunities for conference papers and journal articles, and collaborative projects prepare trainees to share their work. Her former trainees now work as professors, postdoctoral fellows, and professionals in technology, policy, law, and communications.",
      "Her teaching initiatives include a Lingnan University grant for long-term training in digital making and practice; courses at the Digital Humanities Summer Institute on electronic literature, digital publishing, and games as methods of advocacy; and workshops on digital storytelling and humanities-based AI. She also mentors early career scholars. Dr. Fan develops new teaching materials and guides, found on the [Resources page](resources.html#teaching)."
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

  /* Bios for event organizers and media (one "…" item per paragraph). The Biography page links to them
     as a PDF (biosPdf). After you change a bio here, make the PDF again so the two match. */
  biosNote: "For event programs, introductions, and media. Please use the headshot with its photo credit.",
  biosPdf: "assets/docs/lai-tze-fan-bios.pdf",
  bios: [
    { words: 50, text: [
      "Dr. Lai-Tze Fan is the Canada Research Chair in Technology and Social Change and an Associate Professor at the University of Waterloo, Canada. She founded and directs the U&AI Lab, which studies the biases and harms built into AI, and co-directs the TRuST Scholarly Network with Nobel Laureate Donna Strickland."
    ] },
    { words: 100, text: [
      "Dr. Lai-Tze Fan is the Canada Research Chair in Technology and Social Change and an Associate Professor at the University of Waterloo, Canada, and an Associate Professor II at the University of Bergen, Norway. She founded and directs the U&AI Lab, which uses interdisciplinary and creative methods to uncover the biases and harms built into AI and to support responsible AI design and AI literacy. With Nobel Laureate Donna Strickland, she co-directs Waterloo’s TRuST Scholarly Network. Fan is an Editor of *electronic book review* and *the digital review*. Her honours include the Canadian Society for Digital Humanities’ Outstanding Early Career Award."
    ] },
    { words: 250, text: [
      "Dr. Lai-Tze Fan is the Canada Research Chair in Technology and Social Change and an Associate Professor at the University of Waterloo, Canada, where she is cross-appointed in the School of Social, Political and Historical Research and the School of Critical and Creative Humanities. She is also an Associate Professor II in the Center for Digital Narrative at the University of Bergen, Norway. Fan founded and directs the U&AI Lab, which uses interdisciplinary and creative methods to uncover the biases and harms built into AI and to support responsible AI design and AI literacy. With Nobel Laureate Donna Strickland, she co-directs Waterloo’s TRuST Scholarly Network on informed public trust in science, technology, and health.",
      "Fan’s work focuses on the gender and racial biases of AI, the environmental and human costs of technology, digital storytelling, and research-creation. She is an Editor of *electronic book review* and *the digital review*, and her edited collections include *Post-Digital* (2020) and *EnTwine* (2026). Her special issue “Critical Making, Critical Design” (2021) received the Electronic Literature Organization’s N. Katherine Hayles Award for Criticism.",
      "A 2024 delegate to the Science Meets Parliament program, Fan has advised policymakers on AI regulation, and she serves as an AI expert on the International Science Council’s Global Roster of Experts. She has given more than 150 talks and has appeared in more than 20 media stories, including in *The Globe and Mail* and on CBC. Her honours include the Canadian Society for Digital Humanities’ Outstanding Early Career Award (2026)."
    ] },
    { words: 500, text: [
      "Dr. Lai-Tze Fan is the Canada Research Chair in Technology and Social Change and an Associate Professor at the University of Waterloo, Canada, where she is cross-appointed in the School of Social, Political and Historical Research and the School of Critical and Creative Humanities. She is the Founder and Director of the U&AI Lab at Waterloo, which uses interdisciplinary and creative methods to uncover the biases and harms built into AI and to support responsible AI design and AI literacy. She is also an Associate Professor II in the Center for Digital Narrative at the University of Bergen, Norway. Fan’s work focuses on the gender and racial biases of AI, the environmental and human costs of technology, digital storytelling, research-creation, critical making, and media theory and infrastructure.",
      "With Nobel Laureate Donna Strickland, Fan co-directs Waterloo’s TRuST (Trust in Research Undertaken in Science and Technology) Scholarly Network, which promotes informed public trust in science, technology, and health. TRuST hosts a public lecture series and symposia such as “TRuSTing Health Care in the Age of AI” (2026), with the Balsillie School of International Affairs. Building on this work, in 2026 Fan founded TTIP (Trust and Trustworthy Innovation in Practice), an Arts-led science communication network that links four Ontario universities with regional non-profit organizations.",
      "Fan has been an Editor of the open-access journals *electronic book review* since 2017 and *the digital review* since 2020. She co-edited the collection *Post-Digital: Dialogues and Debates from* electronic book review (Bloomsbury, 2020) and the special journal issue “Canadian Digital Poetics” (2021). She edited the special double issue “Critical Making, Critical Design” (2021), which received the Electronic Literature Organization’s 2022 N. Katherine Hayles Award for Criticism. She also co-edited *EnTwine: A Critical and Creative Companion to Teaching with Twine* (2026), an open-access collection from Amherst College Press.",
      "Fan is also a practitioner of research-creation, with more than 20 solo and collaborative works. These include the computational poem “Dial,” co-written with MIT’s Nick Montfort, and the Decameron Collective’s virtual reality work *Memory Eternal*, which won a 2023 Digital Humanities Award.",
      "Fan has collaborated with researchers at NASA, Google, Cohere, MIT, and the CBC. She was a 2024 delegate to the Science Meets Parliament program, through which she worked with Canadian politicians and policymakers on AI regulation, and she has since advised the United Nations Development Programme and the Public Health Agency of Canada on AI. Since 2024, she has served as an AI expert on the Global Roster of Experts of the International Science Council. She has given more than 150 talks, including 11 keynotes and plenaries, at venues such as IEEE, the Canadian Society for Digital Humanities, and the Royal Canadian Institute for Science. She has appeared in more than 20 media stories, including three features in *The Globe and Mail* and interviews with CBC News and CBC Radio.",
      "Her honours include the Canadian Society for Digital Humanities’ Outstanding Early Career Award (2026), Waterloo’s Arts Award for Excellence in Research (2023), and the Alliance of Digital Humanities Organizations’ Young Scholar Prize (2015)."
    ] }
  ]
};
