/*
  BIOGRAPHY (biography.html)
  The biography, teaching and training, and the bios and photos for event organizers and media.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Each paragraph is one "…" item in a list.
  - Wrap a title in *asterisks* to show it in italics. Write links as [the words](https://...).
  - Write the biography and bios in the third person (“Lai-Tze Fan is…”).
  - The main headshot is set in home.js (headshot). The photo package is the photos list below.
*/

window.SITE = window.SITE || {};

SITE.biography = {
  lede: "",
  bio: [
    "Lai-Tze Fan is an interdisciplinary researcher who combines media studies, science and technology studies, science communication, interactive storytelling, critical design, and research-creation to understand complex systems of technology and to communicate their benefits and risks.",
    "Dr. Fan founded and directs the U&AI Lab, which studies the unseen social implications of AI. With Nobel Laureate Donna Strickland, she co-directs the TRuST Network, which focuses on public trust in science, technology, and health research. She is an Editor of *electronic book review* and *the digital review*, and she serves on the Board of Directors of the Electronic Literature Organization.",
    "Dr. Fan also consults on AI. Internationally, she has advised the International Science Council and the United Nations Development and Environment Programmes. In Canada, she was a 2024 Science Meets Parliament delegate, consulting parliamentarians and federal policymakers on AI governance.",
    "Her awards include the Canadian Society for Digital Humanities’ Outstanding Early Career Award (2026), Waterloo’s Arts Award for Excellence in Research (2023), the Electronic Literature Organization’s N. Katherine Hayles Award for Criticism (2022), and the Alliance of Digital Humanities Organizations’ Young Scholar Prize (2015)."
  ],
  /* The Pronunciation button plays audio (a recording in assets/audio/); url is the fallback page. */
  /* The photo beside the bio on this page (the home page uses the headshot in home.js). */
  portrait: { src: "assets/img/lai-tze-fan-autumn.jpg", alt: "Lai-Tze Fan in a red blouse in front of autumn trees" },
  pronunciation: { text: "“Ly Chee”", audio: "assets/audio/lai-tze-fan-name.mp3", url: "https://www.name-coach.com/lai-tze-fan" },
  /* Appointments under the bio: title on the first line, place on a smaller second line. */
  appointments: [
    { title: "[Canada Research Chair](https://www.chairs-chaires.gc.ca/about_us-a_notre_sujet/index-eng.aspx) (SSHRC Tier 2)", place: "Technology and Social Change, University of Waterloo" },
    { title: "Associate Professor", place: "[Social, Political and Historical Research](https://uwaterloo.ca/school-social-political-historical-research/); [Critical and Creative Humanities](https://uwaterloo.ca/school-critical-creative-humanities/), University of Waterloo" },
    { title: "Associate Professor II", place: "[Center for Digital Narrative](https://www.uib.no/forskning/forskningssentre/senter-for-digitale-fortellinger), University of Bergen, Norway" },
    { title: "Founder and Director", place: "[U&AI Lab](https://uai-lab.github.io/)" },
    { title: "Co-Director", place: "[TRuST Network](https://uwaterloo.ca/trust-research-undertaken-science-technology-scholarly-network/)" }
  ],

  teaching: {
    statement: [
      "Dr. Fan teaches undergraduate and graduate courses at the University of Waterloo, Canada, where she is appointed to the Faculty of Arts. Her teaching draws on her research in science and technology studies, critical AI, and technological design, and it emphasizes interdisciplinary research and qualitative methods for students from across the Arts, Engineering, Computer Science, and other faculties. She has also taught at Lingnan University, Hong Kong, and the University of Mainz, Germany.",
      "Through the U&AI Lab and her funded research projects, Dr. Fan has trained more than 35 undergraduate and graduate research assistants and postdoctoral fellows. She maintains weekly Lab meetings, grant-writing workshops, co-authorship opportunities, and collaborative projects, preparing trainees in research skills that are transferable across sectors. Her former trainees now work as professors, postdoctoral fellows, and professionals in technology, policy, law, and communications, and she continues to mentor early career scholars.",
      "Dr. Fan develops cutting-edge teaching materials and guides, found on the [Resources page](resources.html#teaching)."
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
  biosNote: "For event programs, introductions, and media. The bios are a guide and you may edit them as needed. The photos may be cropped or made grayscale as needed.",
  /* The photo package: each photo shows with a download link. Put the files in assets/img/. */
  photos: [
    { src: "assets/img/lai-tze-fan-headshot.jpg", alt: "Lai-Tze Fan in a black dress, seated against a green curtain" },
    { src: "assets/img/lai-tze-fan-portrait.jpg", alt: "Portrait of Lai-Tze Fan in a dark blazer in a bright atrium" },
    { src: "assets/img/lai-tze-fan-autumn.jpg", alt: "Lai-Tze Fan in a red blouse in front of autumn trees" },
    { src: "assets/img/lai-tze-fan-speaking.jpg", alt: "Lai-Tze Fan speaking on stage with a microphone, in front of a large AI-themed screen" },
    { src: "assets/img/lai-tze-fan-with-student.jpg", alt: "Lai-Tze Fan looking at a tablet with a student at a table" }
  ],
  biosPdf: "assets/docs/lai-tze-fan-bios.pdf",
  bios: [
    { words: 50, text: [
      "Dr. Lai-Tze Fan is the Canada Research Chair in Technology and Social Change at the University of Waterloo. Her U&AI Lab studies the social harms built into AI. An AI consultant to the International Science Council and United Nations programmes, she co-directs the TRuST Network with Nobel Laureate Donna Strickland."
    ] },
    { words: 100, text: [
      "Dr. Lai-Tze Fan is the Canada Research Chair in Technology and Social Change at the University of Waterloo, Canada, and an Associate Professor II at the University of Bergen, Norway. She founded and directs the U&AI Lab, which studies the social harms built into AI and creates research and training tools for policymakers, educators, industry, non-profit organizations, youth, and the public. She has advised the International Science Council and United Nations programmes on AI, and she co-directs the TRuST Network with Nobel Laureate Donna Strickland. Her honours include the Canadian Society for Digital Humanities’ national Outstanding Early Career Award (2026)."
    ] },
    { words: 250, text: [
      "Dr. Lai-Tze Fan is the Canada Research Chair in Technology and Social Change and an Associate Professor at the University of Waterloo, Canada. She is an Associate Professor II in the Center for Digital Narrative at the University of Bergen, Norway. Dr. Fan’s work focuses on the gender and racial biases of AI, the environmental and human costs of technology, digital storytelling, and research-creation.",
      "Dr. Fan founded and directs the U&AI Lab, which uses interdisciplinary and creative methods for responsible AI design, AI literacy, and AI governance and policy. The Lab creates templates and training tools for research, classrooms, and workshops, such as a Responsible Consultant-in-Training Notebook, and works with policymakers, educators, industry, non-profit organizations, and the public. With Nobel Laureate Donna Strickland, Dr. Fan co-directs the TRuST Scholarly Network on informed public trust in science, technology, and health. She has received more than $27.5 million CAD in research funding, including more than $1.5 million as Principal Investigator.",
      "Internationally, Dr. Fan has advised the International Science Council and the United Nations Development and Environment Programmes on AI; in Canada, she was a 2024 Science Meets Parliament delegate. She is an Editor of *electronic book review* and has created 25 research-creation works. She has given more than 150 talks and appeared in over 20 media stories, including in *The Globe and Mail* and on CBC. Her honours include the Electronic Literature Organization’s N. Katherine Hayles Award for Criticism (2022) and the Canadian Society for Digital Humanities’ Outstanding Early Career Award (2026)."
    ] },
    { words: 500, text: [
      "Dr. Lai-Tze Fan is the Canada Research Chair in Technology and Social Change and an Associate Professor at the University of Waterloo, Canada, where she is cross-appointed in the School of Social, Political and Historical Research and the School of Critical and Creative Humanities. She is an Associate Professor II in the Center for Digital Narrative at the University of Bergen, Norway. Dr. Fan’s work focuses on the gender and racial biases of AI, the environmental and human costs of technology, digital storytelling, and research-creation.",
      "Dr. Fan is the Founder and Director of the U&AI Lab at Waterloo, which uses interdisciplinary and creative methods for responsible AI design, AI literacy, and AI governance and policy. The Lab works with policymakers, policy advisors, educators, researchers, industry, non-profit organizations, governing bodies, youth, and the public, and develops research tools that help close knowledge gaps between the AI industry and policymakers. Dr. Fan has created templates and fill-in training tools for lab research and for classrooms and workshops, including tools for analyzing how companies market synthetic AI and a Responsible Consultant-in-Training Notebook. With Nobel Laureate Donna Strickland, she co-directs Waterloo’s TRuST (Trust in Research Undertaken in Science and Technology) Scholarly Network, which promotes informed public trust in science, technology, and health. Dr. Fan has received over $27.5 million CAD in research funding, including over $1.5 million as Principal Investigator.",
      "Dr. Fan has been an Editor of the open-access journals *electronic book review* since 2017 and *the digital review*, which she co-founded, since 2020. She edited the special double issue “Critical Making, Critical Design” (2021), which received the Electronic Literature Organization’s 2022 N. Katherine Hayles Award for Criticism, and co-edited *EnTwine: Critical and Creative Teaching with Twine* (Amherst College Press, 2026). She serves on the Electronic Literature Organization’s international Board of Directors and co-chaired its 2025 conference.",
      "A practitioner of research-creation, Dr. Fan has made 25 solo and collaborative works, working with artists at MIT, Georgia Tech, and NYU Shanghai. These include the computational poem “Dial,” co-written with MIT’s Nick Montfort and included in the *Electronic Literature Collection 4*, and the Decameron Collective’s virtual reality work *Memory Eternal*, winner of a 2023 international Digital Humanities Award.",
      "Dr. Fan has collaborated with researchers at NASA, Google, Cohere, and MIT, and with partners in the United States, Hong Kong, Germany, Norway, and Switzerland. Internationally, she has served as an AI consultant to the International Science Council and the United Nations Development and Environment Programmes. In Canada, she was a 2024 Science Meets Parliament delegate, consulting Members of Parliament on AI governance. She has given more than 150 talks, including 11 keynotes and plenaries, at venues such as IEEE. She has appeared in over 20 media stories, including three features in *The Globe and Mail* and interviews with CBC News and CBC Radio.",
      "Her honours include the Alliance of Digital Humanities Organizations’ international Young Scholar Prize (2015), the Canadian Society for Digital Humanities’ Outstanding Early Career Award (2026), and Waterloo’s Arts Award for Excellence in Research (2023)."
    ] }
  ]
};
