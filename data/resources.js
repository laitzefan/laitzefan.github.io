/*
  RESOURCES (resources.html)
  Tools, methods, teaching materials, and guides.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - "year" shows under the type, for example "2026".
  - PDFs can live in assets/docs/. A url ending in .pdf opens in a new tab and is marked “PDF”.
  - Recordings of talks and interviews are on the News and events page (news.js, under media).
*/

window.SITE = window.SITE || {};

SITE.resources = {
  intro: "Tools, methods, teaching materials, and guides for teachers, students, researchers, and community groups. More resources from Dr. Fan’s research group are on the [U&AI Lab’s Resources page](https://uai-lab.github.io/resources.html).",
  tools: [
    { title: "Critical discourse analysis template: data privacy and surveillance", type: "Method", year: "2025", description: "By Dr. Kem-Laurin Lubin and Dr. Lai-Tze Fan. A fill-in template for analyzing how a text, such as a company’s website or a government statement, uses persuasive language to justify or challenge privacy, data, and surveillance practices. Hosted by the U&AI Lab.", url: "https://uai-lab.github.io/assets/docs/lubin-fan-critical-discourse-analysis-template.pdf", license: "" }
  ],
  teaching: [
    { title: "Responsible Consultant-in-Training Notebook", type: "Training notebook", year: "2026", description: "By Dr. Lai-Tze Fan and Dr. Jin Sol Kim. A fill-in notebook that guides consultants-in-training through diagnosing a client’s problem, mapping power, making defensible and ethical recommendations, and reflecting on the results. Hosted by the U&AI Lab.", url: "https://uai-lab.github.io/assets/docs/fan-kim-responsible-consultant-in-training-notebook.pdf", license: "" },
    { title: "*EnTwine* teaching resources", type: "Repository", year: "2026", description: "Open materials for teaching critical and creative storytelling with the digital storytelling platform Twine. They accompany the 2026 edited collection *EnTwine: Critical and Creative Teaching with Twine*, co-edited with Emily Christina Murphy. [Read the book on the publisher’s site](https://www.fulcrum.org/concern/monographs/gh93h2880).", url: "https://entwine-collection.github.io/EnTwineCollectionResources/", license: "" },
    { title: "How to Design Games that Promote Racial Equity", type: "Guide", year: "2021", description: "By Lai-Tze Fan, Kishonna L. Gray, and Aynur Kadir, in *electronic book review*, for the special issue “Critical Making, Critical Design.”", url: "https://electronicbookreview.com/essay/games-racial-equity/", license: "" }
  ],
  writing: [
    /* This PDF is still on the old WordPress site. Copy it into assets/docs/ and change the url before that site closes. */
    { title: "A Selective Annotated Bibliography for Further Reading", type: "Bibliography", year: "2020", description: "Written by Dr. Fan for *Post-Digital: Dialogues and Debates from electronic book review* (Bloomsbury Academic, 2020), and shared for citation purposes.", url: "https://laitzefan.wordpress.com/wp-content/uploads/2020/08/fan-post-digital-debates-selective-annotated-bibliography.pdf", license: "" },
    { title: "How to Succeed at Teaching Online and Virtual Education", type: "Guide", year: "2020", description: "By Rebecca Anderson and Lai-Tze Fan, in *Hook & Eye*.", url: "https://web.archive.org/web/20240116195000/https://hookandeye.ca/2020/10/26/online-teaching/", license: "" },
    { title: "How to Write an Academic Cover Letter", type: "Guide", year: "2017", description: "By Lai-Tze Fan, in *Hook & Eye*.", url: "https://web.archive.org/web/20240116195036/https://hookandeye.ca/2018/10/05/how-to-write-an-academic-cover-letter/", license: "" }
  ]
};
