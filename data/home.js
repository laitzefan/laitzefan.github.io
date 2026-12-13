/*
  HOME PAGE AND SITE-WIDE SETTINGS
  The home page (name, role, two-line summary, headshot) and the details shown on every page:
  email, footer links, land acknowledgement, and the last-updated date.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Empty text ("") is simply hidden on the site. A footer link with an empty url is hidden too.
  - Wrap a title in *asterisks* to show it in italics. Write links as [the words](https://...).
  - Update lastUpdated whenever you change any content file.
*/

window.SITE = window.SITE || {};

SITE.site = {
  name: "Lai-Tze Fan",
  role: "Canada Research Chair in Technology and Social Change (SSHRC Tier 2) and Associate Professor, University of Waterloo",
  /* The two-line summary under the name on the home page. */
  summary: [
    "Lai-Tze Fan studies how technologies such as AI are designed, whom they leave out, and how to communicate their benefits and risks to the public. She directs the [U&AI Lab](https://uai-lab.github.io/) and co-directs the [TRuST Network](https://uwaterloo.ca/trust-research-undertaken-science-technology-scholarly-network/), which studies public trust in science, technology, and health."
  ],
  email: "lychee@uwaterloo.ca",
  mediaNote: "For speaking and media requests, email",
  headshot: "assets/img/lai-tze-fan-headshot.jpg",
  headshotAlt: "Portrait of Lai-Tze Fan",
  photoCredit: "Photo: Eivind Senneset, University of Bergen",
  /* Project ids from research.js to show on the home page. */
  featuredProjects: ["unseen-hands", "critical-making-critical-design", "entwine", "decameron-collective"],
  labUrl: "https://uai-lab.github.io/",
  labBlurb: "Dr. Fan founded and directs the U&AI Lab (pronounced “you and AI”) at the University of Waterloo, which uncovers the biases and harms built into AI software, data, and hardware.",
  /* Footer links. A link with an empty url is hidden. */
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/lai-tze-fan-20675828b/" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=a15bzcIAAAAJ&hl=en" },
    { label: "ORCID", url: "https://orcid.org/0000-0001-7271-2160" },
    { label: "TRuST Network", url: "https://uwaterloo.ca/trust-research-undertaken-science-technology-scholarly-network/" },
    { label: "University of Waterloo profile: Sociology and Legal Studies", url: "https://uwaterloo.ca/sociology-and-legal-studies/profiles/lai-tze-fan" },
    { label: "University of Waterloo profile: English", url: "https://uwaterloo.ca/english/profiles/lai-tze-fan" }
  ],
  landAcknowledgement: "Lai-Tze Fan works on the traditional territory of the Attawandaron (Neutral), Anishnaabeg, and Haudenosaunee peoples. The University of Waterloo is situated on the Haldimand Tract, land promised and given to Six Nations, which includes six miles on each side of the Grand River.",
  lastUpdated: "2026-12-13",
  copyrightHolder: "Lai-Tze Fan",
  privacyNote: "This site does not use cookies, tracking, or analytics."
};
