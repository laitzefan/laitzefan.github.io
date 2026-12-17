/*
  NEWS AND EVENTS (news.html and the home page), and MEDIA (the Media section of news.html)
  Newest items appear first. Events with a future date appear as upcoming on the home page.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Write news titles and bodies in the present tense: “Dr. Fan receives”, not “received”.
  - Dates can be "YYYY-MM-DD" (2027-01-21), "YYYY-MM" (2025-09), or just "YYYY" (2025).
  - Events: kind "event" with a future date appear under Upcoming events. For a multi-day event, add
    endDate: "YYYY-MM-DD". A month-only date ("2027-06") stays upcoming until that month ends.
  - "project" can be a project id from research.js to link the item to that project.
  - "url" links the item’s title. To link words inside the body, write [the words](https://...).
  - Italicize titles of books, journals, newspapers, and podcasts with asterisks: *Globe and Mail*.
*/

window.SITE = window.SITE || {};

/* kind is one of: event, news, award, grant, publication. */
SITE.news = [
  { kind: "event", date: "2027-07-07", endDate: "2027-07-09", title: "Keynote: “Research-Creation on/in/through AI”", location: "Carleton University, Ottawa", body: "Dr. Fan delivers the keynote at the Media Arts and Humanities Summer Intensive.", url: "" },
  { kind: "event", date: "2027-06", title: "Plenary lecture at the Canadian Society for Digital Humanities", location: "University of Alberta, Edmonton", body: "Dr. Fan delivers a plenary lecture at the Society’s annual conference. Title to be announced.", url: "" },
  { kind: "event", date: "2027-01-21", time: "6:30–9:30 p.m.", title: "Book launch: *The Johns Hopkins Guide to Critical and Cultural Theory*", location: "Toronto, Canada", body: "Dr. Fan joins the authors’ panel at the Toronto launch of *The Johns Hopkins Guide to Critical and Cultural Theory*. Matt Seybold hosts the launch, which is recorded for his podcast [*American Vandal*](https://mattseybold.com/theamericanvandalpodcast/). Dr. Fan’s Canada Research Chair in Technology and Social Change and the U&AI Lab co-host the event.", url: "" },
  { kind: "event", date: "2027-01-19", title: "Lecture: “How AI Disproportionately Affects Women”", location: "Virtual talk", body: "Dr. Fan speaks to the Canadian Federation of University Women.", project: "unseen-hands", image: "assets/img/news/2027-01-19-cfuw.jpg", imageAlt: "Canadian Federation of University Women Kitchener-Waterloo logo", url: "https://www.cfuwkw.org/event-6767284" },
  { kind: "event", date: "2027-01-09", title: "Conference paper: “Beyond Ethics: Redefining the Arts within the AI Boom” at IAFOR", location: "Honolulu, Hawaii", body: "Dr. Fan, Dr. Jin Sol Kim, and Dr. Leah Govia of the Arts AI Task Force present at IAFOR’s International Conference on Arts & Humanities.", url: "", image: "assets/img/news/2027-01-09-iafor.jpg", imageAlt: "Banner for IICAH Hawaii, the 7th IAFOR International Conference on Arts & Humanities, January 8–11, 2027" },
  { kind: "publication", date: "2026-11", title: "Dr. Fan’s new book, *EnTwine*, is published", body: "*EnTwine: Critical and Creative Teaching with Twine*, co-edited by Emily Christina Murphy and Dr. Fan, is published open access by Amherst College Press and Fulcrum.", url: "https://www.fulcrum.org/concern/monographs/gh93h2880", project: "entwine", image: "assets/img/news/2026-11-entwine.jpg", imageAlt: "Cover of EnTwine: Critical and Creative Teaching with Twine" },
  { kind: "news", date: "2026-09-16", title: "Dr. Fan in the *Globe and Mail*’s “A Skeptic’s Guide to AI”", body: "Dr. Fan is featured in the *Globe and Mail*’s guide to thinking critically about artificial intelligence.", url: "https://www.theglobeandmail.com/life/article-a-skeptics-guide-to-ai-artificial-intelligence/", image: "assets/img/news/2026-09-skeptics-guide.jpg", imageAlt: "Globe and Mail page with an illustration of six people around AI tools, headed “AI: Technology can automate mundane tasks, but shouldn’t replace critical thinking”" },
  { kind: "grant", date: "2026-09", title: "TRuST receives internal University of Waterloo funding", body: "Dr. Fan and Nobel Laureate Donna Strickland receive internal University of Waterloo funding for “TRuST and Innovation,” a two-year initiative on trust and innovation with researchers, industry, policymakers, and community partners.", url: "", image: "assets/img/news/2026-09-trust-global-futures.jpg", imageAlt: "Four people working together over papers at a table, above the University of Waterloo Global Futures colour band" },
  { kind: "award", date: "2026-06", title: "Dr. Fan receives the Outstanding Early Career Award", body: "The Canadian Society for Digital Humanities recognizes Dr. Fan with its Outstanding Early Career Award.", url: "" },
  { kind: "event", date: "2026-05-05", title: "TRuST hosts the “TRuSTing Health Care in the Age of AI” symposium", body: "With the Balsillie School of International Affairs, the TRuST Scholarly Network brings together 50 local experts in Waterloo Region across social sectors to discuss AI and health. Dr. Fan co-chairs the symposium.", url: "" },
  { kind: "news", date: "2025-10", title: "Waterloo Arts launches the AI Task Force", body: "As an inaugural member, Dr. Fan helps shape the Faculty of Arts’ plans for AI research and curricula.", url: "" },
  { kind: "grant", date: "2025-09", title: "Future of Work Institute receives internal University of Waterloo funding", body: "Dr. Fan partners with the [Future of Work Institute](https://uwaterloo.ca/future-of-work-institute/) and Google as a Co-PI, co-leading its work on ethics, equity, and responsibility.", url: "" },
  { kind: "news", date: "2025-07", title: "Dr. Fan becomes Co-Director of the TRuST Network", body: "Dr. Fan co-directs the TRuST Scholarly Network alongside Nobel Laureate Donna Strickland. TRuST studies and promotes informed trust in research across science, technology, and health.", url: "" },
  { kind: "grant", date: "2025", title: "SSHRC Insight Grant for responsible facial recognition AI", body: "Dr. Fan receives a five-year SSHRC Insight Grant for “Interdisciplinary Approaches toward Responsible Facial Recognition AI: Developing Technical, Ethical, and Regulatory Recommendations for Policymaking in Canada.”", url: "" },
  { kind: "news", date: "2024-05", title: "Dr. Fan is a Science Meets Parliament delegate", body: "Dr. Fan is selected as a delegate for the Canadian Science Policy Centre’s Science Meets Parliament program, consulting Members of Parliament in Ottawa on AI.", url: "https://sciencepolicy.ca/programs/science-meets-parliament/science-meets-parliament-2024/smp-2024-delegates-selected/" },
  { kind: "news", date: "2024", title: "AI consulting for a United Nations global risks report", body: "Dr. Fan serves as an AI consultant on a global risks report published by the United Nations Environment Programme and the International Science Council.", url: "" },
  { kind: "news", date: "2023", title: "The U&AI Lab opens", body: "Dr. Fan opens the [U&AI Lab](https://uai-lab.github.io/) with infrastructure funded by the Canada Foundation for Innovation’s John R. Evans Leaders Fund.", url: "", project: "uai-lab" },
  { kind: "award", date: "2023", title: "Dr. Fan receives Arts Award for Excellence in Research", body: "The University of Waterloo’s Faculty of Arts recognizes Dr. Fan’s research with its Arts Award for Excellence in Research.", url: "" }
];

/*
  MEDIA: recordings, interviews, and press coverage, shown in groups on the News and events page.
  group is one of: talks, podcasts, press, op-eds, profiles.
  kind is "audio" (shows “Listen”), "video" (shows “Watch”), or "text" (shows “Read”).
  transcript is an optional second link; more is an optional list of other links, each { label: "…", url: "…" }.
  Links from YouTube, Vimeo, Spotify, SoundCloud, and Echo360 also get a “Play here” button that loads the player on the page.
*/
SITE.media = [
  /* Talks, panels, and debates */
  { group: "talks", title: "Establishing/Regaining Trust Through Science Communication", type: "Panel", kind: "video", year: "2026", venue: "Sci Comm Collider, Perimeter Institute for Theoretical Physics, Waterloo, Canada, 21 October 2026.", url: "https://pirsa.org/26100118" },
  { group: "talks", title: "AI and Human-Centered Design", type: "Interview", kind: "video", year: "2026", venue: "Ontario Council of University Libraries, Beyond the Algorithm Reading Club, 25 March 2026.", url: "https://www.youtube.com/watch?v=QGzupOO6t3k", more: [{ label: "Event page", url: "https://ocul.on.ca/may-2026-ai-ethics-reading-club-human-centered-design" }] },
  { group: "talks", title: "Trust Issues: Science, Skepticism, & Showing Up", type: "Panel", kind: "video", year: "2025", venue: "Royal Canadian Institute for Science and the Gairdner Foundation, 9 October 2025.", url: "https://www.youtube.com/watch?v=H7-NrDum03M" },
  { group: "talks", title: "AI: Friend or Foe? Dr. Lai-Tze Fan (U Waterloo) versus Dr. Makhan Virdi (NASA)", type: "Debate", kind: "video", year: "2024", venue: "Inaugural Groarke Debate, Trent University, Canada, 10 October 2024.", url: "https://www.youtube.com/watch?v=uZ_7qeOaqow" },
  { group: "talks", title: "Artificial Intelligence: Should it be Trusted?", type: "Panel", kind: "video", year: "2024", venue: "TRuST Scholarly Network Lecture Series, University of Waterloo, at the Perimeter Institute, Waterloo, Canada, 17 January 2024.", url: "https://www.youtube.com/watch?v=NXZnX5k2m3A" },

  /* Podcasts and radio */
  { group: "podcasts", title: "AI Companions", type: "Radio interview", kind: "audio", year: "2025", venue: "CBC Nova Scotia, 5 September 2025.", url: "" },
  { group: "podcasts", title: "Gendered AI and Editorial Labour in Digital Culture with Lai-Tze Fan", type: "Podcast interview", kind: "audio", year: "2024", venue: "Scott Rettberg with Dr. Fan. *Off Center* podcast, published in *electronic book review*, 11 February 2024.", url: "https://creators.spotify.com/pod/profile/off-center/episodes/Episode-6-Gendered-AI-and-Editorial-Labour-in-Digital-Culture-with-Lai-Tze-Fan-e2aae1p", transcript: "https://electronicbookreview.com/essay/episode-6-gendered-ai-and-editorial-labour-in-digital-culture-with-lai-tze-fan/" },
  { group: "podcasts", title: "The Mike Farwell Show", type: "Radio interview", kind: "audio", year: "2024", venue: "CityNews, Kitchener, Canada, 22 January 2024.", url: "https://kitchener.citynews.ca/2024/01/22/monday-january-22nd-2023" },
  { group: "podcasts", title: "Process, Context, and Labour: An AI Roundtable with Lai-Tze Fan and Douglas Luman", type: "Podcast interview", kind: "audio", year: "2023", venue: "*Writing the Rapids*, 29 August 2023.", url: "https://open.spotify.com/episode/74H1ipS3r2LqtHGZxU7bH6" },
  { group: "podcasts", title: "Navigating Artificial Intelligence in the Classroom", type: "Podcast interview", kind: "audio", year: "2023", venue: "*Podagogies*, Toronto Metropolitan University, 5 June 2023.", url: "https://soundcloud.com/user-305224768-967971769/navigating-artificial-intelligence-in-the-classroom" },
  { group: "podcasts", title: "How worried should we be about ChatGPT?", type: "Podcast interview", kind: "audio", year: "2023", venue: "*Big Thinking* podcast, Federation for the Humanities and Social Sciences, 19 April 2023.", url: "https://www.federationhss.ca/en/how-worried-should-we-be-about-chatgpt" },

  /* Press coverage and interviews */
  { group: "press", title: "A Skeptic’s Guide to AI", type: "Newspaper feature", kind: "text", year: "2026", venue: "*Globe and Mail*, 16 September 2026.", url: "https://www.theglobeandmail.com/life/article-a-skeptics-guide-to-ai-artificial-intelligence/" },
  { group: "press", title: "AI companions fill emotional gaps--and create legal ones", type: "Newspaper interview", kind: "text", year: "2025", venue: "*Canadian Affairs*, 17 November 2025.", url: "https://www.canadianaffairs.news/2025/11/17/ai-companions-fill-emotional-gaps-and-create-legal-ones/" },
  { group: "press", title: "How AI is redefining intimacy", type: "Newspaper interview", kind: "text", year: "2025", venue: "*Canadian Affairs*, 30 October 2025.", url: "https://www.canadianaffairs.news/2025/10/30/fk-dating-how-ai-is-redefining-intimacy/" },
  { group: "press", title: "People are turning to AI for emotional support. Are chatbots up to the job?", type: "Newspaper interview", kind: "text", year: "2025", venue: "*CBC News*, 29 August 2025.", url: "https://www.cbc.ca/news/business/companion-ai-emotional-support-chatbots-1.7620087" },
  { group: "press", title: "Why ChatGPT is casting unfair suspicion upon the em dash", type: "Newspaper interview", kind: "text", year: "2025", venue: "*Globe and Mail*, 10 August 2025.", url: "https://www.theglobeandmail.com/life/article-em-dash-artificial-intelligence-punctuation-authorship" },
  { group: "press", title: "University of Waterloo research finds Amazon’s Alexa reinforces gender stereotypes. Here’s how.", type: "Newspaper coverage", kind: "text", year: "2023", venue: "Reanna Julien, *Toronto Star*, 11 December 2023.", url: "https://www.thestar.com/news/gta/university-of-waterloo-research-finds-amazons-alexa-reinforces-gender-stereotypes-heres-how/article_9aedf3c6-951e-11ee-ad75-43dd81a1d7a3.html" },
  { group: "press", title: "Is Alexa sexist? In short, yes.", type: "University news", kind: "text", year: "2023", venue: "*Waterloo News*, University of Waterloo, 7 December 2023.", url: "https://uwaterloo.ca/news/media/alexa-sexist-short-yes" },
  { group: "press", title: "The Future of AI is Interdisciplinary", type: "University news", kind: "text", year: "2023", venue: "*Waterloo News*, University of Waterloo, 30 August 2023.", url: "https://uwaterloo.ca/news/arts-research/future-ai-interdisciplinary" },
  { group: "press", title: "Diverse quantum research aims to improve the accessibility and understanding of complex quantum concepts", type: "University news", kind: "text", year: "2023", venue: "Gabriella Wynn, Transformative Quantum Technologies, University of Waterloo, June 2023.", url: "https://uwaterloo.ca/transformative-quantum-technologies/blog/diverse-quantum-research-aims-improve-accessibility-and" },
  { group: "press", title: "Chatting about ChatGPT", type: "Student newspaper", kind: "text", year: "2023", venue: "*Imprint*, 1 March 2023.", url: "https://archive.uwimprint.ca/article/chatting-about-chat-gpt/" },
  { group: "press", title: "UW Launches Racial Equity Board Games Showcase", type: "Student newspaper", kind: "text", year: "2020", venue: "*Imprint*, 11 November 2020.", url: "https://archive.uwimprint.ca/article/uw-launches-racial-equity-board-games-showcase/" },
  { group: "press", title: "Beauty in Code – 5 Ways Digital Poetry Combines Human and Computer Languages", type: "Essay", kind: "text", year: "2020", venue: "David Thomas Henry Wright, *The Conversation*, 16 June 2020. Discusses “Dial.”", url: "https://theconversation.com/beauty-in-code-5-ways-digital-poetry-combines-human-and-computer-languages-140344" },

  /* Op-eds and features */
  { group: "op-eds", title: "It’s easier than ever for bad actors to steal women’s faces – and even their voices. We must do more to prevent it.", type: "Op-ed", kind: "text", year: "2024", venue: "Lai-Tze Fan, Mary Wells, and Ashley Rose Mehlenbacher. *Toronto Star*, 1 October 2024.", url: "https://www.thestar.com/opinion/contributors/its-easier-than-ever-for-bad-actors-to-steal-womens-faces-and-even-their-voices/article_a46b2bf4-7aaf-11ef-bd0c-07598cce42f2.html" },
  { group: "op-eds", title: "Illuminating risks and responsibilities to boost benefits", type: "Newspaper feature", kind: "text", year: "2025", venue: "*Globe and Mail*, 18 June 2025.", url: "https://www.theglobeandmail.com/business/adv/article-illuminating-risks-and-responsibilities-to-boost-benefits/" },
  { group: "op-eds", title: "Amplifying innovation with diversity and inclusion", type: "Newspaper feature", kind: "text", year: "2025", venue: "*Globe and Mail*, 8 March 2025.", url: "https://www.theglobeandmail.com/life/adv/article-amplifying-innovation-with-diversity-and-inclusion/" },

  /* Profiles */
  { group: "profiles", title: "Professor Spotlight: Lai-Tze Fan", type: "Profile", kind: "text", year: "2022", venue: "Romaisa Ahmed, *Arts Computing Office Newsletter*, University of Waterloo, Winter 2022.", url: "https://uwaterloo.ca/arts-computing-newsletter/winter-2022/feature/professor-spotlight-lai-tze-fan" },
  { group: "profiles", title: "The Future of Literature and Other Questions Lai-Tze Fan Asks Herself", type: "Profile", kind: "text", year: "2017", venue: "Milieux Institute for Arts, Culture, and Technology, Concordia University, March 2017.", url: "https://milieux.concordia.ca/milieux-member-spotlight-the-future-of-literature-and-other-questions-lai-tze-fan-asks-herself/" }
];
