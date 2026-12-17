/*
  RESEARCH (research.html and a page for each project)
  The projects come from the Portfolio of the old WordPress site, grouped into sections that follow the CV.
  The text is copied as it was on the old site, so some of it is in the first person or out of date.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - "id" is the short label in the project's web address (project.html?id=dial): lowercase and hyphens, never repeated.
  - "group" is the id of one of the sections in researchGroups below.
  - "summary" shows on the card; "description" is the project page, one "…" item per paragraph.
  - "outputs" lists publications, exhibitions, and talks from the project, one per item.
  - Wrap a title in *asterisks* to show it in italics. Write links as [the words](https://...).
  - Images go in assets/img/. Add hidden: true to keep a project here without showing it.
*/

window.SITE = window.SITE || {};

/* The Research page has no opening paragraph. Text written here would show under the heading. */
SITE.researchIntro = "";

/* The sections of the Research page, in order. */
SITE.researchGroups = [
  { id: "research-projects", title: "Research programs", description: "" },
  { id: "books", title: "Books and journal issues", description: "" },
  { id: "research-creation", title: "Research-creation", description: "A selection. The full list of research-creation works is in the [CV](cv.html#cv-research-creation-artistic-works)." },
  /* The two groups below appear on the Networks page, not the Research page. */
  { id: "leadership", title: "Leadership", page: "networks", description: "" },
  { id: "collaborations", title: "Collaborations", page: "networks", description: "Projects led by another Principal Investigator, in which Dr. Fan is a co-applicant, collaborator, or member." }
];

/*
  The Research page, top to bottom:
  1. Projects: the tally, then the project cards grouped by type (researchGroups above), newest first in each group.
     Each project's "group" puts it in a type. Its "type" shows as the label on its card.
     "areas" (researchAreas below) show as the research area on each project page.
  2. researchEngagement: impact (who the work reaches).
  3. researchLabs and researchAffiliations: leadership and affiliations.
  The small red label above each section is its "eyebrow", and it names the section's button at the top.
  Project links should go to pages on this site: visitors are not expected to go to the U&AI Lab site.
*/
SITE.researchSections = {
  /* hideTitle: the heading is read by screen readers but not shown. */
  projects: { title: "Research outputs", eyebrow: "Research outputs", hideTitle: true,
    /* The tally above the project cards. Counts come from the CV. */
    figures: [
      { value: "$27.5M", label: "CAD in research funding, including $1.5M as Principal Investigator" },
      { value: "32", label: "grants, 16 as Principal Investigator" },
      { value: "21", label: "refereed publications: journal articles, book chapters, and conference proceedings" },
      { value: "2", label: "edited books" },
      { value: "25", label: "research-creation works: art based on research" }
    ] },
  engagement: { title: "Policy, partners, and the public", eyebrow: "Impact: Who it reaches" }
};

/* The Networks page: what Dr. Fan leads, collaborations led by others, and her affiliations. */
SITE.networksIntro = "";
SITE.networksSections = {
  leadership: { title: "Leadership" },
  collaborations: { title: "Collaborations" },
  affiliations: { title: "Affiliations" }
};

SITE.researchAreas = [
  { id: "labour", note: "U&AI Lab case study 1", labUrl: "https://uai-lab.github.io/research.html#case-study-software", title: "Labour and the design of AI assistants",
    text: "How AI assistants and large language models are designed around gendered, hierarchical models of labour, who can access them, and what generative AI changes for writing and creativity." },
  { id: "data-bias", note: "U&AI Lab case study 2", labUrl: "https://uai-lab.github.io/research.html#case-study-data", title: "Data, bias, and facial recognition",
    text: "How facial recognition systems trained on unrepresentative data produce discrimination, and how AI policy and governance can hold the institutions that use them accountable." },
  { id: "infrastructure", note: "U&AI Lab case study 3", labUrl: "https://uai-lab.github.io/research.html#case-study-hardware", title: "Media infrastructure and the environment",
    text: "The natural resources, labour, and planned obsolescence behind computing hardware." },
  { id: "public-trust", note: "U&AI Lab case study 4", labUrl: "https://uai-lab.github.io/research.html#case-study-public", title: "Responsible AI and public trust",
    text: "Responsible AI, informed public trust in science and technology, and critical AI literacy for students, educators, policymakers, and the public." },
  { id: "storytelling", title: "Digital storytelling, electronic literature, and research-creation",
    text: "Research-creation through digital art, design, installations, games, generative poetry, and collaborative and interactive storytelling." },
  { id: "ai-creativity", title: "Digital storytelling, generative AI, and theories of creativity",
    text: "How generative AI changes authorship, storytelling, and what counts as creative work." },
  { id: "publishing-pedagogy", title: "Digital publishing and pedagogy",
    text: "Open-access scholarly publishing, editing, and critical and creative teaching with digital tools." }
];

/* Networks page, Leadership: what Dr. Fan leads, a short line each, with more under “Read more”. "page" links to its project page on this site, which lists the website. */
SITE.researchLabs = [
  { title: "U&AI Lab", role: "Founder and Director, since 2022",
    short: "Responsible AI design, AI literacy, and AI governance and policy.",
    text: ["A lab at the University of Waterloo, funded by the Canada Foundation for Innovation, that uses interdisciplinary and creative methods for responsible AI design, AI literacy, and AI governance and policy. Four of Dr. Fan’s research areas are its case studies."],
    page: "project.html?id=uai-lab" },
  { title: "TRuST Scholarly Network", role: "Co-Director, with Nobel Laureate Donna Strickland, since 2025",
    short: "Informed public trust in science, technology, and health.",
    text: ["New innovations in medicine, AI, and science--alongside declining trust in scientific and critical expertise exacerbated by misinformation and disinformation--create an urgent need for constructive conversations about trust across social sectors. The Trust in Research Undertaken in Science and Technology (TRuST) Scholarly Network (established 2023) focuses on better understanding and promoting informed public trust in science, health, and technology.",
      "TRuST hosts a public lecture series, including “Artificial Intelligence: Should It Be Trusted?” at the Perimeter Institute (2024), and symposia such as “TRuSTing Health Care in the Age of AI” with the Balsillie School of International Affairs (2026). Dr. Fan leads its project “TRuST and Innovation: A Collaborative Exchange for Infrastructures of Trust from Insight to Impact” (2026–2028), and she has co-written articles on trust in science and on AI, misinformation, and trust."],
    page: "project.html?id=trust" }
];

/* Networks page, Affiliations: one line each. "page" links to a project page on this site; otherwise "url" links the website, and "links" lists several. */
SITE.researchAffiliations = [
  { role: "Faculty Researcher", place: "Waterloo.AI Institute", url: "https://uwaterloo.ca/artificial-intelligence-institute/" },
  { role: "Faculty Researcher", place: "Critical Media Lab, University of Waterloo", url: "https://criticalmedia.uwaterloo.ca/crimelab/" },
  { role: "Board of Directors", place: "*MediaTropes* journal", url: "https://mediatropes.com/index.php/Mediatropes/about/editorialTeam" },
  { role: "Steering Committee", place: "*MediArXiv*: The Open Archive for Media, Film, and Communication Studies", url: "https://mediarxiv.org/" },
  { role: "Advisory Board Member", place: "Centre for Digital Humanities, Toronto Metropolitan University", url: "https://www.torontomu.ca/centre-digital-humanities/" },
  { role: "Board of Directors", place: "Electronic Literature Organization", url: "https://eliterature.org/" },
  { role: "Faculty Researcher", place: "Games Institute, University of Waterloo", url: "https://uwaterloo.ca/games-institute/" },
  { role: "Editor", place: "*electronic book review* and *the digital review*", links: [{ label: "*electronic book review*", url: "https://electronicbookreview.com/" }, { label: "*the digital review*", url: "https://thedigitalreview.com/" }] }
];

/* Knowledge mobilization and impact: figures first, then who the work reaches. */
SITE.researchEngagement = {
  photos: [
    { src: "assets/img/projects/impact/01.jpg", alt: "Science Meets Parliament, Ottawa" },
    { src: "assets/img/projects/impact/02.jpg", alt: "Science Meets Parliament, Ottawa" },
    { src: "assets/img/projects/impact/03.jpg", alt: "Science Meets Parliament, Ottawa" },
    { src: "assets/img/projects/impact/04.jpg", alt: "Panel, Canadian Youth STEM Conference" },
    { src: "assets/img/projects/impact/05.jpg", alt: "Panel, Science Communication Collider" },
    { src: "assets/img/projects/impact/06.jpg", alt: "Dr. Fan speaking, Couchiching Conference" },
    { src: "assets/img/projects/impact/07.jpg", alt: "Dr. Fan speaking, Couchiching Conference" },
    { src: "assets/img/projects/impact/08.jpg", alt: "Panel, gender and technology, Kitchener-Waterloo" },
    { src: "assets/img/projects/impact/09.jpg", alt: "Dr. Fan with colleagues" },
    { src: "assets/img/projects/impact/10.jpg", alt: "Podcast featuring Dr. Fan" },
    { src: "assets/img/projects/impact/11.jpg", alt: "Podcast featuring Dr. Fan" },
    { src: "assets/img/projects/impact/12.jpg", alt: "Poster for a talk by Dr. Fan, 2026" },
    { src: "assets/img/projects/impact/13.jpg", alt: "Poster for a talk by Dr. Fan, 2025" },
    { src: "assets/img/projects/impact/14.jpg", alt: "Poster for a talk by Dr. Fan, 2026" },
    { src: "assets/img/projects/impact/15.jpg", alt: "Poster for a talk by Dr. Fan, 2024" },
    { src: "assets/img/projects/impact/16.jpg", alt: "Poster for a talk by Dr. Fan, 2023" },
    { src: "assets/img/projects/impact/17.jpg", alt: "Poster for a talk by Dr. Fan, 2025" },
    { src: "assets/img/projects/impact/18.jpg", alt: "Dr. Fan speaking, IEEE ETHICS conference" }
  ],
  figures: [
    { value: "150+", label: "talks" },
    { value: "11", label: "keynote and plenary speeches" },
    { value: "20+", label: "media stories and interviews" },
    { value: "35+", label: "research trainees" }
  ],
  columns: [
    { title: "International policy", items: [
      "AI consultant, International Science Council, and member of its Global Roster of Experts",
      "Consultant, United Nations Development Programme, for its Strategic Plan (2026–2029)",
      "AI consultant, UN Environment Programme and International Science Council report"
    ] },
    { title: "Policy in Canada", items: [
      "Delegate, Science Meets Parliament (2024), consulting Members of Parliament on AI governance",
      "Advisory group, AI Early Warning System working group, Public Health Agency of Canada",
      "Doctoral Research Supervisor, Digital Policy Hub, Centre for International Governance Innovation",
      "Speaker, AI & Freshwater Forum, Canada Water Agency (2026)",
      "Speaker, Couchiching Conference, Canadian International Council (2024)"
    ] },
    { title: "Industry, research, and community partners", items: [
      "Google, through the Future of Work Institute",
      "Cohere AI",
      "Communitech Hub: AI@Work program",
      "Royal Canadian Institute for Science",
      "Perimeter Institute for Theoretical Physics",
      "Canadian Association of Science Centres",
      "Balsillie School of International Affairs",
      "Centre for International Governance Innovation",
      "Canadian Science Policy Centre",
      "Amnesty International and UNICEF (University of Waterloo chapters)",
      "The GLOCAL Foundation of Canada"
    ] },
    { title: "Youth and the public", items: [
      "Sunnyside Middle School, Kitchener, leading to a public exhibition and a co-authored article",
      "Canadian Youth STEM Conference",
      "Youth Tech Labs, Waterloo Region",
      "Public debates and lectures, such as the Inaugural Groarke Debate at Trent University and the TRuST Network’s public lecture series",
      "Radio, print, and online media, including *The Globe and Mail* and CBC"
    ] }
  ],
  links: [
    { href: "news.html#media", text: "Talks and media" },
    { href: "resources.html", text: "Tools and teaching materials" }
  ]
};

SITE.projects = [
  {
    id: "uai-lab",
    group: "leadership",
    areas: ["labour", "data-bias", "infrastructure", "public-trust"],
    title: "The U&AI Lab",
    years: "2022–present",
    type: "Research lab",
    role: "Founder and Director",
    collaborators: "",
    image: "assets/img/uai-lab.jpg",
    imageAlt: "",
    keywords: ["responsible AI design", "AI literacy", "AI governance and policy", "research-creation"],
    summary: "A lab at the University of Waterloo that uses interdisciplinary and creative methods for responsible AI design, AI literacy, and AI governance and policy.",
    description: [
      "A lab at the University of Waterloo, funded by the Canada Foundation for Innovation, that uses interdisciplinary and creative methods for responsible AI design, AI literacy, and AI governance and policy. Four of Dr. Fan’s research areas are its case studies."
    ],
    outputs: [
      "Canada Research Chair (SSHRC Tier 2) in Technology and Social Change. 2022–2027.",
      "Grant: Principal Investigator, “Unseen-AI (U&AI) Lab.” Canada Foundation for Innovation, John R. Evans Leaders Fund. 2023–2028. Joint with the Ontario Research Fund.",
      "Grant: Principal Investigator, “Unseen-AI (U&AI) Lab.” Ontario Research Fund, Research Infrastructure. 2023–2028. Joint with the Canada Foundation for Innovation."
    ],
    links: [{ label: "U&AI Lab website", url: "https://uai-lab.github.io/" }]
  },
  {
    id: "hands-in-the-stack",
    group: "research-creation",
    areas: ["infrastructure"],
    title: "*Hands in the Stack*",
    years: "2024–present",
    type: "VR application",
    collaborators: "Caroline Huang and Haotian Mo, U&AI Lab",
    image: "assets/img/projects/hands-in-the-stack/main.jpg",
    imageAlt: "*Hands in the Stack*",
    gallery: [
      { src: "assets/img/projects/hands-in-the-stack/01.jpg", alt: "U&AI Lab members at a conference" },
      { src: "assets/img/projects/hands-in-the-stack/02.jpg", alt: "U&AI Lab members at a conference" },
      { src: "assets/img/projects/hands-in-the-stack/03.jpg", alt: "U&AI Lab members at a conference" }
    ],
    summary: "An immersive VR application about the environmental and labour costs of AI hardware.",
    description: [
      "Drawing on the U&AI Lab’s research into the natural resources, unsustainable computing practices, and unethical labour behind AI hardware, *Hands in the Stack: A VR Journey through AI’s Hardware Supply Chain* responds to the design ideologies of planned obsolescence and obfuscation that keep these costs out of view. The research stems from Dr. Fan’s early work on e-waste, natural resources, and invisible labour, such as [*e-Waste Peep Show*](project.html?id=e-waste-peep-show).",
      "The application was built in three stages: a visual storyboard translating research into narrative, an HTML proof of concept for play testing, and an immersive VR application built in Unity. Lab members first assessed how well the research translated into story, and 25 participants then evaluated the proof of concept through an anonymous survey on time spent in the application, narrative clarity, and knowledge gained. A final version is in progress."
    ],
    outputs: [
      "VR application: Huang, Caroline, Haotian Mo, and Lai-Tze Fan. *Hands in the Stack: A VR Journey through AI’s Hardware Supply Chain*. U&AI Lab. June 2026.",
      "Tool demonstration: Huang, Caroline, Haotian Mo, and Lai-Tze Fan. *Hands in the Stack: A VR Journey through AI’s Hardware Supply Chain*. 4S Conference “Making and Doing” event, Toronto, Canada. October 2026."
    ]
  },
  {
    id: "responsible-frt",
    group: "research-projects",
    areas: ["data-bias"],
    title: "Interdisciplinary Approaches toward Responsible Facial Recognition AI",
    years: "2025–present",
    type: "SSHRC Insight Grant",
    collaborators: "[Dr. Elliot Creager](https://ece.uwaterloo.ca/~ecreager/) (Co-Principal Investigator, Electrical and Computer Engineering, University of Waterloo) and the U&AI Lab",
    image: "assets/img/projects/responsible-frt/main.jpg",
    imageAlt: "Dr. Fan speaking, IEEE ETHICS conference, 2025",
    gallery: [
      { src: "assets/img/projects/responsible-frt/01.jpg", alt: "Research poster at the IEEE ETHICS conference, 2025" },
      { src: "assets/img/projects/responsible-frt/02.jpg", alt: "U&AI Lab members at a conference" },
      { src: "assets/img/projects/responsible-frt/03.jpg", alt: "Dr. Fan speaking, Brock University" },
      { src: "assets/img/projects/responsible-frt/04.jpg", alt: "U&AI Lab members at a conference" },
      { src: "assets/img/projects/responsible-frt/05.jpg", alt: "op-ed with Mary Wells" },
      { src: "assets/img/projects/responsible-frt/06.jpg", alt: "*Toronto Star* op-ed by Lai-Tze Fan, Ashley Mehlenbacher, and Mary Wells, 2024", credit: "*Toronto Star*, 1 October 2024" }
    ],
    summary: "Research on racial bias in facial recognition technology, combining technical auditing with critical discourse analysis.",
    description: [
      "This project pairs a review of a decade of facial recognition auditing research, including NIST’s Facial Recognition Vendor Test, with critical discourse analysis of how facial recognition companies describe their systems, and semiotic analysis of how images of faces are labelled as data.",
      "Led by Dr. Fan, the team developed a reusable critical discourse analysis template for examining how facial recognition companies represent their own ethical data practices. She presented it to engineers and practitioners at the 2025 IEEE International Symposium on Ethics in Engineering, Science, and Technology (ETHICS) and has since adapted it for ethics workshops for co-operative education students in Waterloo Region, through Kitchener’s Communitech Hub and its [AI@Work program](https://www.communitech.ca/programs/ai-at-work/).",
      "In 2025, the U&AI Lab and the SEMI Lab ran early research comparing retrieval-augmented generation (RAG) with AI agent methods for synthesizing research on ethical AI frameworks. A custom-built RAG system, which searches and cites source material rather than generating prescriptive answers, was tested against an off-the-shelf AI agent chatbot on the Lab’s collection of primary sources (2022–2026). The custom-built RAG system produced more precise and relevant results.",
      "The project is funded by a SSHRC Insight Grant (2025–2030), with earlier support from Waterloo.AI Nexus Seed Funding (2024–2025)."
    ],
    outputs: [
      "Grant: Principal Investigator, “Interdisciplinary Approaches toward Responsible Facial Recognition AI: Developing Technical, Ethical, and Regulatory Recommendations for Policymaking in Canada.” SSHRC Insight Grant. 2025–2030.",
      "Grant: Principal Investigator, “Interdisciplinary Approaches toward Responsible Facial Recognition AI.” University of Waterloo, Bob Harding and Lois Claxton Humanities and Social Sciences Endowment Fund. 2025–2026.",
      "Grant: Principal Investigator, “Can Facial Recognition Technologies be both Racially Diverse and Ethical?: Interdisciplinary Approaches to Data Collection and AI Design.” Waterloo.AI Institute, Nexus Seed Funding. 2024–2025.",
      "Plenary: Fan, Lai-Tze. “Interdisciplinary Approaches to Responsible AI Development and Regulation.” Créativités artificielles: approches critiques de l’IA. CRIHN and Université Côte d’Azur. Nice and Cannes, France. 27 April 2026.",
      "Plenary: Fan, Lai-Tze. “Can Facial Recognition AI be both Racially Diverse and Ethical?: Interdisciplinary Approaches to Responsible AI Development and Regulation.” IEEE-ETHICS Conference. Northwestern University, Evanston, USA. 7 June 2025.",
      "Keynote: Fan, Lai-Tze. “AI and Ethics: Responsible Approaches to Data Collection.” Marilyn Rose Lecture: “AI and Ethics Symposium.” Brock University, Canada. 26 February 2025.",
      "Conference paper: Kim, Jin Sol, Alisha Anat, Caroline Huang, Deacon Sham, Elliot Creager, and Lai-Tze Fan. “From RAGs to Informational Riches: Using A Context-Based LLM to Inform Policymaking for Facial Recognition Systems.” 2026 Meeting of 4S: Society for Social Studies of Science. Toronto, Canada. October 2026.",
      "Conference paper: Nguyen, Chloe, Jin Sol Kim, Lai-Tze Fan, and Elliot Creager. “Out of Sight, Out of Mind: Problems Perpetuated by Training on Facial Images Collected by De Facto Consent.” IEEE-ETHICS Conference. Northwestern University, USA. 7 June 2025.",
      "Lecture: Fan, Lai-Tze. “AI & Ethics: Can Facial Recognition Be Responsible?” The GLOCAL Foundation of Canada. Virtual. 8 November 2025.",
      "Panelist: Fan, Lai-Tze. “Ethical Data Collection for AI: Bridging Knowledge Platforms and Biometric Datasets.” Sponsored by the Canadian Federation for the Humanities and Social Sciences and INKE (Implementing New Knowledge Environments) Partnership. Congress of the Humanities and Social Sciences. George Brown College, Toronto, Canada. 1 June 2025."
    ]
  },
  {
    id: "unseen-hands",
    group: "books",
    rowOrder: 1,
    areas: ["labour"],
    title: "*Unseen Hands*",
    years: "2019–present",
    type: "Monograph in development",
    collaborators: "",
    image: "assets/img/projects/unseen-hands/main.jpg",
    imageAlt: "Historical photo of a woman typing on a typewriter",
    gallery: [
      { src: "assets/img/projects/unseen-hands/01.jpg", alt: "Dr. Fan speaking, Electronic Literature Organization keynote, 2021" },
      { src: "assets/img/projects/unseen-hands/02.jpg", alt: "U&AI Lab members at a conference" },
      { src: "assets/img/projects/unseen-hands/03.jpg", alt: "Typewriter from Dr. Fan’s research archive" },
      { src: "assets/img/projects/unseen-hands/04.jpg", alt: "Typewriter from Dr. Fan’s research archive" },
      { src: "assets/img/projects/unseen-hands/05.jpg", alt: "Typewriter from Dr. Fan’s research archive" },
      { src: "assets/img/projects/unseen-hands/06.jpg", alt: "Historical photo of a woman at a word processor", credit: "Woman at a word processor" },
      { src: "assets/img/projects/unseen-hands/07.jpg", alt: "Historical photo of programmers at the ENIAC computer", credit: "Programmers at ENIAC, US Army photo, c. 1946, public domain" },
      { src: "assets/img/projects/unseen-hands/08.jpg", alt: "Historical photo of switchboard operators", credit: "Telephone switchboard operators, historical photograph" }
    ],
    keywords: ["gendered design", "reverse engineering", "history of typewriters, computers, AI", "feminist technoscience", "science and technology studies"],
    summary: "This project addresses a gap in the study of women’s labour in science and technology: the ways in which technologies associated with gendered labour are already, in fact, gendered by design—and have been so since the Industrial era.",
    description: [
      "This project addresses a gap in the study of women’s labour in science and technology: the ways in which technologies associated with gendered labour are already, in fact, gendered by design—and have been so since the Industrial era.",
      "By analyzing the gendered design of the Industrial-era typewriter (1870s to 1910s), this project will offer a better understanding of the gendering of technology that has persisted with personal computers (1970s to 1990s) and AI virtual assistants such as Apple’s “Siri,” Amazon’s “Alexa,” and Microsoft’s “Cortana” (2010 onward). The research was funded by a SSHRC Insight Development Grant (2020–2023). In doing so, this project joins important conversations about the stories of historically marginalized and unseen women—including those in scholarly fields such as science and technology studies, gender studies, media studies, and STEM, as well as in public forums such as books, films, art, and social media."
    ],
    outputs: [
      "Grant: Principal Investigator, “Unseen Hands: A Material History of Women and Technoculture in 20th/21st C Writing Machines.” SSHRC Explore Seed Grant, University of Waterloo. 2019–2020.",
      "Grant: Principal Investigator, “Unseen Hands: A Material History of Women and Technoculture in 20th/21st C Writing Machines.” Hong Kong Research Grants Council, Early Career Scheme. 2018–2020. Declined because of a change of institution; the funds could not be transferred.",
      "Grant: Principal Investigator, “Unseen Hands: A Material History of Women and Technoculture in 20th/21st C Writing Machines.” Lingnan University, Hong Kong, Faculty Research Grant. 2017–2018. Declined because of a change of institution; the funds could not be transferred.",
      "Grant: Principal Investigator, “Unseen Hands: A Material History of the Gendered Design of Technologies from Typewriters to AI Virtual Assistants.” SSHRC Insight Development Grant. 2020–2023.",
      "Journal article: Fan, Lai-Tze. [“Reverse Engineering the Gendered Design of Amazon’s Alexa: Methods in Testing Closed-Source Code in Grey and Black Box Systems.”](https://dhq.digitalhumanities.org/vol/17/2/000700/000700.html) *Digital Humanities Quarterly* vol. 17, no. 2, 2023. Special issue: “Critical Code Studies.”",
      "Keynote: Fan, Lai-Tze. “Playing an Imitation Game with Apple’s Siri: E.Q., I.Q., and the Gendered Design of Artificial and Automated Intelligence.” 2023 Digital Humanities Summer Institute. University of Victoria, Canada. 15 June 2023.",
      "Keynote: Fan, Lai-Tze. [“Unseen Hands: On the Gendered Design of Virtual Assistants and the Limits of Creative AI.”](https://vimeo.com/555311411) *2021 Meeting of the international Electronic Literature Organization.* University of Bergen, Norway, and Aarhus University, Denmark. 26 May 2021.",
      "Keynote: Fan, Lai-Tze. “An Electronic Room of One’s Own: Women and the History of Digital Storytelling.” Launch of the Collaborative Digital Research Space. University of Toronto, Mississauga, Canada. 2 March 2020."
    ],
    links: []
  },
  {
    id: "ai-writing-creativity",
    group: "research-projects",
    areas: ["ai-creativity"],
    title: "AI, Writing, and Creativity",
    years: "2019–present",
    type: "Research program",
    collaborators: "",
    image: "assets/img/projects/ai-writing-creativity/main.jpg",
    imageAlt: "Poster for a talk by Dr. Fan, 2026",
    gallery: [
      { src: "assets/img/projects/ai-writing-creativity/01.jpg", alt: "Artwork" },
      { src: "assets/img/projects/ai-writing-creativity/02.jpg", alt: "Dr. Fan speaking, Center for Digital Narrative, University of Bergen" },
      { src: "assets/img/projects/ai-writing-creativity/03.jpg", alt: "Dr. Fan speaking, Toulouse" },
      { src: "assets/img/projects/ai-writing-creativity/04.jpg", alt: "Dr. Fan speaking, University of Toronto Scarborough" }
    ],
    summary: "What generative AI means for authorship, creative writing, and the value of artistic process.",
    description: [
      "This project asks how generative AI changes what it means to write and to create. It compares AI-generated and human-edited poetry, examines creative coding as a critical practice in the writing classroom, and argues that artistic process and context matter more than ever when AI can produce remarkable-looking outcomes on demand."
    ],
    outputs: [
      "Keynote: Fan, Lai-Tze. [“Unseen Hands: On the Gendered Design of Virtual Assistants and the Limits of Creative AI.”](https://vimeo.com/555311411) 2021 Meeting of the international Electronic Literature Organization. University of Bergen, Norway, and Aarhus University, Denmark. 26 May 2021.",
      "Book chapter: Fan, Lai-Tze. “Symbiotic Authorship: A Comparative Textual Criticism of AI-Generated and Human-Edited Poetry.” *ReRites: Responses*, edited by Stephanie Strickland, Anteism, 2019, pp. 57–64.",
      "Special issue: Spinosa, Dani, and Lai-Tze Fan, editors. [“Decoding Canadian Digital Poetics.”](project.html?id=decoding-canadian-digital-poetics) *electronic book review*. 7 February 2021.",
      "Plenary: Fan, Lai-Tze. “How does Access to AI impact Human Creativity and Humanistic Research?” 2024 Meeting of the Canadian Society for Digital Humanities. Congress 2024 of the Humanities and Social Sciences. 21 June 2024.",
      "Lecture: Fan, Lai-Tze. “Supports, gestes, écritures après l’intelligence artificielle.” Laboratoire Patrimoine, Littérature, Histoire. Université de Toulouse, France. 21 March 2025.",
      "Lecture: Fan, Lai-Tze. “AI Storytelling out of the Black Box.” Center for Digital Narrative, University of Bergen, Norway. 18 March 2025.",
      "Panelist: Fan, Lai-Tze. “Show Your Work!” Panel: “Authorship and the Human.” Intelligence Humanities: Authorship, Auctoritas, and Generative AI. Northwestern University, Chicago, USA. 19 November 2026.",
      "Roundtable speaker: Fan, Lai-Tze. “Roundtable on Bridging Electronic Literature and Critical Code Studies (a *Digital Humanities Quarterly* discussion).” 2023 Meeting of the international Electronic Literature Organization. University of Coimbra, Portugal. July 2023.",
      "Panelist: Fan, Lai-Tze. “The Implications of Artificial Intelligence in Modes of Digital Artistic Creations.” Night of Ideas 2018: Power to Imagination. Institut Français; Consulate General of France in Hong Kong & Macao, Hong Kong. 25 January 2018."
    ]
  },
  {
    id: "gendered-design",
    group: "research-projects",
    areas: ["labour"],
    title: "Gendered Design of Technology",
    years: "2017–present",
    type: "Research program",
    collaborators: "",
    image: "assets/img/projects/gendered-design/main.jpg",
    imageAlt: "Typewriter from Dr. Fan’s research archive",
    gallery: [
      { src: "assets/img/projects/gendered-design/01.jpg", alt: "Typewriter from Dr. Fan’s research archive" },
      { src: "assets/img/projects/gendered-design/02.jpg", alt: "Typewriter from Dr. Fan’s research archive" },
      { src: "assets/img/projects/gendered-design/03.jpg", alt: "Typewriter from Dr. Fan’s research archive" },
      { src: "assets/img/projects/gendered-design/04.jpg", alt: "Poster for a talk by Dr. Fan, 2023" },
      { src: "assets/img/projects/gendered-design/05.jpg", alt: "Diagram of Turing’s imitation game" }
    ],
    keywords: ["gendered design", "reverse engineering", "AI voice assistants", "typewriters", "feminist technoscience"],
    summary: "How technologies associated with women’s labour, from the typewriter to AI voice assistants, are gendered by design.",
    description: [
      "This project studies how technologies associated with women’s labour are gendered by design, from the Industrial-era typewriter to personal computers and AI voice assistants such as Apple’s Siri and Amazon’s Alexa. Dr. Fan combines archival research, such as typewriter manuals and advertisements, with reverse engineering of closed-source AI systems to show how assumptions about gender and labour are built into technologies and carried from one to the next.",
      "The project was funded by a SSHRC Insight Development Grant (2020–2023) and leads to Dr. Fan’s monograph in development, [*Unseen Hands*](project.html?id=unseen-hands). Her article on the gendered design of Amazon’s Alexa placed third for Best DH Short Publication in the 2023 Digital Humanities Awards and was covered by the *Toronto Star*."
    ],
    outputs: [
      "Book in development: Fan, Lai-Tze. [*Unseen Hands: The Gendered Design of Technologies from Typewriters to A.I. Digital Assistants*](project.html?id=unseen-hands). Monograph.",
      "Journal article: Fan, Lai-Tze. [“Reverse Engineering the Gendered Design of Amazon’s Alexa: Methods in Testing Closed-Source Code in Grey and Black Box Systems.”](https://dhq.digitalhumanities.org/vol/17/2/000700/000700.html) *Digital Humanities Quarterly* vol. 17, no. 2, 2023. Third place, Best DH Short Publication, 2023 Digital Humanities Awards.",
      "Keynote: Fan, Lai-Tze. [“Unseen Hands: On the Gendered Design of Virtual Assistants and the Limits of Creative AI.”](https://vimeo.com/555311411) 2021 Meeting of the international Electronic Literature Organization. University of Bergen, Norway, and Aarhus University, Denmark. 26 May 2021.",
      "Keynote: Fan, Lai-Tze. “Playing an Imitation Game with Apple’s Siri: E.Q., I.Q., and the Gendered Design of Artificial and Automated Intelligence.” 2023 Digital Humanities Summer Institute. University of Victoria, Canada. 15 June 2023.",
      "Conference paper: Fan, Lai-Tze. “How ‘Dumb’ AI became Feminized: Methods in Uncovering the Gendered Design of Modern Technologies.” 2023 Colloque du CRIHN. Université de Montréal, Canada. 11 October 2023.",
      "Lecture: Fan, Lai-Tze. “Gendered by Design: Uncovering a Material History of Women in Technocapitalism.” University of Guelph, Canada. 23 March 2023.",
      "Press: Julien, Reanna. [“University of Waterloo research finds Amazon’s Alexa reinforces gender stereotypes. Here’s how.”](https://www.thestar.com/news/gta/university-of-waterloo-research-finds-amazons-alexa-reinforces-gender-stereotypes-heres-how/article_9aedf3c6-951e-11ee-ad75-43dd81a1d7a3.html) *Toronto Star*. 11 December 2023.",
      "Press: [“Is Alexa sexist? In short, yes.”](https://uwaterloo.ca/news/media/alexa-sexist-short-yes) *Waterloo News*, University of Waterloo. 7 December 2023.",
      "Podcast: [“Gendered AI and Editorial Labour in Digital Culture with Lai-Tze Fan.”](https://electronicbookreview.com/essay/episode-6-gendered-ai-and-editorial-labour-in-digital-culture-with-lai-tze-fan/) *Off Center*, published in *electronic book review*. 11 February 2024."
    ]
  },
  {
    id: "ai-hardware",
    group: "research-projects",
    areas: ["infrastructure"],
    title: "AI Hardware and the Environment",
    years: "2016–present",
    type: "Research program",
    collaborators: "",
    image: "assets/img/projects/ai-hardware/main.jpg",
    imageAlt: "*Hands in the Stack*",
    gallery: [
      { src: "assets/img/projects/ai-hardware/01.jpg", alt: "*Digital Nature*" },
      { src: "assets/img/projects/ai-hardware/02.jpg", alt: "*Digital Nature*" }
    ],
    keywords: ["media infrastructure", "e-waste", "planned obsolescence", "supply chains", "research-creation"],
    summary: "The natural resources, labour, and planned obsolescence behind computing and AI hardware.",
    description: [
      "This project traces the natural resources, labour, and planned obsolescence behind computing and AI hardware, and the design ideologies that keep those costs out of view. Dr. Fan combines reverse engineering of hardware and media infrastructure studies with research-creation, making games and installations that show audiences what is usually hidden.",
      "It began with Dr. Fan’s research-creation on electronic waste, [Open (Re)source](project.html?id=open-resource) and [*e-Waste Peep Show*](project.html?id=e-waste-peep-show), and continues in the U&AI Lab’s VR application [*Hands in the Stack*](project.html?id=hands-in-the-stack)."
    ],
    outputs: [
      "Book chapter: Fan, Lai-Tze. “From Screen to Silicon: Reverse Engineering the Computational Infrastructure of Nick Montfort’s *Round*.” *Digital Narrative Spaces: An Interdisciplinary Examination*, edited by Daniel Punday, Routledge, 2021, pp. 88–108.",
      "Book chapter: Fan, Lai-Tze. “*e-Waste Peep Show*: A Research-Creation Project on the (In)visibility of Technological Waste.” *Right Research: Modelling Sustainable Research Practices in the Anthropocene*, edited by Chelsea Miya, Oliver Rossier, and Geoffrey Rockwell, Open Book Publishers, 2021, pp. 257–273.",
      "VR application: Huang, Caroline, Haotian Mo, and Lai-Tze Fan. [*Hands in the Stack: A VR Journey through AI’s Hardware Supply Chain*](project.html?id=hands-in-the-stack). U&AI Lab, 2024–present. Tool demonstration at the 4S Conference “Making and Doing” event, Toronto, Canada, October 2026.",
      "Installation: Fan, Lai-Tze. [*e-Waste Peep Show; or, on Seeing and Not Wanting to be Seen*](project.html?id=e-waste-peep-show). 2018–2019.",
      "Game: Fan, Lai-Tze. [Open (Re)source](project.html?id=open-resource). 2016.",
      "Conference paper: Fan, Lai-Tze. “*e-Waste Peep Show*: The Aesthetics and Politics of Trash.” 2019 R-CADE Symposium, Rutgers University, Camden, USA. 19 April 2019.",
      "Conference presentation: Fan, Lai-Tze. “Everyone’s IKEA Table: Re-Thinking Material Objects and Material Residue in Maker Culture.” Panel: “Beyond Making 2: Remaking, Counterfunctionality, and Crapentry.” 2018 Meeting of the Society of Literature, Science, and the Arts. Toronto, Canada. 16 November 2018.",
      "Conference presentation: Fan, Lai-Tze. “Smarter than ‘Smart’: Using Interactive Narratives to Represent the Life Cycles of Digital Devices.” Panel: “Narrative Palindromes I: Beginnings.” 2018 Meeting of the Electronic Literature Organization. University of Québec at Montréal, Canada. 15 August 2018."
    ]
  },
  {
    id: "ai-literacy",
    group: "research-projects",
    areas: ["public-trust"],
    title: "AI Literacy and Public Engagement",
    years: "2023–present",
    type: "Public engagement initiative",
    collaborators: "U&AI Lab; TRuST Network; Royal Canadian Institute for Science; Sunnyside Middle School, Kitchener",
    image: "assets/img/projects/ai-literacy/main.jpg",
    imageAlt: "Panel, gender and technology, Kitchener-Waterloo",
    gallery: [
      { src: "assets/img/projects/ai-literacy/01.jpg", alt: "Podcast featuring Dr. Fan" },
      { src: "assets/img/projects/ai-literacy/02.jpg", alt: "Poster for a talk by Dr. Fan, 2025" },
      { src: "assets/img/projects/ai-literacy/03.jpg", alt: "Poster for a talk by Dr. Fan, 2024" },
      { src: "assets/img/projects/ai-literacy/04.jpg", alt: "Poster for a talk by Dr. Fan, 2023" },
      { src: "assets/img/projects/ai-literacy/05.jpg", alt: "Poster for a talk by Dr. Fan, 2025" },
      { src: "assets/img/projects/ai-literacy/06.jpg", alt: "Dr. Fan speaking, AI literacy", credit: "Diagram from the Stanford AI Lab blog, “LinkBERT,” 2022" },
      { src: "assets/img/projects/ai-literacy/07.jpg", alt: "Dr. Fan speaking, AI literacy" }
    ],
    summary: "Helping students, educators, and the public understand how AI works, where it falls short, and how to use it critically.",
    description: [
      "This project brings together Dr. Fan’s and the U&AI Lab’s teaching and public engagement on AI: workshops, talks, interviews, and classroom conversations that help students, educators, and the public understand how AI systems work, what they can and cannot do, and how to use them critically.",
      "In 2024, U&AI Lab workshops at Sunnyside Middle School in Kitchener with 250 students led to a public art exhibition and a co-authored article, [*Dreaming Ourselves Forward: The Sunnyside Wisdom Project*](project.html?id=dreaming-ourselves-forward).",
      "The initiative tests new methods in science communication, such as hands-on workshops, AI art, and public exhibitions, that invite people to explore AI for themselves rather than only hear about it. It is closely tied to the [TRuST Scholarly Network](project.html?id=trust), which Dr. Fan co-directs: through TRuST, she brings the same approach to public lectures and youth outreach, such as “Artificial Intelligence: Should It Be Trusted?” at the Perimeter Institute (2024) and the Canadian Youth STEM Conference (2024).",
      "Dr. Fan also speaks with educators and the public about AI, from teaching with generative AI at the University of Waterloo’s Centre for Teaching Excellence and on the *Podagogies* podcast to public events such as the Inaugural Groarke Debate at Trent University and the Ontario Council of University Libraries’ Beyond the Algorithm Reading Club."
    ],
    outputs: [
      "Panelist: Fan, Lai-Tze. [“AI: Friend or Foe? Dr. Lai-Tze Fan (U Waterloo) versus Dr. Makhan Virdi (NASA).”](https://www.youtube.com/watch?v=uZ_7qeOaqow) Inaugural Groarke Debate, Trent University, Canada. 10 October 2024.",
      "Panelist: Fan, Lai-Tze. “Responsible Use of AI, Trust, and Transparency in Decision Making.” AI & Freshwater Forum. Canada Water Agency. 6 October 2026.",
      "Lecture: Fan, Lai-Tze. “AI, Misinformation, and Equity.” Science Connections Community of Practice (CoP) session. Canadian Association of Science Centres. Virtual. 25 November 2025.",
      "Panelist: Fan, Lai-Tze. “Antagonistic Responses to Science and Technology in the Academy.” Faculty of Arts and Office of Research, University of Waterloo, Canada. 29 November 2023.",
      "Panelist: Fan, Lai-Tze. “Mitigating Risks in AI.” Math & Computing Research Discovery Days. Faculty of Mathematics, University of Waterloo, Canada. 2 November 2023."
    ]
  },
  {
    id: "trust",
    group: "research-projects",
    areas: ["public-trust"],
    title: "TRuST Scholarly Network",
    years: "2023–present",
    type: "Research network",
    collaborators: "Nobel Laureate Donna Strickland (Co-Director) and Dean of Engineering Mary Wells (Advising Dean)",
    image: "assets/img/projects/trust/main.jpg",
    imageAlt: "Panel, TRuST Network AI event, 2023",
    gallery: [
      { src: "assets/img/projects/trust/01.jpg", alt: "Dr. Fan with colleagues" },
      { src: "assets/img/projects/trust/02.jpg", alt: "Dr. Fan with colleagues" },
      { src: "assets/img/projects/trust/03.jpg", alt: "Dr. Fan with colleagues" },
      { src: "assets/img/projects/trust/04.jpg", alt: "Event at the Balsillie School of International Affairs" },
      { src: "assets/img/projects/trust/05.jpg", alt: "Panel, TRuST Network AI event, 2023" },
      { src: "assets/img/projects/trust/06.jpg", alt: "Panel, TRuST Network AI event, 2023" },
      { src: "assets/img/projects/trust/07.jpg", alt: "Panel, TRuST Network AI event, 2023" },
      { src: "assets/img/projects/trust/08.jpg", alt: "Poster for a talk by Dr. Fan, 2025" }
    ],
    summary: "Studying and promoting informed public trust in science, technology, and health.",
    description: [
      "New innovations in medicine, AI, and science--alongside declining trust in scientific and critical expertise exacerbated by misinformation and disinformation--create an urgent need for constructive conversations about trust across social sectors. The Trust in Research Undertaken in Science and Technology (TRuST) Scholarly Network (established 2023) focuses on better understanding and promoting informed public trust in science, health, and technology.",
      "TRuST launched at the University of Waterloo in January 2023, with inaugural Co-Directors Ashley Rose Mehlenbacher and Donna Strickland (2018 Nobel Laureate in Physics). Dr. Fan joined its inaugural Board of Directors in 2023 and became Co-Director with Dr. Strickland in 2025.",
      "TRuST hosts a public lecture series, including “Artificial Intelligence: Should It Be Trusted?” at the Perimeter Institute (2024), and symposia such as “TRuSTing Health Care in the Age of AI” with the Balsillie School of International Affairs (2026), which brought together 50 experts across social sectors. Dr. Fan leads its project “TRuST and Innovation: A Collaborative Exchange for Infrastructures of Trust from Insight to Impact” (2026–2028), which works with local stakeholders across research, industry, policy, and community to build infrastructures of trust."
    ],
    outputs: [
      "Journal article: Mehlenbacher, Ashley Rose, Brad Mehlenbacher, Paula Nuñez de Villavicencio, Lai-Tze Fan, Justin Steinburg, Kari D. Weaver, Kieran O’Doherty, Makhan Virdi, Samantha B. Meyer, Mary Wells, and Donna Strickland. “Trust in Science: The Wicked Problem of Trust in Science and the Role of Rhetorical Problem Setting.” *POROI (Project on the Rhetoric of Inquiry)*. Accepted 2026.",
      "Op-ed: Fan, Lai-Tze, Mary Wells, and Ashley Rose Mehlenbacher. [“It’s easier than ever for bad actors to steal women’s faces – and even their voices. We must do more to prevent it.”](https://www.thestar.com/opinion/contributors/its-easier-than-ever-for-bad-actors-to-steal-womens-faces-and-even-their-voices/article_a46b2bf4-7aaf-11ef-bd0c-07598cce42f2.html) *The Toronto Star*. 1 October 2024.",
      "Symposium: Co-Chair, “TRuSTing Health Care in the Age of AI.” TRuST Scholarly Network and Balsillie School of International Affairs. 5 May 2026.",
      "Public lecture: Fan, Lai-Tze, panelist. [“Artificial Intelligence: Should It Be Trusted?”](https://www.youtube.com/watch?v=NXZnX5k2m3A) TRuST Scholarly Network Lecture Series. Perimeter Institute, Waterloo, Canada. 17 January 2024.",
      "Panelist: Fan, Lai-Tze. [“Trust Issues: Science, Skepticism, & Showing Up.”](https://www.youtube.com/watch?v=H7-NrDum03M) Royal Canadian Institute for Science and the Gairdner Foundation. 9 October 2025.",
      "Panelist: Fan, Lai-Tze. “Navigating Misinformation: Trust in Information in the Digital Age.” University of Waterloo Libraries Alumni Event. 3 October 2024.",
      "Panelist: Fan, Lai-Tze. “Trust in Research Undertaken in Science and Technology.” Canadian Youth STEM Conference. Waterloo, Canada. 15 June 2024.",
      "Grant: Principal Investigator, “TRuST and Innovation: A Collaborative Exchange for Infrastructures of Trust from Insight to Impact.” University of Waterloo Global Futures Fund. 2026–2028."
    ],
    links: [{ label: "TRuST website", url: "https://uwaterloo.ca/trust-research-undertaken-science-technology-scholarly-network/" }]
  },
  {
    id: "dreaming-ourselves-forward",
    group: "research-creation",
    areas: ["public-trust"],
    title: "*Dreaming Ourselves Forward: The Sunnyside Wisdom Project*",
    years: "2024",
    type: "AI installation",
    collaborators: "Sunnyside Middle School students (2024 cohort), Graham Baechler, and Tatum Weicker",
    image: "assets/img/projects/dreaming-ourselves-forward/main.jpg",
    imageAlt: "*Dreaming Ourselves Forward* at Sunnyside Middle School",
    gallery: [
      { src: "assets/img/projects/dreaming-ourselves-forward/01.jpg", alt: "*Dreaming Ourselves Forward* at Sunnyside Middle School" },
      { src: "assets/img/projects/dreaming-ourselves-forward/02.jpg", alt: "*Dreaming Ourselves Forward* at Sunnyside Middle School" },
      { src: "assets/img/projects/dreaming-ourselves-forward/03.jpg", alt: "*Dreaming Ourselves Forward* at Sunnyside Middle School" },
      { src: "assets/img/projects/dreaming-ourselves-forward/04.jpg", alt: "*Dreaming Ourselves Forward* at Sunnyside Middle School" },
      { src: "assets/img/projects/dreaming-ourselves-forward/05.jpg", alt: "*Dreaming Ourselves Forward* at Sunnyside Middle School" }
    ],
    summary: "A public exhibition of AI-generated art by 250 middle school students, created through workshops on critical and creative prompt engineering.",
    description: [
      "In 2024, U&AI Lab workshops on creative and critical prompt engineering at Sunnyside Middle School in Kitchener brought together 250 grade 7 and 8 students. Using the Dream.AI art generator, the students made images that imagine their futures, and they reflected on what the AI tool could and could not do.",
      "The work led to a public exhibition at the Stanley Park Community Centre in June 2024 and to an article of the same name, co-authored with the students, Graham Baechler, and Tatum Weicker in *the digital review*. It is part of Dr. Fan’s wider work on [AI literacy and public education](project.html?id=ai-literacy)."
    ],
    outputs: [
      "AI installation: Sunnyside Middle School students (Kitchener-Waterloo, Canada), Graham Baechler, Lai-Tze Fan, and Tatum Weicker. *Dreaming Ourselves Forward: The Sunnyside Wisdom Project.* Dream.AI art generator. 2024. Exhibited at Stanley Park Community Centre, Kitchener-Waterloo, Canada. 3–15 June 2024.",
      "Journal article: Lai-Tze Fan, Sunnyside Middle School students (2024 cohort), Graham Baechler, and Tatum Weicker. [“*Dreaming Ourselves Forward*: The Sunnyside Wisdom Project.”](https://thedigitalreview.com/issue04/sunnyside-wisdom/index.html) *the digital review*, vol. 4. Special issue: “Augmenting Creativity.” 9 June 2024."
    ],
    links: [{ label: "Read the article", url: "https://thedigitalreview.com/issue04/sunnyside-wisdom/index.html" }, { label: "Original project website", url: "https://sites.google.com/wrdsb.ca/sunnysidewisdomproject/home" }]
  },
  {
    id: "critical-creative-dh",
    group: "research-projects",
    areas: ["storytelling"],
    title: "Critical and Creative Digital Humanities",
    years: "2012–present",
    type: "Research program",
    collaborators: "",
    image: "assets/img/projects/critical-creative-dh/main.jpg",
    imageAlt: "Signature wall at ELO @25: Love Letters to Past and Futures, the 2025 Electronic Literature Organization conference",
    gallery: [
      { src: "assets/img/projects/critical-creative-dh/01.jpg", alt: "Artwork" },
      { src: "assets/img/projects/critical-creative-dh/02.jpg", alt: "Electronic Literature Organization gathering" },
      { src: "assets/img/projects/critical-creative-dh/03.jpg", alt: "Electronic Literature Organization gathering" },
      { src: "assets/img/projects/critical-creative-dh/04.jpg", alt: "Electronic Literature Organization gathering" },
      { src: "assets/img/projects/critical-creative-dh/05.jpg", alt: "Electronic Literature Organization gathering" }
    ],
    keywords: ["critical digital humanities", "electronic literature", "digital storytelling", "locative media", "critical making", "digital pedagogy"],
    summary: "Critical and reflexive approaches to digital tools in literary and cultural research, and creative, hands-on methods for teaching with them.",
    description: [
      "This project brings together Dr. Fan’s work on critical and creative digital humanities: how digital tools can support humanistic and reflexive inquiry, how students and researchers can learn to make with them critically, and how electronic literature can be read and theorized.",
      "In the award-winning paper “The Value of Narratives in a Reflexive Digital Humanities” (2018), Dr. Fan proposed a computational method for literary engagement and text analysis, in relation to emergent practices such as macro reading and [non-consumptive reading](http://www.samplereality.com/2013/05/22/the-poetics-of-non-consumptive-reading/). The research addresses tensions in representing elements of literary fiction, including figurative meaning and intermedial narration, through digital tools such as NoSQL databases and data visualization. Its early stages received the Alliance of Digital Humanities Organizations’ 2015 [Lisa Lena Opas-Hänninen Young Scholar Prize](https://ach.org/news/2015/06/lisa-lena-opas-hanninen-young-scholar-prize/).",
      "Dr. Fan’s pedagogical approach to critical and creative digital humanities treats making with digital tools as a form of inquiry. Through “Digital Making & Practice” (2018), funded by an Outcomes-Based Education grant at Lingnan University, Hong Kong, she redesigned her undergraduate course “Digital Cultural Studies” around hands-on training in digital tools for humanities and cultural studies research. Student projects led to online resources and workshops on digital making and practice for other professors and departments, and she continues this approach in workshops such as “Twine as a Platform for Digital Storytelling” (2020).",
      "Dr. Fan’s theory and criticism of electronic literature examines how digital narratives are shaped by space, material contingency, and the platforms that carry them: from spatial form theory and electronic literature (2012) to locative media narratives (2017, 2018), games that promote racial equity (2021), and the history of women in digital storytelling (2020). For electronic literature in practice, see her [research-creation](research.html#type-research-creation).",
      "Related projects include Dr. Fan’s PhD dissertation on intermediality, [*The Intermedial*](project.html?id=the-intermedial), and the special issue [“Decoding Canadian Digital Poetics”](project.html?id=decoding-canadian-digital-poetics)."
    ],
    outputs: [
      "Grant: Principal Investigator, “The Electronic Literature Organization @25 International Conference.” SSHRC Connection Grant. 2025–2026.",
      "Conference: Co-Chair, 2025 Meeting of the Electronic Literature Organization. University of Waterloo and York University, Canada. 10–13 July 2025.",
      "Journal article: Fan, Lai-Tze. “On the Value of Narratives in a Reflexive Digital Humanities: Towards Representing Figurative Meaning in the Database.” *Digital Studies/Le champ numérique* vol. 8, no. 1, 2018, pp. 1-29. DOI: [http://doi.org/10.16995/dscn.285](http://doi.org/10.16995/dscn.285)",
      "Journal article: Didur, Jill, and Lai-Tze Fan. “Between Landscape and the Screen: Locative Media, Transitive Reading, and Environmental Storytelling.” *Media Theory* vol. 2, no. 1, 2018, pp. 79–107. Special issue: “Geospatial Memory.”",
      "Journal article: Fan, Lai-Tze. “Writing while Wandering: Material and Spatial Contingency in Locative Media Narratives.” *Convergence: The International Journal of Research into New Media Technologies* vol. 23, no. 1, 2017, pp. 5–19. Special issue: “Writing Digital: Practice, Performance, Theory.”",
      "Journal article: Fan, Lai-Tze. “Moving through the Narrative: Spatial Form Theory and the Space of Electronic Literature.” *The Refractory: A Journal of Entertainment Media* vol. 21, 2012, n.p. Special issue: “Digital Cartography: Screening Space.”",
      "Journal article: Fan, Lai-Tze, Kishonna L. Gray, and Aynur Kadir. [“How to Design Games that Promote Racial Equity.”](https://electronicbookreview.com/essay/games-racial-equity/) *electronic book review*. Special issue: “Critical Making, Critical Design.” 12 September 2021.",
      "Book chapter: Tschofen, Monique, Nataleah Hunter-Young, Lai-Tze Fan, and Dan Browne. “Reforming Critique: Critical Making as Method and Practice.” *Comparative Literature in Canada: Issues of Scholarship, Pedagogy and Publishing in the Contemporary Conjuncture*, edited by Susan Ingram and Irene Sywenky, Lexington Books, 2020, pp. 135–157.",
      "Keynote: Fan, Lai-Tze. “An Electronic Room of One’s Own: Women and the History of Digital Storytelling.” Launch of the Collaborative Digital Research Space. University of Toronto, Mississauga, Canada. 2 March 2020.",
      "Conference presentation: Fan, Lai-Tze. “On the Value of Narratives in a Reflexive Digital Humanities.” Panel: “Reading and Narrativity.” Canadian Society for Digital Humanities and Association for Computers and the Humanities. Congress 2015 of the Humanities and Social Sciences. Ottawa, Canada. 2 June 2015. *Awarded the Alliance of Digital Humanities Organizations’ Lisa Lena Opas-Hänninen Young Scholar Prize (2015).*",
      "Workshop: Fan, Lai-Tze. “Twine as a Platform for Digital Storytelling.” Launch of the Collaborative Digital Research Space. University of Toronto, Mississauga, Canada. 2 March 2020.",
      "Pedagogy grant: Fan, Lai-Tze. “Digital Making & Practice: A Pedagogical Initiative for Long-Term Technological Training, Sustainability, & Impact.” Outcomes-Based Education Fund, Lingnan University, Hong Kong. 2018."
    ],
    links: []
  },
  {
    id: "entwine",
    group: "books",
    rowOrder: 1,
    areas: ["publishing-pedagogy"],
    title: "*EnTwine: Critical and Creative Teaching with Twine*",
    years: "2021–2026",
    type: "Edited book",
    collaborators: "Emily Christina Murphy",
    image: "assets/img/projects/entwine/main.jpg",
    imageAlt: "*EnTwine*",
    gallery: [
      { src: "assets/img/projects/entwine/01.jpg", alt: "*EnTwine*" }
    ],
    keywords: ["Twine digital storytelling", "pedagogy", "research-creation"],
    summary: "This collection is about communities of practice that use the digital storytelling platform Twine to teach.",
    description: [
      "*EnTwine* was published in November 2026 by Amherst College Press. It is open access and free to read online, with PDF, EPUB, and audiobook versions available to download.",
      "This collection is about communities of practice that use the digital storytelling platform Twine to teach. As a tool used by communities that include writers, artists, game designers, programmers, and more, Twine offers new ways to think about pedagogy as a dynamic practice, including through its subjects and communities.",
      "In this sense, this critical collection, *EnTwine*, is wound up in the dynamics of pedagogy. Across the entwined fields and epistemologies that are explored in this collection, the editors draw upon two primary frameworks: public pedagogy and critical pedagogy, especially for the ways in which they highlight the need for inclusive practices in the theorization and application of unique pedagogical modes.",
      "From the publisher:",
      "*EnTwine: Critical and Creative Teaching with Twine* is the first full-length collection devoted to teaching with the popular digital story-telling platform Twine. Until now, few scholarly accounts have focused on how disparate communities use, share, and learn about Twine. Contributors to this volume demonstrate how Twine helps to forge communities of practice committed to learning and sharing together, inside and outside of classrooms. The book’s case studies range across humanities, STEM, industry, and activist contexts.",
      "Authors from across the world share how they use Twine in teaching--whether creating Twines for students, holding workshops, or using Twine to build communities and preserve the voices of the people who use it. Readers will find practical examples in the Twine Objects featured at the end of each section as well as a wealth of open-access resources hosted in an online repository and connected to the book’s digital version. *EnTwine* invites readers, teachers, students, and makers of all kinds to learn, adapt, share, and teach with Twine."
    ],
    outputs: [],
    links: [{ label: "Read the book (free/open access)", url: "https://www.fulcrum.org/concern/monographs/gh93h2880" }, { label: "Teaching resources", url: "https://entwine-collection.github.io/EnTwineCollectionResources/" }]
  },
  {
    id: "memory-eternal",
    group: "research-creation",
    areas: ["storytelling"],
    title: "*Memory Eternal: The Book of Mourning*",
    years: "2023",
    type: "VR application",
    collaborators: "The Decameron Collective: Jolene Armstrong, Kelly Egan, Caitlin Fisher, Angela Joosse, Kari Maaren, Siobhan O’Flynn, Izabella Pruska-Oldenhof, and Monique Tschofen",
    image: "assets/img/projects/memory-eternal/main.jpg",
    imageAlt: "*Memory Eternal*",
    gallery: [
      { src: "assets/img/projects/memory-eternal/01.jpg", alt: "*Memory Eternal*" },
      { src: "assets/img/projects/memory-eternal/02.jpg", alt: "*Memory Eternal*" },
      { src: "assets/img/projects/memory-eternal/03.jpg", alt: "*Memory Eternal*" }
    ],
    summary: "An award-winning VR world of 17 storytelling works about grief and loss, by the Decameron Collective.",
    description: [
      "*Memory Eternal* (Вічна Пам’ять) is a single-user virtual reality world by the [Decameron Collective](project.html?id=decameron-collective). Set in a surreal underworld bounded by rivers of woe, lamentation, and forgetfulness, it gathers 17 storytelling works--including 360-degree video, spatialized sound, film, text, and AI-generated images and video--that explore grief and loss at personal, societal, and planetary scales.",
      "Dr. Fan contributed as a writer, researcher, and UX and UI consultant, and created two of its works, the still images “0327” and “0328.” *Memory Eternal* won the 2023 Digital Humanities Award for “Best Use of DH for Fun,” and was shortlisted for the 2023 New Media Writing Prize (UK) for interactive fiction."
    ],
    outputs: [
      "VR installation: Armstrong, Jolene, Kelly Egan, Lai-Tze Fan, Caitlin Fisher, Angela Joosse, Kari Maaren, Siobhan O’Flynn, Izabella Pruska-Oldenhof, and Monique Tschofen. *Memory Eternal: The Book of Mourning*. Unity for VR. 2023. *Role:* Writer, researcher, UX/UI consultant.",
      "VR installation works: Fan, Lai-Tze. “0327” and “0328.” Still images. *Memory Eternal.* 2023.",
      "Award: Winner, 2023 Digital Humanities Awards, “Best Use of DH for Fun.” [Results](http://dhawards.org/dhawards2023/results/)",
      "Award: Shortlisted, 2023 New Media Writing Prize (UK), “Interactive Fiction.”",
      "Exhibition: The Decameron Collective. *Memory Eternal: The Book of Mourning*. 2023 Meeting of the Electronic Literature Organization. Coimbra, Portugal. 12–15 July 2023.",
      "Roundtable: The Decameron Collective. “Mourning, Memory, and Immersive Empathy in ‘Memory Eternal’ Вічная Пам’ять: Book of Mourning.” 2023 Meeting of the Electronic Literature Organization. Coimbra, Portugal. July 2023.",
      "Conference presentation: Tschofen, Monique, Jolene Armstrong, Caitlin Fisher, Kari Maaren, Siobhan O’Flynn, Izabella Pruska-Oldenhof, Kelly Egan, Angela Joosse, and Lai-Tze Fan. “Digital Humanities as Memory Work: *Memory Eternal* as a Virtual Site of Mourning.” 2024 Global Digital Humanities Symposium. 20 March 2024."
    ],
    links: [{ label: "Project page on the Decameron Collective site", url: "https://www.decameroncollective.com/memory-eternal-doc-2023" }]
  },
  {
    id: "decameron-2-0",
    group: "research-creation",
    areas: ["storytelling"],
    title: "*Decameron 2.0*",
    years: "2022–2023",
    type: "Virtual art gallery",
    collaborators: "The Decameron Collective: Jolene Armstrong, Kelly Egan, Caitlin Fisher, Angela Joosse, Kari Maaren, Siobhan O’Flynn, Izabella Pruska-Oldenhof, and Monique Tschofen",
    image: "assets/img/projects/decameron-2-0/main.jpg",
    imageAlt: "*Decameron 2.0*",
    gallery: [
      { src: "assets/img/projects/decameron-2-0/01.jpg", alt: "*Decameron 2.0*" },
      { src: "assets/img/projects/decameron-2-0/02.jpg", alt: "*Decameron 2.0*" }
    ],
    summary: "An explorable virtual gallery of 100 co-created works about life in a pandemic, after Boccaccio’s *Decameron*.",
    description: [
      "*Decameron 2.0* is an interactive, explorable virtual gallery by the [Decameron Collective](project.html?id=decameron-collective). Inspired by Boccaccio’s *Decameron*, set in Florence during the Black Death, it gathers 100 co-created poetic thought experiments and an audio, video, and textual archive of life during the COVID-19 pandemic, centred on women’s experience.",
      "Dr. Fan contributed as a writer, researcher, and UX and UI consultant, and co-created four of its works with members of the Collective. The gallery received an Honourable Mention for the Electronic Literature Organization’s 2023 Robert Coover Award for a Work of Electronic Literature, and has been exhibited in Italy, Japan, and Canada.",
      "*Decameron 2.0* is formally archived in [The NEXT](https://the-next.org/works/2653/0/0/), the virtual museum, library, and preservation space for born-digital literature that the Electronic Literature Lab maintains for the Electronic Literature Organization, so the work will remain accessible as its software ages."
    ],
    outputs: [
      "Virtual art gallery: Armstrong, Jolene, Kelly Egan, Lai-Tze Fan, Caitlin Fisher, Angela Joosse, Kari Maaren, Siobhan O’Flynn, Izabella Pruska-Oldenhof, and Monique Tschofen. *Decameron 2.0*. Unity for WebGL. 2022–2023. *Role:* Writer, researcher, UX/UI consultant.",
      "Digital installations: Fan, Lai-Tze, with Caitlin Fisher (“Pi” and “Theodore Edinburgh”), Jolene Armstrong (“Hospital Bag”), and Monique Tschofen (“The Dressmaker’s Daughter”). Film and animation. *Decameron 2.0.* 2022.",
      "Award: Honourable Mention, 2023 Robert Coover Award for a Work of Electronic Literature, Electronic Literature Organization.",
      "Journal article: Tschofen, Monique, Siobhan O’Flynn, Jolene Armstrong, Lai-Tze Fan, Caitlin Fisher, Izabella Pruska-Oldenhof, Angela Joosse, Kari Maaren, and Kelly Egan. [“A Research-co-Creation of Care: Feminist Speculation, Collaboration, and Curation in the *Decameron 2.0* Virtual Gallery.”](https://utppublishing.com/doi/10.3138/utq.93.04.06) *University of Toronto Quarterly* vol. 93, no. 4, 2025, pp. 612-52.",
      "Exhibition: The Decameron Collective. *Decameron 2.0 Virtual Gallery.* 2022 Meeting of the Electronic Literature Organization. Lake Como, Italy. 29–31 May 2022.",
      "Panel: The Decameron Collective. “Speculative Archives and World Building: The Decameron 2.0.” 2022 Meeting of the Electronic Literature Organization. Lake Como, Italy. 31 May 2022.",
      "Panel: The Decameron Collective. “Decameron 2.0.” Toronto Metropolitan University Centre for Digital Humanities. Toronto, Canada. 17 March 2022.",
      "Interview: [“In Conversation with the Decameron 2.0.”](http://electronicbookreview.com/essay/decameron-2-0/) *electronic book review*. 12 September 2021.",
      "Grant: Co-Applicant, “Decameron 2.0: Feminist Collaborative Digital Storytelling in the New Age of the Plague.” Athabasca University Special Research Opportunities Fund. 2021. PI: Jolene Armstrong."
    ],
    links: [{ label: "Project page on the Decameron Collective site", url: "https://www.decameroncollective.com/decameron2-0" }, { label: "Archived in The NEXT", url: "https://the-next.org/works/2653/0/0/" }]
  },
  {
    id: "dim-sum",
    group: "research-creation",
    areas: ["storytelling"],
    title: "*Dim Sum* 點心",
    years: "2024",
    type: "Digital poetry",
    collaborators: "Angela Chang, Biyi Wen, and Ka Lee Wong",
    image: "assets/img/projects/dim-sum/main.jpg",
    imageAlt: "*Dim Sum*",
    gallery: [
      { src: "assets/img/projects/dim-sum/01.jpg", alt: "*Dim Sum*" },
      { src: "assets/img/projects/dim-sum/02.jpg", alt: "*Dim Sum*" }
    ],
    summary: "A collection of digital poetry by four Chinese women in North America, served as a shared table of dim sum in English and Cantonese.",
    description: [
      "*Dim Sum* 點心 is a collection of poetry and prose by four Chinese women working in North America: Angela Chang, Lai-Tze Fan, Biyi Wen, and Ka Lee Wong. Written after a shared meal of Cantonese dim sum in Boston, it uses English, Cantonese characters, HTML5, and JavaScript to explore immigration, the Chinese diaspora, nostalgia, colonial histories, and women’s identities.",
      "Each dish opens a story: from Hong Kong’s streets to Foshan’s ceramic kilns, readers can choose favourites such as har gow and siu mai, or learn the origins of Malay cake and wife cake. The work was exhibited at the Electronic Literature Organization’s 2024 conference."
    ],
    outputs: [
      "Digital art installation: Chang, Angela, Lai-Tze Fan, Biyi Wen, and Ka Lee Wong. *Dim Sum* 點心. Poetry, prose, JavaScript. July 2024.",
      "Exhibition: [2024 Meeting of the Electronic Literature Organization, (Un)linked Exhibition](https://projects.cah.ucf.edu/mediaartsexhibits/elo2024/dim-sum-). Virtual. July 2024."
    ],
    links: [
      { label: "ELO 2024 exhibition page", url: "https://projects.cah.ucf.edu/mediaartsexhibits/elo2024/dim-sum-" },
      { label: "The original work", url: "https://anjchang.com/dimsum/" }
    ]
  },
  {
    id: "metamorphoses",
    group: "research-creation",
    areas: ["storytelling"],
    title: "*Metamorphoses: Love Letters to Shared Futures*",
    years: "2025",
    type: "AR installation",
    collaborators: "The Decameron Collective",
    image: "assets/img/projects/metamorphoses/main.jpg",
    imageAlt: "*Metamorphoses*",
    gallery: [
      { src: "assets/img/projects/metamorphoses/01.jpg", alt: "*Metamorphoses*" },
      { src: "assets/img/projects/metamorphoses/02.jpg", alt: "*Metamorphoses*" },
      { src: "assets/img/projects/metamorphoses/03.jpg", alt: "*Metamorphoses*" }
    ],
    summary: "An augmented reality installation with a handmade book, lightboxes, holograms, and scents, after Ovid’s *Metamorphoses*.",
    description: [
      "*Metamorphoses: Love Letters to Shared Futures* is an augmented reality installation by the [Decameron Collective](project.html?id=decameron-collective). Inspired by Ovid’s *Metamorphoses* and the sixteenth-century calligraphy book *Mira Calligraphiae Monumenta*, it combines a handmade book, lightboxes, holograms, and scents. Dr. Fan was a contributing artist."
    ],
    outputs: [
      "AR installation: The Decameron Collective. *Metamorphoses: Love Letters to Shared Futures*. 2025. *Role:* Contributing artist.",
      "Exhibition: Electronic Literature Organization Media Arts Festival. Toronto, Canada. 10–13 July 2025.",
      "Exhibition: English Research Showcase, Toronto Metropolitan University. Toronto, Canada. 31 March 2026."
    ],
    links: [{ label: "Project page on the Decameron Collective site", url: "https://www.decameroncollective.com/metamorphoses-love-letters-2025" }]
  },
  {
    id: "post-digital",
    group: "books",
    rowOrder: 1,
    areas: ["publishing-pedagogy"],
    title: "*Post-Digital: Dialogues and Debates from* electronic book review",
    years: "2020",
    type: "Edited book",
    collaborators: "Joseph Tabbi et al.",
    image: "assets/img/post-digital.jpg",
    imageAlt: "",
    keywords: ["electronic literature", "history of digital literary studies", "electronic book review"],
    summary: "Dr. Fan is a Co-Editor of the 2020 Bloomsbury collection *Post-Digital: Dialogues and Debates from* electronic book review.",
    description: [
      "Dr. Fan is a Co-Editor of the 2020 Bloomsbury collection [*Post-Digital: Dialogues and Debates from* electronic book review](https://www.bloomsbury.com/uk/post-digital-9781474292504/).",
      "From the publisher:",
      "*Post-Digital* charts the history of the digital revolution and gauges its impact on contemporary literature, art, criticism, and theory.",
      "Collecting more than 20 years’ worth of major interventions from the pioneering journal *electronic book review*, this landmark 2-volume set contains close to 100 seminal articles from leading scholars, writers and digital artists, including Mark Amerika, Jan Baetens, Serge Bouchardon, Kiki Benzon, R. M. Berry, Anne Burdick, Stephen J. Burn, John Cayley, David Ciccoricco, Astrid Ensslin, David Golumbia, Paul Harris, N. Katherine Hayles, Matthew G. Kirschenbaum, Joseph McElroy, Brian McHale, Timothy Morton, Nick Montfort, Stuart Moulthrop, John Durham Peters, Scott Rettberg, Stephanie Strickland, Ronald Sukenick, Joseph Tabbi, Cary Wolfe, Laura Dassow Walls and Rob Wittig.",
      "*Post-Digital* also includes new essays chronicling the most recent, multimodal developments in the literary field, a series of introductions by several generations of *ebr* co-editors surveying the long history of thinking about the digital, and a comprehensive bibliography of further reading.",
      "Dr. Fan wrote the collection’s [annotated bibliography](https://laitzefan.wordpress.com/wp-content/uploads/2020/08/fan-post-digital-debates-selective-annotated-bibliography.pdf), which is available for citation purposes."
    ],
    outputs: [],
    links: []
  },
  {
    id: "critical-making-critical-design",
    group: "books",
    rowOrder: 2,
    areas: ["publishing-pedagogy"],
    title: "“Critical Making, Critical Design”",
    years: "2021",
    type: "Double journal issue",
    collaborators: "",
    image: "assets/img/critical-making-critical-design.jpg",
    imageAlt: "",
    gallery: [
      { src: "assets/img/projects/critical-making-critical-design/01.jpg", alt: "Electronic Literature Organization award" },
      { src: "assets/img/projects/critical-making-critical-design/02.jpg", alt: "Electronic Literature Organization award" }
    ],
    keywords: ["critical making", "critical design", "electronic literature", "research-creation", "open-access digital publishing", "collaborative editing"],
    summary: "Lai-Tze Fan is the lead Editor of the special double issue “Critical Making, Critical Design,” which you can access through the journals the digital review and electronic book review.",
    description: [
      "Lai-Tze Fan is the lead Editor of the special double issue “Critical Making, Critical Design,” which you can access through the journals [the digital review](https://thedigitalreview.com/issue01/index.html) and [electronic book review](https://electronicbookreview.com/gatherings/critical-making-critical-design/). This issue received the international Electronic Literature Organization’s 2022 [N. Katherine Hayles Award for Criticism](https://eliterature.org/elo-award-winners/).",
      "This issue on fills a global gap on using online platforms to represent theory in practice. Dr. Fan recognized that artists and research-creation scholars often have their work disseminated without the opportunity to discuss the workflows, inspirations, and reflections—except through separate forms of static, print-based scholarly publishing that risk isolating a work from its creative contexts and impacts. In response, she curated and edited the issue on the topic of research-creation production processes, so that artist-researchers could exhibit and write about their works in *tdr*, scholars could write about artist-researcher methodologies in *ebr*, and scholars and artist-researchers could explore digital outreach on production practices in both issues. These innovative contributions offered an online platform to represent and expand current approaches to theory in practice, establishing Canadian-led research-creation as an effective, recognized methodology on an international scale.",
      "Dr. Fan (as PI) received a SSHRC Connection Grant (ranked first in the national competition) to provide training for the eight highly qualified personnel (HQP, or, research assistants) at Waterloo. Over all, she led a team of sixteen people. Along with Will Luers, she provided HQP with hands-on training about the workflows and practices of professional digital publishing. Independently, Dr. Fan provided all of the HQP training on website creation through HTML5 and CSS languages, foundational methods in curating digital art, digital project management and archival, and data-driven social media marketing and outreach."
    ],
    outputs: [
      "Grant: Principal Investigator, “Critical Making, Critical Design: Uncovering the Processes of Research-Creation Production through Open-Access Digital Publishing and Dissemination.” SSHRC Connection Grant. 2021–2022. The application ranked first in the national competition."
    ],
    links: [{ label: "*the digital review* issue", url: "https://thedigitalreview.com/issue01/index.html" }, { label: "*electronic book review* issue", url: "https://electronicbookreview.com/gatherings/critical-making-critical-design/" }]
  },
  {
    id: "decoding-canadian-digital-poetics",
    group: "books",
    rowOrder: 2,
    areas: ["storytelling"],
    title: "“Decoding Canadian Digital Poetics”",
    years: "2021",
    type: "Journal issue",
    collaborators: "Dani Spinosa",
    image: "assets/img/decoding-canadian-digital-poetics.jpg",
    imageAlt: "",
    keywords: ["Canadian digital poetics", "electronic literature", "open-access digital publishing"],
    summary: "In February 2021, Dani Spinosa and Lai-Tze Fan co-edited a special journal issue of *electronic book review* on “Encoding Canadian Digital Poetics” to highlight the special contributions that Canadian literary cultures and figures have made to the field of e-literature.",
    description: [
      "In February 2021, Dani Spinosa and Lai-Tze Fan co-edited a special journal issue of *electronic book review* on [“Encoding Canadian Digital Poetics”](https://electronicbookreview.com/gatherings/decoding-canadian-digital-poetics-gathering/) to highlight the special contributions that Canadian literary cultures and figures have made to the field of e-literature.",
      "Included in this issue are articles by key poets, writers, and artists whose works are inspired by or grounded in digital platforms and cultures. For example, there are articles about Canadian writers Jordan Abel (2017 Griffin Poetry Prize winner), J.R. Carpenter (long listed for the 2021 CBC Poetry Prize), and Darren Wershler (former Senior Editor of Coach House Books; Concordia University Research Chair).",
      "For the issue, Dr. Fan also secured interviews with two CRCs who are significant in both Canadian literary studies and the digital arts: Caitlin Fisher [YorkU, former CRC (Tier II) of Digital Culture, whom Dr. Fan interviewed herself] and Bertrand Gervais [UQAM, CRC (niveau 2) sur les arts et les littératures numériques]. Dr. Spinosa and Dr. Fan’s objective in assembling this special issue was to represent contemporary Canadian initiatives in digital poetics, as well as Canadian literature and Canadian research’s role in digital poetics worldwide."
    ],
    outputs: [],
    links: [{ label: "Read the issue", url: "https://electronicbookreview.com/gatherings/decoding-canadian-digital-poetics-gathering/" }]
  },
  {
    id: "vibrant-materialities",
    group: "books",
    rowOrder: 2,
    title: "“Vibrant Materialities across Media, Literature, and Theory”",
    years: "2023",
    type: "Journal issue",
    collaborators: "Monique Tschofen",
    image: "assets/img/projects/vibrant-materialities/main.jpg",
    imageAlt: "*Imaginations* special issue",
    gallery: [
      { src: "assets/img/projects/vibrant-materialities/01.jpg", alt: "*Imaginations* special issue" }
    ],
    keywords: ["materiality", "comparative media studies", "comparative literature", "new materialism", "media theory"],
    summary: "A special issue of *Imaginations: Journal of Cross-Cultural Image Studies*, co-edited by Monique Tschofen and Lai-Tze Fan, that makes materiality the starting point for comparative literary and media studies.",
    description: [
      "In September 2023, Monique Tschofen and Lai-Tze Fan co-edited a special issue of *Imaginations: Journal of Cross-Cultural Image Studies* (vol. 14, no. 2) on materiality as the starting point for comparative literary and media studies. Its articles ask what writing, reading, and inscription across media, platforms, and interfaces--and the entanglements of bodies and things--reveal about how matter is alive and active.",
      "The issue grew out of the Media and Materiality Working Group of the Canadian Comparative Literature Association (2021–2022), which Dr. Tschofen and Dr. Fan led to widen comparative literature to include comparative media."
    ],
    outputs: [],
    links: [{ label: "Read the issue", url: "https://imaginationsjournal.ca/index.php/imaginations/issue/view/1954" }]
  },
  {
    id: "dial",
    group: "research-creation",
    areas: ["storytelling"],
    title: "“Dial”",
    years: "2020",
    type: "Generative poetry",
    collaborators: "Nick Montfort",
    image: "assets/img/dial.jpg",
    imageAlt: "",
    keywords: ["electronic poetry", "generative poetry", "creative coding", "emoji poems"],
    summary: "“Dial” is a collaboration by Lai-Tze Fan and Nick Montfort, a generative emoji-embedded poem representing networked, distant communication.",
    description: [
      "[“Dial”](https://nickm.com/fan_montfort/dial/) is a collaboration by Lai-Tze Fan and Nick Montfort, a generative emoji-embedded poem representing networked, distant communication.",
      "Two voices are isolated from one another, yet connected by the passing of time over changing seasons. The work is both a dialogue and a representation of monologue over time; time itself can be adjusted using the dials, by clicking the clocks at the bottom of the project. If you are interested in creative coding, please view the source code as well.",
      "“Dial” was first published in [The New River: A Journal of Digital Art and Literature](http://thenewriver.us/dial/) in their Spring 2020 issue. In 2022, it was published in the [Electronic Literature Collection vol. 4](https://collection.eliterature.org/4/dial).",
      "The poem has since been discussed in the essay [“Beauty in Code – 5 Ways Digital Poetry Combines Human and Computer Languages](https://theconversation.com/beauty-in-code-5-ways-digital-poetry-combines-human-and-computer-languages-140344).”"
    ],
    outputs: [],
    links: [{ label: "Read “Dial”", url: "https://nickm.com/fan_montfort/dial/" }]
  },
  {
    id: "the-intermedial",
    group: "books",
    rowOrder: 3,
    areas: ["storytelling"],
    title: "*The Intermedial*",
    years: "2011–2016",
    type: "PhD dissertation",
    collaborators: "",
    image: "assets/img/the-intermedial.jpg",
    imageAlt: "",
    gallery: [
      { src: "assets/img/projects/the-intermedial/01.jpg", alt: "Artwork" }
    ],
    keywords: ["media history", "media materiality", "contemporary literature, art, and media", "interfaces and interaction"],
    summary: "Dr. Fan’s PhD dissertation proposes intermediality (the study of relations among media forms and genres) as an analytical framework for understanding how media content, form, and materiality shifted from the late 18th Century to the early 21st Century.",
    description: [
      "*The Intermedial* is Dr. Fan’s PhD dissertation, “Pre | Digital Liminalities: A Hermeneutics of the Intermedial and Materiality in the Print Intermedial Novel” (Communication and Culture, York University and Toronto Metropolitan University), completed in 2016 and supported by York University’s Provost Dissertation Prize. It is one of her contributions to media theory. Related work is gathered under [Critical and Creative Digital Humanities](project.html?id=critical-creative-dh).",
      "This project proposes intermediality (the study of relations among media forms and genres) as an analytical framework for understanding how media content, form, and materiality shifted from the late 18th Century to the early 21st Century. Spanning print, photography, cinema, and digital media, it focuses on the collaboration of older and newer media in today’s cultural imagination and practice.",
      "Particular emphasis is placed on the illusion of media immateriality as a fundamental and contiguous condition of contemporary representation. The dissertation examines cultural texts—novels, art works, film—that reflect a condition of the body done away, especially material media such as books. To be clear: the body done away does not mean that people no longer need or want books. It means that in the privileging of information over bodies, information is no longer exclusively or even primarily found in books."
    ],
    outputs: [
      "Dissertation: Fan, Lai-Tze. “Pre | Digital Liminalities: A Hermeneutics of the Intermedial and Materiality in the Print Intermedial Novel.” PhD, Communication and Culture, York University and Toronto Metropolitan University, 2016.",
      "Award: Provost Dissertation Prize, York University. 2014.",
      "Research group: Founder and Leader, Intermediality Working Group, York and Toronto Metropolitan Universities. 2012–2015.",
      "Keynote: Fan, Lai-Tze. “The Intermedial: Residual Materiality between Book and Screen.” Book and Media Program Speaker Series. St. Michael’s College, University of Toronto, Canada. 28 Feb 2019.",
      "Journal article: Fan, Lai-Tze. “Material Matters in Digital Representation: *Tree of Codes* as a Literature of Disembodiment.” *Mosaic: An Interdisciplinary Critical Journal* vol. 51, no. 1, 2018, pp. 37-53.",
      "Conference presentation: Fan, Lai-Tze. “‘As if’ it’s the Real Thing: Dematerialization and Difference on the Intermedial Screen.” International Society for Intermedial Studies. University of Montréal, Canada. 18 May 2017.",
      "Lecture: Fan, Lai-Tze. “Reading in Between Media: The Intermedial--an Alternative Approach to Media History and Media Interactions.” Memorial University, Canada. 25 January 2017.",
      "Guest seminar: Fan, Lai-Tze. “Media, Form, and Intermediality: A Spotlight on Jonathan Safran Foer.” York University, Canada. February 2015."
    ],
    links: []
  },
  {
    id: "decameron-collective",
    group: "collaborations",
    areas: ["storytelling"],
    title: "The Decameron Collective",
    years: "2020–present",
    type: "Research-creation collective",
    ledBy: "Monique Tschofen (English, Toronto Metropolitan University)",
    role: "Member; writer, researcher, and UX and UI consultant",
    collaborators: "",
    image: "assets/img/decameron-collective.jpg",
    imageAlt: "",
    gallery: [
      { src: "assets/img/projects/decameron-collective/01.jpg", alt: "the Decameron Collective" },
      { src: "assets/img/projects/decameron-collective/02.jpg", alt: "Dr. Fan with colleagues" },
      { src: "assets/img/projects/decameron-collective/03.jpg", alt: "*Decameron 2.0*" }
    ],
    keywords: ["feminist collaborative research and praxis", "research-creation", "interactive and virtual media"],
    summary: "Lai-Tze Fan is an active member of the Decameron Collective, a group of nine Canadian female scholars and artists (including media artist Caitlin Fisher, media and art scholars Monique Tschofen, Jolene Armstrong, Siobhan O’Flynn, and Angela Joosse, musician Kari Maaren, filmmakers Izabella Pruska-Oldenhof and Kelly Egan) who produce interactive creative works in response to the COVID-19 pandemic.",
    description: [
      "Lai-Tze Fan is an active member of the Decameron Collective, a group of nine Canadian female scholars and artists (including media artist Caitlin Fisher, media and art scholars Monique Tschofen, Jolene Armstrong, Siobhan O’Flynn, and Angela Joosse, musician Kari Maaren, filmmakers Izabella Pruska-Oldenhof and Kelly Egan) who produce interactive creative works in response to the COVID-19 pandemic.",
      "The objective of the Decameron Collective is to produce a body of creative works in visual, audio, and textual media that respond to cultural changes brought on by the COVID-19 pandemic. Established in Spring 2020, the Collective continues to develop a WebGL + VR gallery in which the group’s created works are virtually curated. This gallery adds to a rapidly growing body of global works that explore immersive storytelling as an exciting way to accelerate experiential forms of outreach, education, and GLAM (galleries, libraries, archives, museums).",
      "The Collective’s works include the virtual gallery [*Decameron 2.0*](project.html?id=decameron-2-0) (2022), the award-winning VR world [*Memory Eternal*](project.html?id=memory-eternal) (2023), and the augmented reality installation [*Metamorphoses: Love Letters to Shared Futures*](project.html?id=metamorphoses) (2025). See the Collective’s [website](https://www.decameroncollective.com/) for more of its created, creative, collaborative works."
    ],
    outputs: [
      "Virtual art gallery: The Decameron Collective. [*Decameron 2.0*](project.html?id=decameron-2-0). 2022–2023.",
      "VR installation: The Decameron Collective. [*Memory Eternal: The Book of Mourning*](project.html?id=memory-eternal). 2023.",
      "AR installation: The Decameron Collective. [*Metamorphoses: Love Letters to Shared Futures*](project.html?id=metamorphoses). 2025.",
      "Grant: Collaborator, “Digital Imaginations and the *Decameron* Storyworld (DIDS).” SSHRC Insight Development Grant. 2023–2025. PI: Jolene Armstrong.",
      "Workshop: Co-Host, “Create-a-Thon: Digital Story-Telling Practice and Creation as Feminist Collaboration and Care, with the Decameron Collective.” Digital Literature for Social Good Unconference, Electronic Literature Organization. January 2023."
    ],
    links: [{ label: "Decameron Collective website", url: "https://www.decameroncollective.com/" }]
  },
  {
    id: "find-yourself",
    group: "research-creation",
    areas: ["public-trust"],
    title: "*Find Yourself*",
    years: "2021–2023",
    type: "VR application",
    collaborators: "Leslie Xin, Lulu Liu, and Jerika Sanderson",
    image: "assets/img/find-yourself.jpg",
    imageAlt: "",
    gallery: [
      { src: "assets/img/projects/find-yourself/01.jpg", alt: "Dr. Fan speaking, Society for Social Studies of Science (4S) conference" }
    ],
    keywords: ["quantum entanglement", "VR interactive storytelling", "science communication"],
    summary: "Lai-Tze Fan is the PI on a research project with Waterloo’s Institute for Quantum Computing through the Transformative Quantum Technologies program.",
    description: [
      "Lai-Tze Fan is the PI on a research project with Waterloo’s Institute for Quantum Computing through the Transformative Quantum Technologies program. While quantum technologies are highly specific in knowledge, Dr. Fan identified the opportunity for an Arts-based collaboration by using VR technologies to visually and physically represent quantum phenomena through experiential storytelling.",
      "Dr. Fan led the HQP through creative applications of their engineering skill sets, collaboratively designing a VR application (made in Unity for Oculus headsets) of the phenomenon of quantum entanglement called *Find Yourself*."
    ],
    outputs: [
      "Grant: Principal Investigator, “Using Interactive Digital Storytelling to Represent Transformative Quantum Technologies in Augmented/Extended Reality Environments.” University of Waterloo Transformative Quantum Technologies Program, Quantum Quest Seed Fund. 2021–2023.",
      "Conference presentation: Fan, Lai-Tze, Jerika Sanderson, Leslie Xin, and Lulu Liu. “Quantum Interaction and Literacy in *Find Yourself*: VR Modelling of Social and Ethical Responsibility.” 2023 Meeting of 4S: Society for Social Studies of Science. 9 November 2023.",
      "VR application: Fan, Lai-Tze, Lulu Liu, and Leslie Xin. *Find Yourself.* Funded by a University of Waterloo Institute of Quantum Computing “Quantum Quest Seed Grant.” Unity. July 2022. Dr. Fan’s role: PI, lead researcher, consulting UX designer.",
      "Project coverage: Wynn, Gabriella. [“Diverse quantum research aims to improve the accessibility and understanding of complex quantum concepts.”](https://uwaterloo.ca/transformative-quantum-technologies/blog/diverse-quantum-research-aims-improve-accessibility-and) Transformative Quantum Technologies, University of Waterloo."
    ],
    links: []
  },
  {
    id: "masked-making",
    group: "research-creation",
    areas: ["storytelling"],
    title: "*Masked Making*",
    years: "2021–2022",
    type: "Digital installation",
    collaborators: "Anne Sullivan and Anastasia Salter",
    image: "assets/img/masked-making.jpg",
    imageAlt: "",
    keywords: ["women’s craft labour", "research-creation", "generative writing", "feminist technoscience"],
    summary: "Masked Making tries to faithfully represent and thus uncover the faces, hands, and labor of mask making during COVID-19.",
    description: [
      "[Masked Making](https://collection.eliterature.org/4/masked-making) tries to faithfully represent and thus uncover the faces, hands, and labor of mask making during COVID-19. This work invites the viewer to contemplate not only the mask itself, but also the erasure of primarily women, whose collective labor has been ignored, mocked, and diminished even as the US faces a horrifying setback in gender labor equity.",
      "By using a format in which content is constantly being generated, *Masked Making* centers both the crafted object and its crafter as ephemeral and disposable. In doing so, the work seeks to capture the marginalization of craft at a time when such domestic labor (and indeed, the confinement to the domestic) is literally life-saving."
    ],
    outputs: [
      "Anthology work: Fan, Lai-Tze, Anne Sullivan, and Anastasia Salter. [“Masked Making: Uncovering Women’s Craft Labor during COVID-19.”](https://collection.eliterature.org/4/masked-making) *Electronic Literature Collection 4.* Eds. Kathi Inman Berens, John Murray, Lyle Skains, Rui Torres, and Mia Zamora. July 2022.",
      "Digital installation: Fan, Lai-Tze, Anne Sullivan, and Anastasia Salter. [Masked Making: Uncovering Women’s Craft Labor during COVID-19.](https://eliterature.org/elo2021/covid/) COVID E-Lit: Digital Art from the Pandemic. University of Aarhus, Denmark and University of Bergen, Norway. April – May 2021.",
      "Related journal article: Fan, Lai-Tze. “Research-Creation for the Community: Pedagogy, Feminist Maker Cultures, and the Critical Work of Making Face Masks in the Time of COVID-19.” *English Studies in Canada* vol. 44, no. 4, 2021 (listed as 2018 due to backlog), pp. 39-46. Solicited."
    ],
    links: [{ label: "View *Masked Making*", url: "https://collection.eliterature.org/4/masked-making" }]
  },
  {
    id: "e-waste-peep-show",
    group: "research-creation",
    areas: ["infrastructure"],
    title: "*e-Waste Peep Show*",
    years: "2018–2020",
    type: "Art installation",
    collaborators: "",
    image: "assets/img/e-waste-peep-show.jpg",
    imageAlt: "",
    keywords: ["e-waste", "media infrastructure", "global technocapital circuit", "sustainability"],
    summary: "The research-creation project *e-Waste Peep Show; or, on Seeing and not Wanting to be Seen (EWPS)* is an art installation on e-waste (electronic waste).",
    description: [
      "The research-creation project *e-Waste Peep Show; or, on Seeing and not Wanting to be Seen (EWPS)* is an art installation on e-waste (electronic waste).",
      "Behind a metal sheet wall, *EWPS* plays Dr. Fan’s video footage of an e-waste plant in Northern Hong Kong through a peephole in its walls. Her camera captures a masked woman taking apart mounds of technological trash. Suddenly, the woman throws technological debris at the camera: *don’t look at me; don’t film here.*",
      "In talks on this project and a book chapter (see below), Dr. Fan describes the process of constructing the installation such that spectators can experience the act of peeping onto sites and sights that they are not “supposed” to see. *EWPS* is re-built for every new installation site, using e-waste that is local, or “glocal,” to that geography and community.",
      "Three considerations come together to produce the research-creation project: first, Dr. Fan’s research on the toxicity of e-waste and the exploitation of e-waste labourers, with a focus on East, Southeast, and South Asia; second, the fieldwork she completed in December 2017 to collect video footage at an e-waste plant in Hong Kong; third, the creation process of the installation and the intended experience for the spectator-as-user. In doing so, this project aligns creative methods in sustainable research with an ethical intervention into global technological consumerism."
    ],
    outputs: [
      "Book chapter: Fan, Lai-Tze. [e-Waste Peep Show: A Research-Creation Project on the (In)visibility of Technological Waste.”](https://books.openbookpublishers.com/10.11647/obp.0213.pdf) *Right Research: Modelling Sustainable Research Practices in the Anthropocene*, edited by Chelsea Miya, Oliver Rossier, and Geoffrey Rockwell, Open Book Publishers, 2021, pp. 257-273.",
      "Digital art installation: Fan, Lai-Tze. *e-Waste Peep Show; or, on Seeing and Not Wanting to be Seen*. Film. 2 min, colour, sound. Plywood, electronic waste, cardboard. Internet of Things “Tech Meets Art” Event, Waterloo, Canada. Solicited. 20 June 2019.",
      "Digital art installation: Fan, Lai-Tze. *e-Waste Peep Show: Infrastructures and Rituals of Trash*. Film. 2 min, colour, sound. R-CADE (Rutgers-Camden Archive of Digital Ephemera) Symposium, Rutgers University, Camden campus, United States. 19 April 2019.",
      "Digital art installation: Fan, Lai-Tze. *e-Waste Peep Show; or, on Seeing and Not Wanting to be Seen*. Film. 2 min, colour, sound. Plywood, electronic waste, cardboard. “Infrastructure at Play” Digital Art Exhibition, University of Waterloo and Communitech Hub, Canada. Solicited. 03 April 2019.",
      "Digital art installation: Fan, Lai-Tze. *e-Waste Peep Show; or, on Seeing and Not Wanting to be Seen*. Film. 2 min, colour, sound. Metal, plastic, electronic waste, cardboard. 2018 multiple contingencies exhibition, OCAD, Canada. Meeting of the Society of Literature, Science, and the Arts. 15 – 18 Nov 2018."
    ],
    links: []
  },
  {
    id: "global-urban-wilds",
    group: "research-creation",
    areas: ["storytelling"],
    title: "*Global Urban Wilds*",
    years: "2016–2021",
    type: "iPhone app",
    role: "Postdoctoral Research Fellow (2016–2017); researcher and narrative developer; UX and UI consultant",
    collaborators: "Jill Didur (Principal Investigator), Tony Higuchi, Emma Saboureau, and Eric Powell",
    image: "assets/img/projects/global-urban-wilds/main.jpg",
    imageAlt: "*Global Urban Wilds*",
    gallery: [
      { src: "assets/img/projects/global-urban-wilds/01.jpg", alt: "*Global Urban Wilds*" },
      { src: "assets/img/projects/global-urban-wilds/02.jpg", alt: "*Global Urban Wilds*" }
    ],
    keywords: ["locative and mobile media", "digital storytelling", "sustainability", "environmental humanities"],
    summary: "*Global Urban Wilds* is a locative media app from the SSHRC-funded “Greening Narrative” project, led by Principal Investigator Jill Didur at Concordia University.",
    description: [
      "[*Global Urban Wilds*](https://jilldidur.ca/home/projects/global-urban-wilds/) is a locative media app developed through the SSHRC-funded Insight Grant “Greening Narrative: Locative Media in Global Environments,” led by Principal Investigator Jill Didur in the Department of English at Concordia University, Montréal, Canada. The app is not currently available to download.",
      "This research-creation project investigates how narratives in locative media can defamiliarize user assumptions about the environment, preservation, and sustainability in urban spaces.",
      "From 2016 to 2017, Dr. Fan was the project’s Postdoctoral Research Fellow, under the supervision of Professor Didur. In addition to helping to develop the app, she created and managed the [Greening Narrative project website](https://greeningnarrative.wordpress.com/)."
    ],
    outputs: [
      "Mobile device application: Didur, Jill, Tony Higuchi, Lai-Tze Fan, Emma Saboureau, Eric Powell. *Global Urban Wilds*. Funded by a SSHRC Insight Grant. August 2016 – October 2021.",
      "*Role:* Researcher and concept/narrative developer; UX and UI consultant",
      "Digital art installation: Didur, Jill, Lai-Tze Fan, Eric Powell, and Emma Saboureau. *Lignes des désir/Desire Lines*, Greening Narrative Project. Paper, duct tape, QR codes, computer screens. ZU-TAG Theatre and Digital Arts Showcase, Concordia University, Canada. 25 – 27 April 2017.",
      "Journal article: Didur, Jill and Lai-Tze Fan. “Between Landscape and the Screen: Locative Media, Transitive Reading, and Environmental Storytelling.” *Media Theory* vol. 2, no. 1, 2018, pp. 79-107. Special issue: “Geospatial Memory.”"
    ],
    links: [{ label: "Project website", url: "https://jilldidur.ca/home/projects/global-urban-wilds/" }]
  },
  {
    id: "breathing-games",
    group: "research-creation",
    areas: ["storytelling"],
    title: "Breathing Games",
    years: "2016–2017",
    type: "Interactive game",
    collaborators: "",
    image: "assets/img/breathing-games.jpg",
    imageAlt: "",
    keywords: ["health education", "sustainable resources and design", "interactive games", "free/libre movement", "open source technologies"],
    summary: "Dr. Fan was the Research Lead of Narrative Design and UX (user experience), as well as a Lead Grant Writer, for the Breathing Games Commons (BG), an international non-profit initiative.",
    description: [
      "Dr. Fan was the Research Lead of Narrative Design and UX (user experience), as well as a Lead Grant Writer, for the [Breathing Games Commons](http://breathinggames.net/?q=en) (BG), an international non-profit initiative. BG builds open source tools and interactive digital games that foster healthy respiratory behaviours and treatments for diseases such as asthma and cystic fibrosis. Its major project included a series of smartphone games that help children with asthma better manage and live with their illness.",
      "BG’s goal is to make health technologies more available in homes, communities, and developing countries by making them locally and affordably reproducible, unlike solutions that are created in closed structures and protected by copyright. In addition, as BG’s tools collect data within the game, they gather vital information for health policy and research.",
      "As a Lead Grant Writer, Dr. Fan helped to secure numerous sources of research funding, including the Canadian Institutes of Health Research’s (CIHR) Patient-Oriented Research Collaboration Grant."
    ],
    outputs: [
      "Video game (mobile and computer): *Lung Launcher*, Breathing Games Commons. Funded by a CIHR Patient-Oriented Research Collaboration Grant. 2019.",
      "Role: Lead narrative designer; UX designer",
      "Video game (mobile and computer): *PeakLeap*, Breathing Games Commons. Funded by a CIHR Patient-Oriented Research Collaboration Grant. 2019.",
      "Role: Lead narrative designer; UX designer"
    ],
    links: []
  },
  {
    id: "open-resource",
    group: "research-creation",
    areas: ["infrastructure"],
    title: "Open (Re)source",
    years: "2016",
    type: "Interactive game",
    collaborators: "",
    image: "assets/img/open-resource.jpg",
    imageAlt: "",
    keywords: ["media materiality", "global digital infrastructure", "planned obsolescence", "the open source movement"],
    summary: "This project composes digital narratives to address three issues that are increasingly salient in media studies: media materiality, planned obsolescence, and the open source movement.",
    description: [
      "This project composes digital narratives to address three issues that are increasingly salient in media studies: media materiality, planned obsolescence, and the open source movement. Dr. Fan investigated how interactive narratives can propel user awareness of the roles of materiality in digital infrastructure—including in the production, consumerism, and reception of digital devices.",
      "As part of the project development, she experimented with interactive storytelling methods in different media platforms and forms, including video games and media art. She developed a mini video game called “In your Phone, In their Air” that was inspired by a [Washington Post article](https://www.washingtonpost.com/classic-apps/a-trace-of-graphite-is-in-consumers-tech-in-these-chinese-villages-its-everywhere/2016/10/02/64da8158-54dc-11e6-88eb-7dda4e2f2aec_story.html) on graphite production and pollution in Northeastern China. This game provides an exploratory environment for a journalist to investigate further into graphite, which is a mineral necessary for lithium-ion batteries (used in many digital devices).",
      "This project is on hold indefinitely, but the theme is incorporated into her graduate courses, including “Critical Media Infrastructures,” as a research and design assignment."
    ],
    outputs: [
      "Video game: Fan, Lai-Tze. [*In your Phone, In their Air*](https://laitzefan.itch.io/in-our-phone-in-their-air). 2017.",
      "Conference presentation: Fan, Lai-Tze. “Towards a Digital Materiality: Embodied Narratives and Affect.” Panel: “Translation Palindromes: Embodied Narrative as Electronic Literature.” 2017 Meeting of the Electronic Literature Organization. Fernando Pessoa University, Porto, Portugal. 21 July 2017."
    ],
    links: []
  },
  {
    id: "future-of-work",
    group: "collaborations",
    areas: ["public-trust"],
    title: "Future of Work Institute: Ethics, Equity, and Responsibility",
    years: "2025–present",
    type: "Research institute",
    ledBy: "Edith Law (Computer Science, University of Waterloo)",
    role: "Co-Principal Investigator; Co-Lead, Ethics, Equity, and Responsibility",
    collaborators: "Google",
    image: "assets/img/projects/future-of-work/main.jpg",
    imageAlt: "Future of Work Institute logo",
    summary: "Dr. Fan co-leads the Ethics, Equity, and Responsibility stream of the University of Waterloo’s Future of Work Institute, partnered with Google.",
    description: [
      "The [Future of Work Institute](https://uwaterloo.ca/future-of-work-institute/) is a University of Waterloo initiative partnered with Google and led by Dr. Edith Law (Computer Science), with internal University of Waterloo funding (2025–2028). Dr. Fan is a Co-Principal Investigator and co-leads its stream on ethics, equity, and responsibility.",
      "Through the Communitech Hub’s [AI@Work program](https://www.communitech.ca/programs/ai-at-work/), Dr. Fan and her postdoctoral fellow, Dr. Jin Sol Kim, run responsible AI workshops for co-operative education students. Together, they created the Responsible Consultant-in-Training Notebook, available on the [Resources](resources.html) page."
    ],
    outputs: [
      "Grant: Co-Principal Investigator, “The Future of Work Institute.” University of Waterloo Global Futures Fund. 2025–2028. PI: Edith Law (Computer Science), partnered with Google.",
      "Training tool: Fan, Lai-Tze, and Jin Sol Kim. *Responsible Consultant-in-Training Notebook*. 2026."
    ],
    links: [{ label: "Future of Work Institute", url: "https://uwaterloo.ca/future-of-work-institute/" }]
  },
  {
    id: "center-for-digital-narrative",
    group: "collaborations",
    areas: ["storytelling"],
    title: "Center for Digital Narrative",
    years: "2023–present",
    type: "Centre of Excellence",
    ledBy: "Scott Rettberg and Jill Walker Rettberg (Department of Linguistic, Literary and Aesthetic Studies, University of Bergen)",
    role: "Associate Professor II; Collaborator",
    collaborators: "",
    image: "assets/img/projects/center-for-digital-narrative/main.jpg",
    imageAlt: "Center for Digital Narrative, University of Bergen",
    gallery: [
      { src: "assets/img/projects/center-for-digital-narrative/01.jpg", alt: "Center for Digital Narrative, University of Bergen" },
      { src: "assets/img/projects/center-for-digital-narrative/02.jpg", alt: "Center for Digital Narrative, University of Bergen" },
      { src: "assets/img/projects/center-for-digital-narrative/03.jpg", alt: "Dr. Fan with colleagues" },
      { src: "assets/img/projects/center-for-digital-narrative/04.jpg", alt: "Workshop at the Center for Digital Narrative, 2024" },
      { src: "assets/img/projects/center-for-digital-narrative/05.jpg", alt: "Workshop at the Center for Digital Narrative, 2024" }
    ],
    summary: "A Norwegian Centre of Excellence at the University of Bergen that studies digital narrative, where Dr. Fan is Associate Professor II.",
    description: [
      "The [Center for Digital Narrative](https://www.uib.no/forskning/forskningssentre/senter-for-digitale-fortellinger) at the University of Bergen, Norway, is a Centre of Excellence funded by the Research Council of Norway (2023–2033). It studies how digital narratives, from electronic literature and games to AI-generated stories, shape and are shaped by technology and culture.",
      "Dr. Fan has held a ten-year appointment as Associate Professor II at the Center since 2023, and is a Collaborator on its Centre of Excellence grant."
    ],
    outputs: [
      "Workshop: Fan, Lai-Tze. “CDN Kimchi Workshop.” Center for Digital Narrative, University of Bergen, Norway. 21 August 2024.",
      "Grant: Collaborator, “Center for Digital Narrative.” Research Council of Norway, Centres of Excellence (SFF) Funding Scheme. 2023–2033. PIs: Scott Rettberg and Jill Walker Rettberg.",
      "Lecture: Fan, Lai-Tze. “AI Storytelling out of the Black Box.” Center for Digital Narrative, University of Bergen, Norway. 18 March 2025.",
      "Lecture: Fan, Lai-Tze. “How does Access to AI impact Human Creativity and Humanistic Research?” Center for Digital Narrative, University of Bergen, Norway. 23 August 2024."
    ],
    links: [{ label: "Center for Digital Narrative", url: "https://www.uib.no/forskning/forskningssentre/senter-for-digitale-fortellinger" }]
  },
  {
    id: "revue-3-0",
    group: "collaborations",
    areas: ["publishing-pedagogy"],
    title: "Revue 3.0: écrire, transmettre, découvrir",
    years: "2023–2031",
    type: "SSHRC Partnership Grant",
    ledBy: "Marcello Vitali-Rosati (Département des littératures de langue française, Université de Montréal)",
    role: "Co-Applicant; Axis Director",
    collaborators: "",
    image: "assets/img/projects/revue-3-0/main.jpg",
    imageAlt: "Revue 3.0 logo, French",
    gallery: [
      { src: "assets/img/projects/revue-3-0/01.jpg", alt: "Revue 3.0 logo, English" }
    ],
    summary: "An international partnership on the future of scholarly journals and digital publishing in the humanities and social sciences.",
    description: [
      "[Revue 3.0](https://revue30.org/) is an international research partnership, led from the Université de Montréal, that studies and experiments with the future of scholarly journals in the humanities and social sciences: how research is written, shared, and discovered in digital environments. Dr. Fan is a Co-Applicant on its SSHRC Partnership Grant and an Axis Director."
    ],
    outputs: [
      "Grant: Co-Applicant, “Revue 3.0: écrire, transmettre, découvrir.” SSHRC Partnership Grant, Stage 2. 2024–2031. PI: Marcello Vitali-Rosati.",
      "Grant: Co-Applicant, “Revue 3.0: écrire, transmettre, découvrir.” SSHRC Partnership Grant, Stage 1. 2023. PI: Marcello Vitali-Rosati."
    ],
    links: [{ label: "Revue 3.0", url: "https://revue30.org/" }]
  },
  {
    id: "signal",
    group: "collaborations",
    areas: [],
    title: "SIGNAL Network",
    years: "2024–present",
    type: "SSHRC Partnership Development Grant",
    ledBy: "Shana MacDonald (Communication Arts) and Brianna I. Wiens (English), University of Waterloo",
    role: "Co-Applicant, SSHRC Partnership Development Grant (2024), when the network was called DigFemNet",
    collaborators: "",
    image: "assets/img/projects/signal/main.jpg",
    imageAlt: "SIGNAL Network banner",
    summary: "Strategies for Intersectional Gender-Justice, Networked Action, and Liberation: a feminist network countering technology-facilitated gender-based violence and digital inequity.",
    description: [
      "The [SIGNAL Network](https://uwaterloo.ca/signal-network/) (Strategies for Intersectional Gender-Justice, Networked Action, and Liberation) counters technology-facilitated gender-based violence, online radicalization, polarization, and digital inequity through feminist, queer, anti-racist, and equity-driven approaches. It is co-directed by Shana MacDonald and Brianna I. Wiens at the University of Waterloo.",
      "SIGNAL grew out of “Developing Scholarly Digital Feminist Networks in Canada: Resources, Toolkits, and Outreach (DigFemNet),” a 2024 SSHRC Partnership Development Grant on which Dr. Fan was a Co-Applicant."
    ],
    outputs: [
      "Grant: Co-Applicant, “Developing Scholarly Digital Feminist Networks in Canada: Resources, Toolkits, and Outreach (DigFemNet).” SSHRC Partnership Development Grant. 2024–2027. PIs: Shana MacDonald and Brianna I. Wiens."
    ],
    links: [{ label: "SIGNAL Network", url: "https://uwaterloo.ca/signal-network/" }]
  },
  {
    id: "date-a-model",
    group: "collaborations",
    areas: ["labour"],
    title: "Date a Model: Exploring Feminist and Postdigital Performance Practices with AI Companions",
    years: "2026–2028",
    type: "SSHRC Insight Development Grant",
    ledBy: "Kimberley McLeod (School of Theatre, English, and Creative Writing, University of Guelph)",
    role: "Collaborator",
    collaborators: "",
    image: "assets/img/projects/date-a-model/main.jpg",
    imageAlt: "Date a Model logo",
    summary: "A performance research project on the gendered scripts built into AI companions.",
    description: [
      "[Date a Model](https://www.dateamodel.ca/home) is a performance research project that examines the performative and affective sides of human-AI interaction, especially as they relate to gender. Through feminist intervention and improvisation, it engages critically and creatively with the gendered scripts built into the design and use of AI companions. It is funded by a SSHRC Insight Development Grant (2026–2028)."
    ],
    outputs: [
      "Grant: Collaborator, “Date a Model: Exploring Feminist and Postdigital Performance Practices with AI Companions.” SSHRC Insight Development Grant. 2026–2028. PI: Kimberley McLeod."
    ],
    links: [{ label: "Date a Model", url: "https://www.dateamodel.ca/home" }]
  },
  {
    id: "arts-ai-task-force",
    group: "collaborations",
    areas: ["public-trust"],
    title: "Arts AI Task Force",
    years: "2025–present",
    type: "Faculty task force",
    ledBy: "Marcel O’Gorman (Director; English) and Jennifer Whitson (Interim Director; Sociology and Legal Studies), University of Waterloo",
    role: "Inaugural member; Co-Organizer, Responsible AI Symposium",
    collaborators: "",
    image: "assets/img/projects/arts-ai-task-force/main.jpg",
    imageAlt: "Arts AI Task Force banner",
    summary: "Responding to the AI-related needs and concerns of the University of Waterloo’s Faculty of Arts through programming, resources, events, and curriculum.",
    description: [
      "The [Arts AI Task Force](https://uwaterloo.ca/arts-ai/about-arts-ai/arts-ai-task-force) listens to the AI-related needs and concerns of the University of Waterloo’s Faculty of Arts and responds through new programming, resources, events, and curriculum. Dr. Fan joined as an inaugural member in 2025.",
      "With the Task Force and the Waterloo.AI Institute, Dr. Fan is co-organizing a Responsible AI symposium, forthcoming in April 2027."
    ],
    outputs: [
      "Conference paper: Kim, Jin Sol, Leah Govia, and Lai-Tze Fan. “Beyond Ethics: Redefining the Arts within the AI Boom.” International Conference on Arts & Humanities (IAFOR). Honolulu, Hawaii, USA. Forthcoming 9 January 2027."
    ],
    links: [{ label: "Arts AI Task Force", url: "https://uwaterloo.ca/arts-ai/about-arts-ai/arts-ai-task-force" }]
  }
];
