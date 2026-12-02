// ============================================
// FREE RESOURCES - standard > type > subject > PDF
//
// HOW TO ADD A REAL PDF:
//  1. Put the PDF inside  assets/resources/
//  2. Change only the "file" path of that subject below
//     (and "label" if you want, e.g. "2024" or "Chapter 1").
//
// - Subject with ONE file  -> PDF opens directly on click.
// - Subject with MANY files -> a list opens (add more
//   { label: "...", file: "..." } lines inside files: [ ... ]).
// - files: []  -> that subject shows "Coming soon".
//
// File names: small letters, no spaces, use "-".
// ============================================

const RESOURCES_DATA = [
  {
    standard: "Std X",
    description: "Study material and practice for Standard X",
    resources: [
      {
        type: "Textbook",
        subjects: [
          { name: "English", files: [
            { file: "assets/resources/STD X/Textbook/English/English.pdf" }] },
          { name: "Marathi", files: [
            { file: "assets/resources/STD X/Textbook/Marathi/Marathi.pdf" }] },
          { name: "Hindi", files: [
            { file: "assets/resources/STD X/Textbook/Hindi/Hindi.pdf" }] },
          { name: "Mathematics", files: [
            { label: "Part 1", file: "assets/resources/STD X/Textbook/Mathematics/Mathematics 1.pdf" }, 
            { label: "Part 2", file: "assets/resources/STD X/Textbook/Mathematics/Mathematics 2.pdf" }] },
          { name: "Science & Technology", files: [
            { label: "Part 1", file: "assets/resources/STD X/Textbook/Science/Science 1.pdf" }, 
            { label: "Part 2", file: "assets/resources/STD X/Textbook/Science/Science 2.pdf" }] },
          { name: "History & Political Science", files: [
            { label: "", file: "assets/resources/STD X/Textbook/History/History.pdf" }] },
          { name: "Geography", files: [
            { label: "", file: "assets/resources/STD X/Textbook/Geography/Geography.pdf" }] },
         // { name: "Information & Communication Technology", files: [] }
        ]
      },
      {
        type: "PYQ",
        subjects: [
          { name: "English", files: [
            { label: "2026", file: "assets/resources/STD X/PYQ/2026/English.pdf" },
            { label: "2025", file: "assets/resources/STD X/PYQ/2025/English.pdf" },
            { label: "2024", file: "assets/resources/STD X/PYQ/2024/English.pdf" },
            { label: "2023", file: "assets/resources/STD X/PYQ/2023/English.pdf" },
            { label: "2022", file: "assets/resources/STD X/PYQ/2022/English.pdf" }
          ] },
          { name: "Marathi", files: [
            { label: "2026", file: "assets/resources/STD X/PYQ/2026/Marathi.pdf" },
            { label: "2025", file: "assets/resources/STD X/PYQ/2025/Marathi.pdf" },
            { label: "2024", file: "assets/resources/STD X/PYQ/2024/Marathi.pdf" },
            { label: "2023", file: "assets/resources/STD X/PYQ/2023/Marathi.pdf" },
            { label: "2022", file: "assets/resources/STD X/PYQ/2022/Marathi.pdf" }
          ] },
          { name: "Hindi", files: [
            { label: "2026", file: "assets/resources/STD X/PYQ/2026/Hindi.pdf" },
            { label: "2025", file: "assets/resources/STD X/PYQ/2025/Hindi.pdf" },
            { label: "2024", file: "assets/resources/STD X/PYQ/2024/Hindi.pdf" },
            { label: "2023", file: "assets/resources/STD X/PYQ/2023/Hindi.pdf" },
            { label: "2022", file: "assets/resources/STD X/PYQ/2022/Hindi.pdf" }
          ] },
          { name: "Mathematics", parts: [
  { name: "Part 1", files: [
    { label: "2026", file: "assets/resources/STD X/PYQ/2026/Mathematics 1.pdf" },
    { label: "2025", file: "assets/resources/STD X/PYQ/2025/Mathematics 1.pdf" },
    { label: "2024", file: "assets/resources/STD X/PYQ/2024/Mathematics 1.pdf" },
    { label: "2023", file: "assets/resources/STD X/PYQ/2023/Mathematics 1.pdf" },
    { label: "2022", file: "assets/resources/STD X/PYQ/2022/Mathematics 1.pdf" }
  ] },
  { name: "Part 2", files: [
    { label: "2026", file: "assets/resources/STD X/PYQ/2026/Mathematics 2.pdf" },
    { label: "2025", file: "assets/resources/STD X/PYQ/2025/Mathematics 2.pdf" },
    { label: "2024", file: "assets/resources/STD X/PYQ/2024/Mathematics 2.pdf" },
    { label: "2023", file: "assets/resources/STD X/PYQ/2023/Mathematics 2.pdf" },
    { label: "2022", file: "assets/resources/STD X/PYQ/2022/Mathematics 2.pdf" }
  ] }
] },
          { name: "Science & Technology", files: [
            { name: "Part 1", files: [
    { label: "2026", file: "assets/resources/STD X/PYQ/2026/Science 1.pdf" },
    { label: "2025", file: "assets/resources/STD X/PYQ/2025/Science 1.pdf" },
    { label: "2024", file: "assets/resources/STD X/PYQ/2024/Science 1.pdf" },
    { label: "2023", file: "assets/resources/STD X/PYQ/2023/Science 1.pdf" },
    { label: "2022", file: "assets/resources/STD X/PYQ/2022/Science 1.pdf" }
  ] },
  { name: "Part 2", files: [
    { label: "2026", file: "assets/resources/STD X/PYQ/2026/Science 2.pdf" },
    { label: "2025", file: "assets/resources/STD X/PYQ/2025/Science 2.pdf" },
    { label: "2024", file: "assets/resources/STD X/PYQ/2024/Science 2.pdf" },
    { label: "2023", file: "assets/resources/STD X/PYQ/2023/Science 2.pdf" },
    { label: "2022", file: "assets/resources/STD X/PYQ/2022/Science 2.pdf" }
  ] }
          ] },
          { name: "History & Political Science", files: [
            { label: "2026", file: "assets/resources/STD X/PYQ/2026/History.pdf" },
            { label: "2025", file: "assets/resources/STD X/PYQ/2025/History.pdf" },
            { label: "2024", file: "assets/resources/STD X/PYQ/2024/History.pdf" },
            { label: "2023", file: "assets/resources/STD X/PYQ/2023/History.pdf" },
            { label: "2022", file: "assets/resources/STD X/PYQ/2022/History.pdf" }
          ] },
          { name: "Geography", files: [
            { label: "2026", file: "assets/resources/STD X/PYQ/2026/Geography.pdf" },
            { label: "2025", file: "assets/resources/STD X/PYQ/2025/Geography.pdf" },
            { label: "2024", file: "assets/resources/STD X/PYQ/2024/Geography.pdf" },
            { label: "2023", file: "assets/resources/STD X/PYQ/2023/Geography.pdf" },
            { label: "2022", file: "assets/resources/STD X/PYQ/2022/Geography.pdf" }
          ] },
         // { name: "Information & Communication Technology", files: [] }
        ]
      },
      {
        type: "Important Questions",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/std-x-important-questions-english.pdf" }] },
          { name: "Marathi", files: [{ label: "2024", file: "assets/resources/std-x-important-questions-marathi.pdf" }] },
          { name: "Hindi", files: [{ label: "2024", file: "assets/resources/std-x-important-questions-hindi.pdf" }] },
          { name: "Mathematics", files: [{ label: "2024", file: "assets/resources/std-x-important-questions-mathematics.pdf" }] },
          { name: "Science & Technology", files: [{ label: "2024", file: "assets/resources/std-x-important-questions-science-and-technology.pdf" }] },
          { name: "History & Political Science", files: [{ label: "2024", file: "assets/resources/std-x-important-questions-history-and-political-science.pdf" }] },
          { name: "Geography & Economics", files: [{ label: "2024", file: "assets/resources/std-x-important-questions-geography-and-economics.pdf" }] },
          //{ name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-x-important-questions-information-and-communication-technology.pdf" }] }
        ]
      },
      {
        type: "Notes 🌟",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/std-x-notes-english.pdf" }] },
          { name: "Marathi", files: [{ label: "2024", file: "assets/resources/std-x-notes-marathi.pdf" }] },
          { name: "Hindi", files: [{ label: "2024", file: "assets/resources/std-x-notes-hindi.pdf" }] },
          { name: "Mathematics", files: [{ label: "2024", file: "assets/resources/std-x-notes-mathematics.pdf" }] },
          { name: "Science & Technology", files: [{ label: "2024", file: "assets/resources/std-x-notes-science-and-technology.pdf" }] },
          { name: "History & Political Science", files: [{ label: "2024", file: "assets/resources/std-x-notes-history-and-political-science.pdf" }] },
          { name: "Geography & Economics", files: [{ label: "2024", file: "assets/resources/std-x-notes-geography-and-economics.pdf" }] },
          //{ name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-x-notes-information-and-communication-technology.pdf" }] }
        ]
      },
      {
        type: "Objective booklet",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/std-x-objective-booklet-english.pdf" }] },
          { name: "Marathi", files: [{ label: "2024", file: "assets/resources/std-x-objective-booklet-marathi.pdf" }] },
          { name: "Hindi", files: [{ label: "2024", file: "assets/resources/std-x-objective-booklet-hindi.pdf" }] },
          { name: "Mathematics", files: [{ label: "2024", file: "assets/resources/std-x-objective-booklet-mathematics.pdf" }] },
          { name: "Science & Technology", files: [{ label: "2024", file: "assets/resources/std-x-objective-booklet-science-and-technology.pdf" }] },
          { name: "History & Political Science", files: [{ label: "2024", file: "assets/resources/std-x-objective-booklet-history-and-political-science.pdf" }] },
          { name: "Geography & Economics", files: [{ label: "2024", file: "assets/resources/std-x-objective-booklet-geography-and-economics.pdf" }] },
          //{ name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-x-objective-booklet-information-and-communication-technology.pdf" }] }
        ]
      },
      {
        type: "Others",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/std-x-notes-english.pdf" }] },
          { name: "Marathi", files: [{ label: "2024", file: "assets/resources/std-x-notes-marathi.pdf" }] },
          { name: "Hindi", files: [{ label: "2024", file: "assets/resources/std-x-notes-hindi.pdf" }] },
          { name: "Mathematics", files: [{ label: "2024", file: "assets/resources/std-x-notes-mathematics.pdf" }] },
          { name: "Science & Technology", files: [{ label: "2024", file: "assets/resources/std-x-notes-science-and-technology.pdf" }] },
          { name: "History & Political Science", files: [{ label: "2024", file: "assets/resources/std-x-notes-history-and-political-science.pdf" }] },
          { name: "Geography & Economics", files: [{ label: "2024", file: "assets/resources/std-x-notes-geography-and-economics.pdf" }] },
          //{ name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-x-notes-information-and-communication-technology.pdf" }] }
        ]
      }
    ]
  },
  {
    standard: "FYJC Commerce",
    description: "First year junior college commerce resources",
    resources: [
      {
        type: "Textbook",
        subjects: [
          { name: "English", files: [
            { label: "Textbook", file: "assets/resources/FYJC/Textbook/English/English.pdf" }] },
          { name: "Economics", files: [
            { label: "Textbook", file: "assets/resources/FYJC/Textbook/Economics/Economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [
            { label: "Textbook", file: "assets/resources/FYJC/Textbook/BK/BK.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [
            { label: "Textbook", file: "assets/resources/FYJC/Textbook/OCM/OCM.pdf" }] },
          { name: "Secretarial Practice", files: [
            { label: "Textbook", file: "assets/resources/FYJC/Textbook/SP/SP.pdf" }] },
          { name: "Mathematics & Statistics", files: [
            { label: "Part 1", file: "assets/resources/FYJC/Textbook/Maths/Mathematics 1.pdf" },
            { label: "Part 2", file: "assets/resources/FYJC/Textbook/Maths/Mathematics 2.pdf" }] },
          { name: "Information Technology", files: [
            { label: "Textbook", file: "assets/resources/FYJC/Textbook/IT/IT.pdf" }] },
          { name: "Hindi", files: [
            { label: "Textbook", file: "assets/resources/FYJC/Textbook/Hindi/Hindi.pdf" }] }
        ]
      },
      {
        type: "Model Question Papers",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-model-question-papers-english.pdf" }] },
          { name: "Economics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-model-question-papers-economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-model-question-papers-book-keeping-and-accountancy.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-model-question-papers-organisation-of-commerce-and-management.pdf" }] },
          { name: "Secretarial Practice", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-model-question-papers-secretarial-practice.pdf" }] },
          { name: "Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-model-question-papers-mathematics-and-statistics.pdf" }] }
        ]
      },
      {
        type: "Important Questions",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-important-questions-english.pdf" }] },
          { name: "Economics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-important-questions-economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-important-questions-book-keeping-and-accountancy.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-important-questions-organisation-of-commerce-and-management.pdf" }] },
          { name: "Secretarial Practice", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-important-questions-secretarial-practice.pdf" }] },
          { name: "Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-important-questions-mathematics-and-statistics.pdf" }] }
        ]
      },
      {
        type: "Notes 🌟",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-english.pdf" }] },
          { name: "Economics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-book-keeping-and-accountancy.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-organisation-of-commerce-and-management.pdf" }] },
          { name: "Secretarial Practice", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-secretarial-practice.pdf" }] },
          { name: "Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-mathematics-and-statistics.pdf" }] }
        ]
      },
      {
        type: "Objective booklet",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-english.pdf" }] },
          { name: "Economics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-book-keeping-and-accountancy.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-organisation-of-commerce-and-management.pdf" }] },
          { name: "Secretarial Practice", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-secretarial-practice.pdf" }] },
          { name: "Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-mathematics-and-statistics.pdf" }] }
        ]
      },
      {
        type: "Others",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-english.pdf" }] },
          { name: "Economics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-book-keeping-and-accountancy.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-organisation-of-commerce-and-management.pdf" }] },
          { name: "Secretarial Practice", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-secretarial-practice.pdf" }] },
          { name: "Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-notes-mathematics-and-statistics.pdf" }] }
        ]
      }
    ]
  },
  {
    standard: "SYJC Commerce",
    description: "Second year junior college commerce resources",
    resources: [
      {
        type: "Textbook",
        subjects: [
          { name: "English", files: [
            { label: "Textbook", file: "assets/resources/SYJC/Textbook/English/English.pdf" }] },
          { name: "Economics", files: [
            { label: "Textbook", file: "assets/resources/SYJC/Textbook/Economics/Economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [
            { label: "Textbook", file: "assets/resources/SYJC/Textbook/BK/BK.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [
            { label: "Textbook", file: "assets/resources/SYJC/Textbook/OCM/OCM.pdf" }] },
          { name: "Secretarial Practice", files: [
            { label: "Textbook", file: "assets/resources/SYJC/Textbook/SP/SP.pdf" }] },
          { name: "Mathematics & Statistics", files: [
            { label: "Part 1", file: "assets/resources/SYJC/Textbook/Maths/Mathematics 1.pdf" },
            { label: "Part 2", file: "assets/resources/SYJC/Textbook/Maths/Mathematics 2.pdf" }] },
          { name: "Information Technology", files: [
            { label: "Textbook", file: "assets/resources/SYJC/Textbook/IT/IT.pdf" }] },
          { name: "Hindi", files: [
            { label: "Textbook", file: "assets/resources/SYJC/Textbook/Hindi/Hindi.pdf" }] }
        ]
      },
      {
        type: "PYQ",
        subjects: [
          { name: "English", files: [
            { label: "2026", file: "assets/resources/SYJC/PYQ/2026/English.pdf" },
            { label: "2025", file: "assets/resources/SYJC/PYQ/2025/English.pdf" },
            { label: "2024", file: "assets/resources/SYJC/PYQ/2024/English.pdf" },
            { label: "2023", file: "assets/resources/SYJC/PYQ/2023/English.pdf" },
            { label: "2022", file: "assets/resources/SYJC/PYQ/2022/English.pdf" }
          ] },
          { name: "Economics", files: [
            { label: "2026", file: "assets/resources/SYJC/PYQ/2026/Economics.pdf" },
            { label: "2025", file: "assets/resources/SYJC/PYQ/2025/Economics.pdf" },
            { label: "2024", file: "assets/resources/SYJC/PYQ/2024/Economics.pdf" },
            { label: "2023", file: "assets/resources/SYJC/PYQ/2023/Economics.pdf" },
            { label: "2022", file: "assets/resources/SYJC/PYQ/2022/Economics.pdf" }
          ] },
          { name: "Book-Keeping & Accountancy", files: [
            { label: "2026", file: "assets/resources/SYJC/PYQ/2026/BK.pdf" },
            { label: "2025", file: "assets/resources/SYJC/PYQ/2025/BK.pdf" },
            { label: "2024", file: "assets/resources/SYJC/PYQ/2024/BK.pdf" },
            { label: "2023", file: "assets/resources/SYJC/PYQ/2023/BK.pdf" },
            { label: "2022", file: "assets/resources/SYJC/PYQ/2022/BK.pdf" }
          ] },
          { name: "Organisation of Commerce & Management", files: [
            { label: "2026", file: "assets/resources/SYJC/PYQ/2026/OCM.pdf" },
            { label: "2025", file: "assets/resources/SYJC/PYQ/2025/OCM.pdf" },
            { label: "2024", file: "assets/resources/SYJC/PYQ/2024/OCM.pdf" },
            { label: "2023", file: "assets/resources/SYJC/PYQ/2023/OCM.pdf" },
            { label: "2022", file: "assets/resources/SYJC/PYQ/2022/OCM.pdf" }
          ] },
          { name: "Secretarial Practice", files: [
            { label: "2026", file: "assets/resources/SYJC/PYQ/2026/SP.pdf" },
            { label: "2025", file: "assets/resources/SYJC/PYQ/2025/SP.pdf" },
            { label: "2024", file: "assets/resources/SYJC/PYQ/2024/SP.pdf" },
            { label: "2023", file: "assets/resources/SYJC/PYQ/2023/SP.pdf" },
            { label: "2022", file: "assets/resources/SYJC/PYQ/2022/SP.pdf" }
          ] },
          { name: "Mathematics & Statistics", files: [
            { label: "2026", file: "assets/resources/SYJC/PYQ/2026/Maths.pdf" },
            { label: "2025", file: "assets/resources/SYJC/PYQ/2025/Maths.pdf" },
            { label: "2024", file: "assets/resources/SYJC/PYQ/2024/Maths.pdf" },
            { label: "2023", file: "assets/resources/SYJC/PYQ/2023/Maths.pdf" },
            { label: "2022", file: "assets/resources/SYJC/PYQ/2022/Maths.pdf" }
          ] },
          { name: "Hindi", files: [
            { label: "2026", file: "assets/resources/SYJC/PYQ/2026/Hindi.pdf" },
            { label: "2025", file: "assets/resources/SYJC/PYQ/2025/Hindi.pdf" },
            { label: "2024", file: "assets/resources/SYJC/PYQ/2024/Hindi.pdf" },
            { label: "2023", file: "assets/resources/SYJC/PYQ/2023/Hindi.pdf" },
            { label: "2022", file: "assets/resources/SYJC/PYQ/2022/Hindi.pdf" }
          ] }
        ]
      },
      {
        type: "Important Questions",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/syjc-commerce-important-questions-english.pdf" }] },
          { name: "Economics", files: [{ label: "2024", file: "assets/resources/syjc-commerce-important-questions-economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [{ label: "2024", file: "assets/resources/syjc-commerce-important-questions-book-keeping-and-accountancy.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [{ label: "2024", file: "assets/resources/syjc-commerce-important-questions-organisation-of-commerce-and-management.pdf" }] },
          { name: "Secretarial Practice", files: [{ label: "2024", file: "assets/resources/syjc-commerce-important-questions-secretarial-practice.pdf" }] },
          { name: "Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/syjc-commerce-important-questions-mathematics-and-statistics.pdf" }] }
        ]
      },
      {
        type: "Notes 🌟",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-english.pdf" }] },
          { name: "Economics", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-book-keeping-and-accountancy.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-organisation-of-commerce-and-management.pdf" }] },
          { name: "Secretarial Practice", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-secretarial-practice.pdf" }] },
          { name: "Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-mathematics-and-statistics.pdf" }] }
        ]
      },
      {
        type: "Objective booklet",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-english.pdf" }] },
          { name: "Economics", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-book-keeping-and-accountancy.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-organisation-of-commerce-and-management.pdf" }] },
          { name: "Secretarial Practice", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-secretarial-practice.pdf" }] },
          { name: "Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-mathematics-and-statistics.pdf" }] }
        ]
      },
      {
        type: "Others",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-english.pdf" }] },
          { name: "Economics", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-book-keeping-and-accountancy.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-organisation-of-commerce-and-management.pdf" }] },
          { name: "Secretarial Practice", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-secretarial-practice.pdf" }] },
          { name: "Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/syjc-commerce-notes-mathematics-and-statistics.pdf" }] }
        ]
      }
    ]
  },
  {
    standard: "CA Foundation",
    description: "Study material and practice for CA Foundation",
    resources: [
      {
        type: "Modules",
        subjects: [
          { name: "Accounting", files: [
            { label: "Full Module", file: "assets/resources/CA/Modules/Paper 1/Full.pdf" },
            { label: "Chapter 1: Theoretical Framework", file: "assets/resources/CA/Modules/Paper 1/Chapter 1.pdf" },
            { label: "Chapter 2: Accounting Process", file: "assets/resources/CA/Modules/Paper 1/Chapter 2.pdf" },
            { label: "Chapter 3: Bank Reconciliation Statement", file: "assets/resources/CA/Modules/Paper 1/Chapter 3.pdf" },
            { label: "Chapter 4: Inventories", file: "assets/resources/CA/Modules/Paper 1/Chapter 4.pdf" },
            { label: "Chapter 5: Depreciation and Amortisation", file: "assets/resources/CA/Modules/Paper 1/Chapter 5.pdf" },
            { label: "Chapter 6: Bills of Exchange and Promissory Notes", file: "assets/resources/CA/Modules/Paper 1/Chapter 6.pdf" },
            { label: "Chapter 7: Preparation of Final Accounts of Sole Proprietors", file: "assets/resources/CA/Modules/Paper 1/Chapter 7.pdf" },
            { label: "Chapter 8: Financial Statements of Not-for-Profit Organizations", file: "assets/resources/CA/Modules/Paper 1/Chapter 8.pdf" },
            { label: "Chapter 9: Accounts from Incomplete Records", file: "assets/resources/CA/Modules/Paper 1/Chapter 9.pdf" },
            { label: "Chapter 10: Partnership and LLP Accounts", file: "assets/resources/CA/Modules/Paper 1/Chapter 10.pdf" },
            { label: "Chapter 11: Company Accounts", file: "assets/resources/CA/Modules/Paper 1/Chapter 11.pdf" }
          ] },
          { name: "Business Laws", files: [
            { label: "Full Module", file: "assets/resources/CA/Modules/Paper 2/Full.pdf" },
            { label: "Chapter 1: Indian Regulatory Framework", file: "assets/resources/CA/Modules/Paper 2/Chapter 1.pdf" },
            { label: "Chapter 2: The Indian Contract Act, 1872", file: "assets/resources/CA/Modules/Paper 2/Chapter 2.pdf" },
            { label: "Chapter 3: The Sale of Goods Act, 1930", file: "assets/resources/CA/Modules/Paper 2/Chapter 3.pdf" },
            { label: "Chapter 4: The Indian Partnership Act, 1932", file: "assets/resources/CA/Modules/Paper 2/Chapter 4.pdf" },
            { label: "Chapter 5: The Limited Liability Partnership Act, 2008", file: "assets/resources/CA/Modules/Paper 2/Chapter 5.pdf" },
            { label: "Chapter 6: The Companies Act, 2013", file: "assets/resources/CA/Modules/Paper 2/Chapter 6.pdf" },
            { label: "Chapter 7: The Negotiable Instruments Act, 1881", file: "assets/resources/CA/Modules/Paper 2/Chapter 7.pdf" }
          ] },
          { name: "Quantitative Aptitude", files: [
            { label: "Full Module", file: "assets/resources/CA/Modules/Paper 3/Full.pdf" },
            { label: "Chapter 1: Ratio, Proportion, Indices & Logarithm", file: "assets/resources/CA/Modules/Paper 3/Chapter 1.pdf" },
            { label: "Chapter 2: Equations", file: "assets/resources/CA/Modules/Paper 3/Chapter 2.pdf" },
            { label: "Chapter 3: Linear Inequalities", file: "assets/resources/CA/Modules/Paper 3/Chapter 3.pdf" },
            { label: "Chapter 4: Mathematics of Finance", file: "assets/resources/CA/Modules/Paper 3/Chapter 4.pdf" },
            { label: "Chapter 5: Permutations & Combinations", file: "assets/resources/CA/Modules/Paper 3/Chapter 5.pdf" },
            { label: "Chapter 6: Sequence & Series", file: "assets/resources/CA/Modules/Paper 3/Chapter 6.pdf" },
            { label: "Chapter 7: Set, Relation, Function & Limits", file: "assets/resources/CA/Modules/Paper 3/Chapter 7.pdf" },
            { label: "Chapter 8: Calculus", file: "assets/resources/CA/Modules/Paper 3/Chapter 8.pdf" },
            { label: "Chapter 9: Number Series, Coding Decoding, Odd", file: "assets/resources/CA/Modules/Paper 3/Chapter 9.pdf" },
            { label: "Chapter 10: Direction Sense Test", file: "assets/resources/CA/Modules/Paper 3/Chapter 10.pdf" },
            { label: "Chapter 11: Seating Arrangements", file: "assets/resources/CA/Modules/Paper 3/Chapter 11.pdf" },
            { label: "Chapter 12: Blood Relations", file: "assets/resources/CA/Modules/Paper 3/Chapter 12.pdf" },
            { label: "Chapter 13: Statistical Description of Data & Sampling", file: "assets/resources/CA/Modules/Paper 3/Chapter 13.pdf" },
            { label: "Chapter 14: Central Tendency & Dispersion", file: "assets/resources/CA/Modules/Paper 3/Chapter 14.pdf" },
            { label: "Chapter 15: Probability", file: "assets/resources/CA/Modules/Paper 3/Chapter 15.pdf" },
            { label: "Chapter 16: Theoretical Distributions", file: "assets/resources/CA/Modules/Paper 3/Chapter 16.pdf" },
            { label: "Chapter 17: Correlation & Regression", file: "assets/resources/CA/Modules/Paper 3/Chapter 17.pdf" },
            { label: "Chapter 18: Index Numbers", file: "assets/resources/CA/Modules/Paper 3/Chapter 18.pdf" }
          ] },
          { name: "Business Economics", files: [
            { label: "Full Module", file: "assets/resources/CA/Modules/Paper 4/Full.pdf" },
            { label: "Chapter 1: Nature & Scope of Business Economics", file: "assets/resources/CA/Modules/Paper 4/Chapter 1.pdf" },
            { label: "Chapter 2: Theory of Demand and Supply", file: "assets/resources/CA/Modules/Paper 4/Chapter 2.pdf" },
            { label: "Chapter 3: Theory of Production and Cost", file: "assets/resources/CA/Modules/Paper 4/Chapter 3.pdf" },
            { label: "Chapter 4: Price Determination in Different Markets", file: "assets/resources/CA/Modules/Paper 4/Chapter 4.pdf" },
            { label: "Chapter 5: Determination of National Income", file: "assets/resources/CA/Modules/Paper 4/Chapter 5.pdf" },
            { label: "Chapter 6: Business Cycles", file: "assets/resources/CA/Modules/Paper 4/Chapter 6.pdf" },
            { label: "Chapter 7: Public Finance", file: "assets/resources/CA/Modules/Paper 4/Chapter 7.pdf" },
            { label: "Chapter 8: Money Market", file: "assets/resources/CA/Modules/Paper 4/Chapter 8.pdf" },
            { label: "Chapter 9: International Trade", file: "assets/resources/CA/Modules/Paper 4/Chapter 9.pdf" },
            { label: "Chapter 10: Indian Economy", file: "assets/resources/CA/Modules/Paper 4/Chapter 10.pdf" }
          ] }
        ]
      },
      {
        type: "PYQ",
        subjects: [
          { name: "Accounting", files: [
            { label: "September 2026", file: "assets/resources/CA/PYQ/September 2026/Paper 1.pdf" },
            { label: "May 2026", file: "assets/resources/CA/PYQ/May 2026/Paper 1.pdf" },
            { label: "January 2026", file: "assets/resources/CA/PYQ/January 2026/Paper 1.pdf" },
            { label: "September 2025", file: "assets/resources/CA/PYQ/September 2025/Paper 1.pdf" },
            { label: "May 2025", file: "assets/resources/CA/PYQ/May 2025/Paper 1.pdf" }
          ] },
          { name: "Business Laws", files: [
            { label: "September 2026", file: "assets/resources/CA/PYQ/September 2026/Paper 2.pdf" },
            { label: "May 2026", file: "assets/resources/CA/PYQ/May 2026/Paper 2.pdf" },
            { label: "January 2026", file: "assets/resources/CA/PYQ/January 2026/Paper 2.pdf" },
            { label: "September 2025", file: "assets/resources/CA/PYQ/September 2025/Paper 2.pdf" },
            { label: "May 2025", file: "assets/resources/CA/PYQ/May 2025/Paper 2.pdf" }
          ] },
          { name: "Quantitative Aptitude", files: [
            { label: "September 2026", file: "assets/resources/CA/PYQ/September 2026/Paper 3.pdf" },
            { label: "May 2026", file: "assets/resources/CA/PYQ/May 2026/Paper 3.pdf" },
            { label: "January 2026", file: "assets/resources/CA/PYQ/January 2026/Paper 3.pdf" },
            { label: "September 2025", file: "assets/resources/CA/PYQ/September 2025/Paper 3.pdf" },
            { label: "May 2025", file: "assets/resources/CA/PYQ/May 2025/Paper 3.pdf" }
          ] },
          { name: "Business Economics", files: [
            { label: "September 2026", file: "assets/resources/CA/PYQ/September 2026/Paper 4.pdf" },
            { label: "May 2026", file: "assets/resources/CA/PYQ/May 2026/Paper 4.pdf" },
            { label: "January 2026", file: "assets/resources/CA/PYQ/January 2026/Paper 4.pdf" },
            { label: "September 2025", file: "assets/resources/CA/PYQ/September 2025/Paper 4.pdf" },
            { label: "May 2025", file: "assets/resources/CA/PYQ/May 2025/Paper 4.pdf" }
          ] }
        ]
      },
      {
        type: "Important Questions",
        subjects: [
          { name: "Accounting", files: [{ label: "2024", file: "assets/resources/ca-foundation-important-questions-accounting.pdf" }] },
          { name: "Business Laws", files: [{ label: "2024", file: "assets/resources/ca-foundation-important-questions-business-laws.pdf" }] },
          { name: "Quantitative Aptitude", files: [{ label: "2024", file: "assets/resources/ca-foundation-important-questions-quantitative-aptitude.pdf" }] },
          { name: "Business Economics", files: [{ label: "2024", file: "assets/resources/ca-foundation-important-questions-business-economics.pdf" }] }
        ]
      },
      {
        type: "Notes 🌟",
        subjects: [
          { name: "Accounting", files: [{ label: "2024", file: "assets/resources/ca-foundation-notes-accounting.pdf" }] },
          { name: "Business Laws", files: [{ label: "2024", file: "assets/resources/ca-foundation-notes-business-laws.pdf" }] },
          { name: "Quantitative Aptitude", files: [{ label: "2024", file: "assets/resources/ca-foundation-notes-quantitative-aptitude.pdf" }] },
          { name: "Business Economics", files: [{ label: "2024", file: "assets/resources/ca-foundation-notes-business-economics.pdf" }] }
        ]
      },
      {
        type: "Objective booklet",
        subjects: [
          { name: "Accounting", files: [{ label: "2024", file: "assets/resources/ca-foundation-notes-accounting.pdf" }] },
          { name: "Business Laws", files: [{ label: "2024", file: "assets/resources/ca-foundation-notes-business-laws.pdf" }] },
          { name: "Quantitative Aptitude", files: [{ label: "2024", file: "assets/resources/ca-foundation-notes-quantitative-aptitude.pdf" }] },
          { name: "Business Economics", files: [{ label: "2024", file: "assets/resources/ca-foundation-notes-business-economics.pdf" }] }
        ]
      },
      {
        type: "Others",
        subjects: [
          { name: "Accounting", files: [{ label: "2024", file: "assets/resources/ca-foundation-notes-accounting.pdf" }] },
          { name: "Business Laws", files: [{ label: "2024", file: "assets/resources/ca-foundation-notes-business-laws.pdf" }] },
          { name: "Quantitative Aptitude", files: [{ label: "2024", file: "assets/resources/ca-foundation-notes-quantitative-aptitude.pdf" }] },
          { name: "Business Economics", files: [{ label: "2024", file: "assets/resources/ca-foundation-notes-business-economics.pdf" }] }
        ]
      }
    ]
  },
  {
    standard: "CSEET",
    description: "Study material and practice for CSEET",
    resources: [
      {
        type: "Modules",
        subjects: [
          { name: "Business Communication", files: [
            { label: "Paper 1", file: "assets/resources/CS/Modules/Paper 1.pdf" }] },
          { name: "Fundamentals of Accounting", files: [
            { label: "Paper 2", file: "assets/resources/CS/Modules/Paper 2.pdf" }] },
          { name: "Economic and Business Environment", files: [
            { label: "Paper 3", file: "assets/resources/CS/Modules/Paper 3.pdf" }] },
          { name: "Business Laws & Management", files: [
            { label: "Paper 4", file: "assets/resources/CS/Modules/Paper 4.pdf" }] },
          ]
      },
      {
        type: "PYQ",
        subjects: [
          { name: "Business Communication", files: [
            { label: "October 2026", file: "assets/resources/CS/PYQ/October 2026/Paper 1.pdf" },
            { label: "June 2026", file: "assets/resources/CS/PYQ/June 2026/Paper 1.pdf" }
          ] },
          { name: "Fundamentals of Accounting", files: [
            { label: "October 2026", file: "assets/resources/CS/PYQ/October 2026/Paper 2.pdf" },
            { label: "June 2026", file: "assets/resources/CS/PYQ/June 2026/Paper 2.pdf" }
          ] },
          { name: "Economic and Business Environment", files: [
            { label: "October 2026", file: "assets/resources/CS/PYQ/October 2026/Paper 3.pdf" },
            { label: "June 2026", file: "assets/resources/CS/PYQ/June 2026/Paper 3.pdf" }
          ] },
          { name: "Business Laws & Management", files: [
            { label: "October 2026", file: "assets/resources/CS/PYQ/October 2026/Paper 4.pdf" },
            { label: "June 2026", file: "assets/resources/CS/PYQ/June 2026/Paper 4.pdf" }
          ] },
          ]
      },
      {
        type: "Important Questions",
        subjects: [
          { name: "Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cseet-important-questions-business-communication.pdf" }] },
          { name: "Fundamentals of Accounting", files: [{ label: "2024", file: "assets/resources/cs-cseet-important-questions-fundamentals-of-accounting.pdf" }] },
          { name: "Economic and Business Environment", files: [{ label: "2024", file: "assets/resources/cs-cseet-important-questions-economic-and-business-environment.pdf" }] },
          { name: "Business Laws & Management", files: [{ label: "2024", file: "assets/resources/cs-cseet-important-questions-business-laws-and-management.pdf" }] },
          ]
      },
      {
        type: "Notes 🌟",
        subjects: [
          { name: "Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cseet-notes-business-communication.pdf" }] },
          { name: "Fundamentals of Accounting", files: [{ label: "2024", file: "assets/resources/cs-cseet-notes-fundamentals-of-accounting.pdf" }] },
          { name: "Economic and Business Environment", files: [{ label: "2024", file: "assets/resources/cs-cseet-notes-economic-and-business-environment.pdf" }] },
          { name: "Business Laws & Management", files: [{ label: "2024", file: "assets/resources/cs-cseet-notes-business-laws-and-management.pdf" }] },
          ]
      },
      {
        type: "Objective booklet",
        subjects: [
          { name: "Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cseet-notes-business-communication.pdf" }] },
          { name: "Fundamentals of Accounting", files: [{ label: "2024", file: "assets/resources/cs-cseet-notes-fundamentals-of-accounting.pdf" }] },
          { name: "Economic and Business Environment", files: [{ label: "2024", file: "assets/resources/cs-cseet-notes-economic-and-business-environment.pdf" }] },
          { name: "Business Laws & Management", files: [{ label: "2024", file: "assets/resources/cs-cseet-notes-business-laws-and-management.pdf" }] },
          ]
      },
      {
        type: "Others",
        subjects: [
          { name: "Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cseet-notes-business-communication.pdf" }] },
          { name: "Fundamentals of Accounting", files: [{ label: "2024", file: "assets/resources/cs-cseet-notes-fundamentals-of-accounting.pdf" }] },
          { name: "Economic and Business Environment", files: [{ label: "2024", file: "assets/resources/cs-cseet-notes-economic-and-business-environment.pdf" }] },
          { name: "Business Laws & Management", files: [{ label: "2024", file: "assets/resources/cs-cseet-notes-business-laws-and-management.pdf" }] },
          ]
      }
    ]
  },
  {
    standard: "CMA Foundation",
    description: "Study material and practice for CMA Foundation",
    resources: [
      {
        type: "Modules",
        subjects: [
          { name: "Fundamentals of Business Laws and Business Communication", files: [
            { label: "Paper 1", file: "assets/resources/CMA/Modules/Paper 1.pdf" }] },
          { name: "Fundamentals of Financial and Cost Accounting", files: [
            { label: "Paper 2", file: "assets/resources/CMA/Modules/Paper 2.pdf" }] },
          { name: "Fundamentals of Business Mathematics & Statistics", files: [
            { label: "Paper 3", file: "assets/resources/CMA/Modules/Paper 3.pdf" }] },
          { name: "Fundamentals of Business Economics & Management", files: [
            { label: "Paper 4", file: "assets/resources/CMA/Modules/Paper 4.pdf" }] }
        ]
      },
      {
        type: "PYQ",
        subjects: [
          { name: "Fundamentals of Business Laws and Business Communication", files: [
            { label: "June 2026", file: "assets/resources/CMA/PYQ/June 2026/Paper 1.pdf" },
            { label: "December 2025", file: "assets/resources/CMA/PYQ/December 2025/Paper 1.pdf" },
            { label: "June 2025", file: "assets/resources/CMA/PYQ/June 2025/Paper 1.pdf" },
            { label: "December 2024", file: "assets/resources/CMA/PYQ/December 2024/Paper 1.pdf" },
            { label: "June 2024", file: "assets/resources/CMA/PYQ/June 2024/Paper 1.pdf" }
          ] },
          { name: "Fundamentals of Financial and Cost Accounting", files: [
            { label: "June 2026", file: "assets/resources/CMA/PYQ/June 2026/Paper 2.pdf" },
            { label: "December 2025", file: "assets/resources/CMA/PYQ/December 2025/Paper 2.pdf" },
            { label: "June 2025", file: "assets/resources/CMA/PYQ/June 2025/Paper 2.pdf" },
            { label: "December 2024", file: "assets/resources/CMA/PYQ/December 2024/Paper 2.pdf" },
            { label: "June 2024", file: "assets/resources/CMA/PYQ/June 2024/Paper 2.pdf" }
          ] },
          { name: "Fundamentals of Business Mathematics & Statistics", files: [
            { label: "June 2026", file: "assets/resources/CMA/PYQ/June 2026/Paper 3.pdf" },
            { label: "December 2025", file: "assets/resources/CMA/PYQ/December 2025/Paper 3.pdf" },
            { label: "June 2025", file: "assets/resources/CMA/PYQ/June 2025/Paper 3.pdf" },
            { label: "December 2024", file: "assets/resources/CMA/PYQ/December 2024/Paper 3.pdf" },
            { label: "June 2024", file: "assets/resources/CMA/PYQ/June 2024/Paper 3.pdf" }
          ] },
          { name: "Fundamentals of Business Economics & Management", files: [
            { label: "June 2026", file: "assets/resources/CMA/PYQ/June 2026/Paper 4.pdf" },
            { label: "December 2025", file: "assets/resources/CMA/PYQ/December 2025/Paper 4.pdf" },
            { label: "June 2025", file: "assets/resources/CMA/PYQ/June 2025/Paper 4.pdf" },
            { label: "December 2024", file: "assets/resources/CMA/PYQ/December 2024/Paper 4.pdf" },
            { label: "June 2024", file: "assets/resources/CMA/PYQ/June 2024/Paper 4.pdf" }
          ] }
        ]
      },
      {
        type: "Important Questions",
        subjects: [
          { name: "Fundamentals of Business Laws and Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-important-questions-business-communication.pdf" }] },
          { name: "Fundamentals of Financial and Cost Accounting", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-important-questions-fundamentals-of-accounting.pdf" }] },
          { name: "Fundamentals of Business Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-important-questions-business-mathematics-and-statistics.pdf" }] },
          { name: "Fundamentals of Business Economics & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-important-questions-business-economics-and-management.pdf" }] }
        ]
      },
      {
        type: "Notes 🌟",
        subjects: [
          { name: "Fundamentals of Business Laws and Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-communication.pdf" }] },
          { name: "Fundamentals of Financial and Cost Accounting", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-fundamentals-of-accounting.pdf" }] },
          { name: "Fundamentals of Business Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-fundamentals-of-business-mathematics-and-statistics.pdf" }] },
          { name: "Fundamentals of Business Economics & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-fundamentals-of-business-economics-and-management.pdf" }] }
        ]
      },
      {
        type: "Objective booklet",
        subjects: [
          { name: "Fundamentals of Business Laws and Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-communication.pdf" }] },
          { name: "Fundamentals of Financial and Cost Accounting", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-fundamentals-of-accounting.pdf" }] },
          { name: "Fundamentals of Business Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-fundamentals-of-business-mathematics-and-statistics.pdf" }] },
          { name: "Fundamentals of Business Economics & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-fundamentals-of-business-economics-and-management.pdf" }] }
        ]
      },
      {
        type: "Others",
        subjects: [
          { name: "Fundamentals of Business Laws and Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-communication.pdf" }] },
          { name: "Fundamentals of Financial and Cost Accounting", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-fundamentals-of-accounting.pdf" }] },
          { name: "Fundamentals of Business Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-fundamentals-of-business-mathematics-and-statistics.pdf" }] },
          { name: "Fundamentals of Business Economics & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-fundamentals-of-business-economics-and-management.pdf" }] }
        ]
      }
    ]
  }
];
