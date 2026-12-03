// ============================================================
//  NORTHSTAR — your career and life board
// ------------------------------------------------------------
//  Everything the site shows comes from this one file.
//
//  Two ways to change it:
//   1. Edit the values below, save, reload the page.
//   2. Edit inside the page, then press "Download data.js"
//      and replace this file with what you downloaded.
//
//  Anything inside a "confirm" field is UNCONFIRMED — a thing
//  to check, not a fact.
//
//  Last updated: 2026-12-03 (Instinct)
// ============================================================
window.CAREER_DATA = {

  meta: {
    owner: "Abdalla Amr Ahmed Elsayed",
    board: "Northstar",
    tagline: "Everything I am building, and what needs me next.",
    updated: "2026-12-03",
    updatedBy: "Instinct",
    timezone: "Africa/Cairo",
    focus: [
      "Three outreach emails out: Nie at Waterloo, then Chen and Yang at Alberta.",
      "Supabase project created, URL and publishable key sent.",
      "MediKai notebook run once in mock mode before the seminar on 12 December."
    ]
  },

  profile: {
    name: "Abdalla Amr Ahmed Elsayed",
    headline: "Final-year software engineering student. Building MediKai, applying for a funded CS master's.",
    location: "Egypt",
    email: "abdallaamr2005@gmail.com",
    universityEmail: "20231700126@cis.asu.edu.eg",
    github: "https://github.com/Abdallaamrr",
    linkedin: "https://www.linkedin.com/in/abdalla-amr-elsayed/",
    degrees: "BSc Software Engineering — Ain Shams University (FCIS) and University of East London, dual degree",
    graduation: "July 2027 (expected)",
    grades: "GPA 3.55 · UEL average 76.2/100",
    research: "Hidden-defect detection: finding the defects that tests and reviewers miss.",
    goal: "A funded CS master's in Canada for Fall 2027, then research and a software company of my own."
  },

  applications: [
    {
      id: "waterloo",
      school: "University of Waterloo",
      program: "MMath Computer Science (thesis)",
      country: "Canada",
      status: "submitted",
      deadline: "2026-12-01",
      docDeadline: "2026-12-15",
      next: "Nothing outstanding. Three referees are in.",
      confirm: "",
      notes: "Submitted 30 November 2026. Waterloo requires three references, at least two academic. All three submitted: Alawady, Naglaa Fathy, Safaa Amin."
    },
    {
      id: "mcgill",
      school: "McGill University",
      program: "MSc Computer Science",
      country: "Canada",
      status: "preparing",
      deadline: "2026-12-15",
      docDeadline: "",
      next: "Order the IELTS e-send from the British Council portal — about 10 working days.",
      confirm: "Whether the statement has been reviewed and the e-send actually ordered.",
      notes: "Later IELTS sitting: L8.5 R7 W6 S6. McGill accepts scores up to two years old, so use the later one."
    },
    {
      id: "alberta",
      school: "University of Alberta",
      program: "MSc Computing Science",
      country: "Canada",
      status: "preparing",
      deadline: "2026-12-15",
      docDeadline: "2027-01-15",
      next: "Send the Chen and Yang supervisor emails.",
      confirm: "Which two Alberta supervisors are the right targets.",
      notes: "Application closes 15 December; supporting documents run to 15 January 2027. English-requirement email already sent."
    },
    {
      id: "calgary",
      school: "University of Calgary",
      program: "MSc Computer Science",
      country: "Canada",
      status: "preparing",
      deadline: "2027-01-15",
      docDeadline: "2027-03-01",
      next: "Confirm whether the Alfadel, Walker and Ghaderi emails went out.",
      confirm: "Send status of the three Calgary supervisor emails.",
      notes: "15 January 2027 is early review; final close 1 March 2027. English requirement waived 25 November. LASSO form submitted 29 November."
    },
    {
      id: "ip-paris",
      school: "IP Paris",
      program: "Master's — Eiffel scholarship route",
      country: "France",
      status: "waiting",
      deadline: "",
      docDeadline: "",
      next: "Ask Hanan whether Ain Shams will issue the efada.",
      confirm: "The real deadline, and whether the efada is available at all.",
      notes: "Needs the efada from Ain Shams; nothing else blocks it."
    },
    {
      id: "polytechnique",
      school: "Polytechnique Montréal",
      program: "MSc",
      country: "Canada",
      status: "preparing",
      deadline: "",
      docDeadline: "",
      next: "Confirm the deadline.",
      confirm: "Deadline not confirmed.",
      notes: ""
    },
    {
      id: "dalhousie",
      school: "Dalhousie University",
      program: "MSc Computer Science",
      country: "Canada",
      status: "preparing",
      deadline: "",
      docDeadline: "",
      next: "Confirm the deadline.",
      confirm: "Deadline not confirmed.",
      notes: ""
    },
    {
      id: "western",
      school: "Western University",
      program: "MSc",
      country: "Canada",
      status: "waiting",
      deadline: "",
      docDeadline: "",
      next: "Ask whether the Bureau agreement covers a master's, not only a PhD.",
      confirm: "Bureau coverage for a master's, and the deadline.",
      notes: "Question open since late November."
    }
  ],

  referees: [
    {
      id: "ahmed-alawady",
      name: "Dr. Ahmed Alawady",
      role: "Referee",
      institution: "",
      status: "submitted",
      submitted: "2026-12-03",
      notes: "Letter written, sent to him, and the form submitted. Confirmed by Abdalla twice."
    },
    {
      id: "naglaa-fathy",
      name: "Dr. Naglaa Fathy",
      role: "MediKai supervisor",
      institution: "Ain Shams University",
      status: "submitted",
      submitted: "2026-12-03",
      notes: "Confirmed 3 December."
    },
    {
      id: "safaa-amin",
      name: "Dr. Safaa Amin",
      role: "Referee",
      institution: "",
      status: "submitted",
      submitted: "2026-12-03",
      notes: "Confirmed 3 December. Waterloo's three-referee requirement is now met."
    }
  ],

  outreach: [
    {
      id: "mei-nagappan",
      person: "Prof. Mei Nagappan",
      org: "Waterloo",
      about: "Software engineering, defect detection",
      status: "sent",
      sent: "2026-11-30",
      confirm: "",
      notes: "Confirmed sent."
    },
    {
      id: "meng-xu",
      person: "Prof. Meng Xu",
      org: "Waterloo",
      about: "Software engineering, program analysis",
      status: "sent",
      sent: "2026-11-30",
      confirm: "",
      notes: "Confirmed sent."
    },
    {
      id: "jian-zhao",
      person: "Prof. Jian Zhao",
      org: "Waterloo",
      about: "Visualization and human-AI interaction",
      status: "sent",
      sent: "2026-11-26",
      confirm: "",
      notes: "Early target; HCI framing dropped after the topic locked on hidden defects."
    },
    {
      id: "ana-crisan",
      person: "Prof. Ana Crisan",
      org: "Waterloo",
      about: "Human-AI interaction, medical QA fit",
      status: "sent",
      sent: "2026-11-28",
      confirm: "",
      notes: "Sent as a standalone master's pitch, not a follow-up to the old PhD email."
    },
    {
      id: "libbrecht",
      person: "Dr. Libbrecht",
      org: "Waterloo",
      about: "Machine learning",
      status: "sent",
      sent: "2026-11-28",
      confirm: "",
      notes: "Confirmed sent."
    },
    {
      id: "pengyu-nie",
      person: "Prof. Pengyu Nie",
      org: "Waterloo",
      about: "Hidden defects, software engineering",
      status: "draft ready",
      sent: "",
      confirm: "",
      notes: "Draft written and waiting. pynie@uwaterloo.ca."
    },
    {
      id: "alberta-chen",
      person: "Prof. Chen",
      org: "Alberta",
      about: "Supervisor outreach",
      status: "draft ready",
      sent: "",
      confirm: "Full name and email address.",
      notes: "One of the two Alberta targets for today."
    },
    {
      id: "alberta-yang",
      person: "Prof. Yang",
      org: "Alberta",
      about: "Supervisor outreach",
      status: "draft ready",
      sent: "",
      confirm: "Full name and email address.",
      notes: "Second Alberta target for today."
    },
    {
      id: "mahmoud-alfadel",
      person: "Prof. Mahmoud Alfadel",
      org: "Calgary",
      about: "Software engineering, code reuse",
      status: "draft ready",
      sent: "",
      confirm: "",
      notes: "First email was never sent as of 29 November. Calgary's strongest fit."
    },
    {
      id: "tyler-bonnell",
      person: "Prof. Tyler Bonnell",
      org: "Calgary",
      about: "Machine learning",
      status: "send unconfirmed",
      sent: "",
      confirm: "Whether this went out.",
      notes: "Draft delivered 24 November."
    },
    {
      id: "calgary-walker",
      person: "Prof. Walker",
      org: "Calgary",
      about: "Software engineering",
      status: "send unconfirmed",
      sent: "",
      confirm: "Full name, and whether this went out.",
      notes: "Draft delivered 25 November."
    },
    {
      id: "calgary-ghaderi",
      person: "Prof. Ghaderi",
      org: "Calgary",
      about: "Software engineering",
      status: "send unconfirmed",
      sent: "",
      confirm: "Full name, and whether this went out.",
      notes: "Draft delivered 25 November."
    }
  ],

  projects: [
    {
      id: "medikai",
      name: "MediKai",
      role: "Graduation project — backend, API layer, QA workflow. Team of six.",
      status: "in progress",
      summary: "Medical question answering over a structured medical knowledge graph, with an LLM on top.",
      next: "Graph-RAG baseline runs, then the frontend, then MCQ and free-text tests over the whole dataset.",
      due: "2027-06-30",
      confirm: "Whether Gemma and Apollo run all three setups.",
      notes: "Seminar 12 December 2026. Seminar week 14–18 December, practical exams 19 December. The 30-run experiment checklist lives in its own sheet — not duplicated here."
    },
    {
      id: "research-compass",
      name: "research-compass",
      role: "Repo — paper discovery and reading tool.",
      status: "migrating",
      summary: "Builds and runs. The database behind it is gone; the reload-logout bug is already fixed in the local copy.",
      next: "Create the Supabase project, then authentication and row-level security before any real team data.",
      due: "",
      confirm: "Which of the old credentials were actually rotated.",
      notes: "Before team use: rotate the leaked Gemini and SMTP keys, untrack .env, drop dev.db. Only the project URL and the publishable key belong in the frontend."
    },
    {
      id: "speedy-cards",
      name: "Speedy Cards",
      role: "Design — my own fast card game.",
      status: "design",
      summary: "Box design and card split worked out on paper; nothing printed.",
      next: "Settle the 43-card split.",
      due: "",
      confirm: "",
      notes: ""
    },
    {
      id: "startup",
      name: "Software studio",
      role: "Idea — apps and websites for clients.",
      status: "idea",
      summary: "The long-term plan after the master's. Marketing is the part I do not know yet.",
      next: "",
      due: "",
      confirm: "",
      notes: ""
    },
    {
      id: "northstar",
      name: "Northstar",
      role: "This board.",
      status: "live",
      summary: "A folder on GitHub Pages. One data file, no build step, no server.",
      next: "Keep it current — five minutes on Sunday.",
      due: "",
      confirm: "",
      notes: ""
    }
  ],

  skills: [
    { id: "python", name: "Python", area: "Language", level: "strong", evidence: "MediKai backend, research scripts", confirm: "" },
    { id: "fastapi", name: "FastAPI", area: "Backend", level: "strong", evidence: "MediKai API layer", confirm: "" },
    { id: "neo4j", name: "Neo4j", area: "Data", level: "working", evidence: "MediKai knowledge graph", confirm: "" },
    { id: "docker", name: "Docker", area: "Infrastructure", level: "working", evidence: "MediKai stack", confirm: "" },
    { id: "git", name: "Git", area: "Tooling", level: "strong", evidence: "Every project", confirm: "" },
    { id: "ollama", name: "Ollama / local models", area: "ML", level: "working", evidence: "MediKai experiments", confirm: "" },
    { id: "rag", name: "RAG and graph-RAG", area: "ML", level: "working", evidence: "MediKai; comparison still in progress", confirm: "The graph-RAG baseline is not built yet." },
    { id: "react", name: "React", area: "Frontend", level: "working", evidence: "Advansys internship", confirm: "Taken from my LinkedIn, not confirmed as my own tasks." },
    { id: "dotnet", name: ".NET / C#", area: "Backend", level: "working", evidence: "Advansys internship", confirm: "Taken from my LinkedIn, not confirmed as my own tasks." },
    { id: "outsystems", name: "OutSystems low-code", area: "Platform", level: "working", evidence: "INTRO Technology, 8-month internship", confirm: "" }
  ],

  credentials: [
    { id: "ielts", name: "IELTS Academic", issuer: "British Council", date: "", detail: "L8.5 · R7 · W6 · S6", confirm: "" },
    { id: "delf", name: "DELF B1", issuer: "French", date: "", detail: "French, B1", confirm: "" },
    { id: "certs-nine", name: "Nine professional certificates", issuer: "Various", date: "", detail: "Listed on the CV and LinkedIn; names not recorded here yet", confirm: "Import the names and dates." },
    { id: "ai900", name: "Microsoft AI-900", issuer: "Microsoft", date: "", detail: "Azure AI Fundamentals", confirm: "Assumed — it was cut from the Waterloo statement, never confirmed." }
  ],

  documents: [
    { id: "waterloo-statement", name: "Waterloo statement of interest", version: "v12", kind: "Statement", where: "Attached to the submitted application", updated: "2026-11-30", status: "submitted" },
    { id: "motivation-letter", name: "Motivation letter", version: "v10", kind: "Letter", where: "WhatsApp with Instinct", updated: "2026-11-29", status: "final" },
    { id: "resume", name: "Resume", version: "v9", kind: "CV", where: "WhatsApp with Instinct", updated: "2026-11-29", status: "final" },
    { id: "admissions-cv", name: "Admissions CV", version: "v2", kind: "CV", where: "WhatsApp with Instinct", updated: "2026-11-24", status: "final" },
    { id: "research-statement", name: "Research statement", version: "v7", kind: "Statement", where: "WhatsApp with Instinct", updated: "2026-11-29", status: "final" },
    { id: "research-map", name: "Research map (6 pages)", version: "v1", kind: "Map", where: "WhatsApp with Instinct", updated: "2026-12-01", status: "reference" },
    { id: "tracker", name: "Applications tracker", version: "v1", kind: "Spreadsheet", where: "Excel file, one tab per university", updated: "2026-12-01", status: "reference" },
    { id: "medikai-checklist", name: "MediKai 30-run checklist", version: "v3", kind: "Spreadsheet", where: "Google Sheet + Excel + web app", updated: "2026-12-02", status: "in use" },
    { id: "transcript", name: "Ain Shams transcript", version: "scan", kind: "Transcript", where: "6-page scan", updated: "", status: "have it" },
    { id: "ielts-trf", name: "IELTS test report form", version: "", kind: "Test", where: "British Council", updated: "", status: "have it" }
  ],

  tasks: [
    { id: "t-ielts", title: "Order the McGill IELTS e-send from the British Council portal", area: "Applications", due: "2026-12-05", priority: "high", status: "open", notes: "About 10 working days. This is the one item that can miss 15 December." },
    { id: "t-nie", title: "Send the Nie email (Waterloo)", area: "Outreach", due: "2026-12-03", priority: "high", status: "open", notes: "Draft is ready." },
    { id: "t-alberta", title: "Send the Chen and Yang emails (Alberta)", area: "Outreach", due: "2026-12-03", priority: "high", status: "open", notes: "Alberta closes 15 December." },
    { id: "t-supabase", title: "Create the Supabase project and send the URL and publishable key", area: "Workspace", due: "2026-12-03", priority: "high", status: "open", notes: "Only these two values belong in the frontend; nothing else leaves the vault." },
    { id: "t-team-emails", title: "Send the six team emails so the MediKai checklist can be locked to them", area: "MediKai", due: "2026-12-04", priority: "medium", status: "open", notes: "Or confirm that the anyone-with-link sheet is fine." },
    { id: "t-mock", title: "Run the MediKai notebook once in mock mode (12 checks)", area: "MediKai", due: "2026-12-10", priority: "high", status: "open", notes: "Twelve passes is the green light before any GPU time." },
    { id: "t-ninth", title: "Confirm the ninth university in the applications tracker", area: "Applications", due: "2026-12-06", priority: "low", status: "open", notes: "The tracker has nine tabs; eight are named here." },
    { id: "t-calgary", title: "Confirm the Alfadel, Walker and Ghaderi sends", area: "Outreach", due: "2026-12-08", priority: "medium", status: "open", notes: "" },
    { id: "t-keys", title: "Rotate the Gemini and SMTP keys, untrack .env, drop dev.db", area: "research-compass", due: "2026-12-10", priority: "medium", status: "open", notes: "Before any real team data touches the database." },
    { id: "t-efada", title: "Ask Hanan about the efada for IP Paris", area: "Applications", due: "", priority: "low", status: "open", notes: "" },
    { id: "t-western", title: "Ask whether the Bureau agreement covers a master's (Western)", area: "Applications", due: "", priority: "low", status: "open", notes: "" }
  ],

  log: [
    { id: "l1", date: "2026-12-03", text: "All three Waterloo referees submitted. The referee requirement is met." },
    { id: "l2", date: "2026-12-02", text: "Dr. Alawady's letter written, sent, and the form submitted." },
    { id: "l3", date: "2026-11-30", text: "Waterloo application submitted. Nagappan and Xu emails sent." },
    { id: "l4", date: "2026-11-29", text: "Research topic locked: hidden-defect detection. LASSO form submitted." },
    { id: "l5", date: "2026-11-26", text: "Jian Zhao email sent." },
    { id: "l6", date: "2026-11-23", text: "Instinct connected on WhatsApp. Master's search started." }
  ]
};
