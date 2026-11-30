// UPDATES — add, edit, or remove dated notices here.
// homeOrder keeps updates mixed with blogs in the homepage carousel.
const UPDATE_DATA = [
  {
    homeOrder: 2,
    type: "update",
    date: "2026-11-26",
    standards: ["FYJC", "SYJC"],
    tag: "Announcement",
    title: "New batches for FYJC & SYJC Commerce are starting soon",
    excerpt: "Check the latest batch timings and admission details.",
    content: [
      { type: "text", text: "The new timetable starts next week." },
      { type: "pdf", file: "assets/updates/timetable.pdf", label: "View PDF" },
      { type: "text", text: "Please check your class and batch timing." }
    ]
  },
  {
    homeOrder: 4,
    type: "update",
    date: "2026-11-22",
    standards: ["Std IX", "Std X"],
    tag: "Academy News",
    title: "Updated class timetable for this month",
    excerpt: "See the latest schedule for weekday and weekend classes.",
    content: [
      { type: "text", text: "The new timetable starts next week." },
      { type: "pdf", file: "assets/updates/timetable.pdf", label: "View PDF" }
    ]
  },
  {
    homeOrder: 6,
    type: "update",
    date: "2026-11-10",
    standards: ["All Students"],
    tag: "Notice",
    title: "Library hours extended before exams",
    excerpt: "Students can use the study area for extra revision time.",
    content: [
      { type: "pdf", file: "assets/updates/timetable.pdf", label: "View PDF" }
    ]
  },
  {
    homeOrder: 8,
    type: "update",
    date: "2026-11-15",
    standards: ["CA", "CS", "CMA"],
    tag: "Academy Update",
    title: "Foundation course orientation this weekend",
    excerpt: "Meet the faculty and get an overview of the course plan.",
    content: "The orientation introduces the course structure, subjects and study resources. Contact the academy for the session time."
  }
];
