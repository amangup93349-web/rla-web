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
    standard: "Std IX",
    description: "Study material and practice for Standard IX",
    resources: [
      {
        type: "Textbook",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/std-ix-textbook-english.pdf" }] },
          { name: "Marathi", files: [{ label: "2024", file: "assets/resources/std-ix-textbook-marathi.pdf" }] },
          { name: "Hindi", files: [{ label: "2024", file: "assets/resources/std-ix-textbook-hindi.pdf" }] },
          { name: "Mathematics", files: [
  { label: "Chapter 1", file: "assets/resources/ix-maths-ch1.pdf" },
  { label: "Chapter 2", file: "assets/resources/ix-maths-ch2.pdf" },
  { label: "Chapter 3", file: "assets/resources/ix-maths-ch3.pdf" }
] },
          { name: "Science & Technology", files: [{ label: "2024", file: "assets/resources/std-ix-textbook-science-and-technology.pdf" }] },
          { name: "History & Political Science", files: [{ label: "2024", file: "assets/resources/std-ix-textbook-history-and-political-science.pdf" }] },
          { name: "Geography & Economics", files: [{ label: "2024", file: "assets/resources/std-ix-textbook-geography-and-economics.pdf" }] },
          { name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-ix-textbook-information-and-communication-technology.pdf" }] }
        ]
      },
      {
        type: "PYQ",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/std-ix-pyq-english.pdf" }] },
          { name: "Marathi", files: [{ label: "2024", file: "assets/resources/std-ix-pyq-marathi.pdf" }] },
          { name: "Hindi", files: [{ label: "2024", file: "assets/resources/std-ix-pyq-hindi.pdf" }] },
          { name: "Mathematics", files: [{ label: "2024", file: "assets/resources/std-ix-pyq-mathematics.pdf" }] },
          { name: "Science & Technology", files: [{ label: "2024", file: "assets/resources/std-ix-pyq-science-and-technology.pdf" }] },
          { name: "History & Political Science", files: [{ label: "2024", file: "assets/resources/std-ix-pyq-history-and-political-science.pdf" }] },
          { name: "Geography & Economics", files: [{ label: "2024", file: "assets/resources/std-ix-pyq-geography-and-economics.pdf" }] },
          { name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-ix-pyq-information-and-communication-technology.pdf" }] }
        ]
      },
      {
        type: "Important Questions",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/std-ix-important-questions-english.pdf" }] },
          { name: "Marathi", files: [{ label: "2024", file: "assets/resources/std-ix-important-questions-marathi.pdf" }] },
          { name: "Hindi", files: [{ label: "2024", file: "assets/resources/std-ix-important-questions-hindi.pdf" }] },
          { name: "Mathematics", files: [{ label: "2024", file: "assets/resources/std-ix-important-questions-mathematics.pdf" }] },
          { name: "Science & Technology", files: [{ label: "2024", file: "assets/resources/std-ix-important-questions-science-and-technology.pdf" }] },
          { name: "History & Political Science", files: [{ label: "2024", file: "assets/resources/std-ix-important-questions-history-and-political-science.pdf" }] },
          { name: "Geography & Economics", files: [{ label: "2024", file: "assets/resources/std-ix-important-questions-geography-and-economics.pdf" }] },
          { name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-ix-important-questions-information-and-communication-technology.pdf" }] }
        ]
      },
      {
        type: "Notes 🌟",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/std-ix-notes-english.pdf" }] },
          { name: "Marathi", files: [{ label: "2024", file: "assets/resources/std-ix-notes-marathi.pdf" }] },
          { name: "Hindi", files: [{ label: "2024", file: "assets/resources/std-ix-notes-hindi.pdf" }] },
          { name: "Mathematics", files: [{ label: "2024", file: "assets/resources/std-ix-notes-mathematics.pdf" }] },
          { name: "Science & Technology", files: [{ label: "2024", file: "assets/resources/std-ix-notes-science-and-technology.pdf" }] },
          { name: "History & Political Science", files: [{ label: "2024", file: "assets/resources/std-ix-notes-history-and-political-science.pdf" }] },
          { name: "Geography & Economics", files: [{ label: "2024", file: "assets/resources/std-ix-notes-geography-and-economics.pdf" }] },
          { name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-ix-notes-information-and-communication-technology.pdf" }] }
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
          { name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-x-objective-booklet-information-and-communication-technology.pdf" }] }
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
          { name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-x-notes-information-and-communication-technology.pdf" }] }
        ]
      }
    ]
  },
  {
    standard: "Std X",
    description: "Study material and practice for Standard X",
    resources: [
      {
        type: "Textbook",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/std-x-textbook-english.pdf" }] },
          { name: "Marathi", files: [{ label: "2024", file: "assets/resources/std-x-textbook-marathi.pdf" }] },
          { name: "Hindi", files: [{ label: "2024", file: "assets/resources/std-x-textbook-hindi.pdf" }] },
          { name: "Mathematics", files: [{ label: "2024", file: "assets/resources/std-x-textbook-mathematics.pdf" }] },
          { name: "Science & Technology", files: [{ label: "2024", file: "assets/resources/std-x-textbook-science-and-technology.pdf" }] },
          { name: "History & Political Science", files: [{ label: "2024", file: "assets/resources/std-x-textbook-history-and-political-science.pdf" }] },
          { name: "Geography & Economics", files: [{ label: "2024", file: "assets/resources/std-x-textbook-geography-and-economics.pdf" }] },
          { name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-x-textbook-information-and-communication-technology.pdf" }] }
        ]
      },
      {
        type: "PYQ",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/std-x-pyq-english.pdf" }] },
          { name: "Marathi", files: [{ label: "2024", file: "assets/resources/std-x-pyq-marathi.pdf" }] },
          { name: "Hindi", files: [{ label: "2024", file: "assets/resources/std-x-pyq-hindi.pdf" }] },
          { name: "Mathematics", files: [{ label: "2024", file: "assets/resources/std-x-pyq-mathematics.pdf" }] },
          { name: "Science & Technology", files: [{ label: "2024", file: "assets/resources/std-x-pyq-science-and-technology.pdf" }] },
          { name: "History & Political Science", files: [{ label: "2024", file: "assets/resources/std-x-pyq-history-and-political-science.pdf" }] },
          { name: "Geography & Economics", files: [{ label: "2024", file: "assets/resources/std-x-pyq-geography-and-economics.pdf" }] },
          { name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-x-pyq-information-and-communication-technology.pdf" }] }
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
          { name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-x-important-questions-information-and-communication-technology.pdf" }] }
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
          { name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-x-notes-information-and-communication-technology.pdf" }] }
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
          { name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-x-objective-booklet-information-and-communication-technology.pdf" }] }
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
          { name: "Information & Communication Technology", files: [{ label: "2024", file: "assets/resources/std-x-notes-information-and-communication-technology.pdf" }] }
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
          { name: "English", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-textbook-english.pdf" }] },
          { name: "Economics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-textbook-economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-textbook-book-keeping-and-accountancy.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-textbook-organisation-of-commerce-and-management.pdf" }] },
          { name: "Secretarial Practice", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-textbook-secretarial-practice.pdf" }] },
          { name: "Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-textbook-mathematics-and-statistics.pdf" }] }
        ]
      },
      {
        type: "PYQ",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-pyq-english.pdf" }] },
          { name: "Economics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-pyq-economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-pyq-book-keeping-and-accountancy.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-pyq-organisation-of-commerce-and-management.pdf" }] },
          { name: "Secretarial Practice", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-pyq-secretarial-practice.pdf" }] },
          { name: "Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/fyjc-commerce-pyq-mathematics-and-statistics.pdf" }] }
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
          { name: "English", files: [{ label: "2024", file: "assets/resources/syjc-commerce-textbook-english.pdf" }] },
          { name: "Economics", files: [{ label: "2024", file: "assets/resources/syjc-commerce-textbook-economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [{ label: "2024", file: "assets/resources/syjc-commerce-textbook-book-keeping-and-accountancy.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [{ label: "2024", file: "assets/resources/syjc-commerce-textbook-organisation-of-commerce-and-management.pdf" }] },
          { name: "Secretarial Practice", files: [{ label: "2024", file: "assets/resources/syjc-commerce-textbook-secretarial-practice.pdf" }] },
          { name: "Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/syjc-commerce-textbook-mathematics-and-statistics.pdf" }] }
        ]
      },
      {
        type: "PYQ",
        subjects: [
          { name: "English", files: [{ label: "2024", file: "assets/resources/syjc-commerce-pyq-english.pdf" }] },
          { name: "Economics", files: [{ label: "2024", file: "assets/resources/syjc-commerce-pyq-economics.pdf" }] },
          { name: "Book-Keeping & Accountancy", files: [{ label: "2024", file: "assets/resources/syjc-commerce-pyq-book-keeping-and-accountancy.pdf" }] },
          { name: "Organisation of Commerce & Management", files: [{ label: "2024", file: "assets/resources/syjc-commerce-pyq-organisation-of-commerce-and-management.pdf" }] },
          { name: "Secretarial Practice", files: [{ label: "2024", file: "assets/resources/syjc-commerce-pyq-secretarial-practice.pdf" }] },
          { name: "Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/syjc-commerce-pyq-mathematics-and-statistics.pdf" }] }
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
          { name: "Accounting", files: [{ label: "2024", file: "assets/resources/ca-foundation-textbook-accounting.pdf" }] },
          { name: "Business Laws", files: [{ label: "2024", file: "assets/resources/ca-foundation-textbook-business-laws.pdf" }] },
          { name: "Quantitative Aptitude", files: [{ label: "2024", file: "assets/resources/ca-foundation-textbook-quantitative-aptitude.pdf" }] },
          { name: "Business Economics", files: [{ label: "2024", file: "assets/resources/ca-foundation-textbook-business-economics.pdf" }] }
        ]
      },
      {
        type: "PYQ",
        subjects: [
          { name: "Accounting", files: [{ label: "2024", file: "assets/resources/ca-foundation-pyq-accounting.pdf" }] },
          { name: "Business Laws", files: [{ label: "2024", file: "assets/resources/ca-foundation-pyq-business-laws.pdf" }] },
          { name: "Quantitative Aptitude", files: [{ label: "2024", file: "assets/resources/ca-foundation-pyq-quantitative-aptitude.pdf" }] },
          { name: "Business Economics", files: [{ label: "2024", file: "assets/resources/ca-foundation-pyq-business-economics.pdf" }] }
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
    standard: "CS/CMA Foundation",
    description: "Study material and practice for CS/CMA Foundation",
    resources: [
      {
        type: "Textbook",
        subjects: [
          { name: "Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-textbook-business-communication.pdf" }] },
          { name: "Fundamentals of Accounting", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-textbook-fundamentals-of-accounting.pdf" }] },
          { name: "Economic and Business Environment", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-textbook-economic-and-business-environment.pdf" }] },
          { name: "Business Laws & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-textbook-business-laws-and-management.pdf" }] },
          { name: "Business Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-textbook-business-mathematics-and-statistics.pdf" }] },
          { name: "Business Economics & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-textbook-business-economics-and-management.pdf" }] }
        ]
      },
      {
        type: "PYQ",
        subjects: [
          { name: "Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-pyq-business-communication.pdf" }] },
          { name: "Fundamentals of Accounting", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-pyq-fundamentals-of-accounting.pdf" }] },
          { name: "Economic and Business Environment", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-pyq-economic-and-business-environment.pdf" }] },
          { name: "Business Laws & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-pyq-business-laws-and-management.pdf" }] },
          { name: "Business Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-pyq-business-mathematics-and-statistics.pdf" }] },
          { name: "Business Economics & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-pyq-business-economics-and-management.pdf" }] }
        ]
      },
      {
        type: "Important Questions",
        subjects: [
          { name: "Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-important-questions-business-communication.pdf" }] },
          { name: "Fundamentals of Accounting", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-important-questions-fundamentals-of-accounting.pdf" }] },
          { name: "Economic and Business Environment", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-important-questions-economic-and-business-environment.pdf" }] },
          { name: "Business Laws & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-important-questions-business-laws-and-management.pdf" }] },
          { name: "Business Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-important-questions-business-mathematics-and-statistics.pdf" }] },
          { name: "Business Economics & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-important-questions-business-economics-and-management.pdf" }] }
        ]
      },
      {
        type: "Notes 🌟",
        subjects: [
          { name: "Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-communication.pdf" }] },
          { name: "Fundamentals of Accounting", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-fundamentals-of-accounting.pdf" }] },
          { name: "Economic and Business Environment", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-economic-and-business-environment.pdf" }] },
          { name: "Business Laws & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-laws-and-management.pdf" }] },
          { name: "Business Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-mathematics-and-statistics.pdf" }] },
          { name: "Business Economics & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-economics-and-management.pdf" }] }
        ]
      },
      {
        type: "Objective booklet",
        subjects: [
          { name: "Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-communication.pdf" }] },
          { name: "Fundamentals of Accounting", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-fundamentals-of-accounting.pdf" }] },
          { name: "Economic and Business Environment", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-economic-and-business-environment.pdf" }] },
          { name: "Business Laws & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-laws-and-management.pdf" }] },
          { name: "Business Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-mathematics-and-statistics.pdf" }] },
          { name: "Business Economics & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-economics-and-management.pdf" }] }
        ]
      },
      {
        type: "Others",
        subjects: [
          { name: "Business Communication", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-communication.pdf" }] },
          { name: "Fundamentals of Accounting", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-fundamentals-of-accounting.pdf" }] },
          { name: "Economic and Business Environment", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-economic-and-business-environment.pdf" }] },
          { name: "Business Laws & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-laws-and-management.pdf" }] },
          { name: "Business Mathematics & Statistics", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-mathematics-and-statistics.pdf" }] },
          { name: "Business Economics & Management", files: [{ label: "2024", file: "assets/resources/cs-cma-foundation-notes-business-economics-and-management.pdf" }] }
        ]
      }
    ]
  }
];
