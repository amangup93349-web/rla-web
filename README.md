# Rankers & Learners Academy — Website

## Folder Guide — kya kahan edit karein

| Folder / File | Kya change hota hai |
|---|---|
| `data/courses.js` | Courses offered + "Why Us" list |
| `data/founders.js` | Founders (name, photo, points, quote, bio) |
| `data/testimonials.js` | "What Students Say" > Testimonials (name, detail, text, optional photo) |
| `data/results.js` | "What Students Say" > Results (name, detail, optional image) |
| `data/ceo.js` | CEO (same fields as founders, shown below Founders) |
| `data/mentors.js` | Mentors list (name, optional photo, lines) |
| `data/faculty.js` | Faculty list |
| `data/fees.js` | All fee tables (Commerce, Foundation, School) |
| `data/blog.js` | Blog posts |
| `data/updates.js` | Dated updates and their standards |
| `data/resources.js` | Standards, resource types, subjects, labels, and PDF paths |
| `assets/resources/` | Put your resource PDFs here, then add their paths in `data/resources.js` |
| `data/branches.js` | Branch addresses + phone/email/Instagram |
| `data/gallery.js` | Gallery captions/photos |
| `css/style.css` | Colors, fonts, spacing, glass effect, layout |
| `js/main.js` | Admission form behaviour |
| `js/render.js` | Builds the page from the data files above (resource display is data-driven) |
| `index.html` | Page structure/sections — rarely needs editing now |
| `assets/logo/logo.png` | Site logo — used in the navbar, hero fallback, and footer |
| `assets/team/` | Founder photos |
| `assets/mentors/` | Mentor photos (optional — mentors can also have no photo) |
| `blog.html` | The Blogs & Updates page, with tabs and standard filter |
| `assets/hero-carousel/` | Auto-changing photo strip on the home page (add 8-10 photos here) |
| `data/carousel.js` | List of which photos to show in the hero carousel, and how often it changes |
| `assets/gallery/` | Drop real gallery photos here, then reference them in `data/gallery.js` |

| `google-apps-script/Code.gs` | Code to paste into Google Apps Script so the Admission Form saves to a Google Sheet |
| `google-apps-script/Code.gs` | Code to paste into Google Apps Script so the Admission Form saves to a Google Sheet |

### Mentor hint message and time

The small message beside **Mentors** appears when that section scrolls into view, then hides automatically. To change its wording or display time, open `js/render.js` and edit `MENTOR_HINT_TEXT` or `MENTOR_HINT_DURATION_MS` near the mobile-menu code. The time is in milliseconds: `5000` = 5 seconds, `6000` = 6 seconds. The bubble adjusts to fit the message.

## How to test locally

Because the page loads `data/*.js` files, some browsers block this if you just
double-click `index.html` (file:// restrictions). Easiest fix:

1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → "Open with Live Server"
3. It opens in your browser at `http://localhost:...` and everything works

## How to add a new founder (example)

Open `data/founders.js`, copy one `{ ... }` block, paste it, add a comma
between the two blocks, and edit the text + photo path. Put the photo file in
`assets/team/` first.

## How to add gallery photos (with click-to-open lightbox)

Each tile in `data/gallery.js` can hold several photos. Clicking the tile on
the site opens a full-screen lightbox with next/prev arrows through all of
that tile's photos.

1. Put the image file(s) in `assets/gallery/`
2. In `data/gallery.js`, find that tile's entry and list the files under `images`:
   ```
   { caption: "Classroom Session", images: [
       "assets/gallery/classroom1.jpg",
       "assets/gallery/classroom2.jpg"
   ] }
   ```
3. A tile with an empty `images: []` just stays a plain placeholder (not clickable) until you add photos.

## "View on Map" button on each branch

Each branch in `data/branches.js` has a `mapLink`. Right now it's a Google Maps
search link built from the address. For the exact pin instead of a text
search: open Google Maps, find the branch, click "Share" → "Copy link", and
paste that link in as the `mapLink` value.

## Icons (phone, email, Instagram, map pin)

These are built directly into `js/render.js` as small vector icons (no image
files to manage) — they automatically match the site's colors. If you'd
rather use your own icon images instead, put them in `assets/icons/` and
replace the matching `ICONS.xxx` line in `js/render.js` with an `<img>` tag.

## Hero carousel (auto-changing photos, every 5 seconds)

The card on the home page next to "Learn from Professionals..." can show a
rotating photo strip instead of the logo.

1. Add 8-10 photos to `assets/hero-carousel/`
2. Open `data/carousel.js` and list them, e.g.:
   ```
   images: [
     "assets/hero-carousel/photo1.jpg",
     "assets/hero-carousel/photo2.jpg",
     "assets/hero-carousel/photo3.jpg"
   ]
   ```
3. Change `intervalSeconds: 5` in that same file if you want it faster/slower.
4. If `images` is left empty, the card just shows the logo like before.

## Connecting the Admission Form to Google Sheets

This makes every form submission land as a new row in a Google Sheet you own.
One-time setup (about 5 minutes):

1. **Create a Google Sheet** — go to sheets.google.com, create a new blank sheet.
   Name it something like "Admissions".
2. In that sheet, go to **Extensions → Apps Script**. A code editor opens.
3. Delete anything in the editor, and paste in the entire contents of
   `google-apps-script/Code.gs` (from this project) instead.
4. Click **Save** (the disk icon), then **Deploy → New deployment**.
5. Click the gear icon next to "Select type" → choose **Web app**.
6. Set:
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Click **Deploy**. Google will ask you to authorize — click through
   (you'll see an "unsafe" warning since it's your own unpublished script;
   click "Advanced" → "Go to project (unsafe)" → Allow). This is expected
   for personal scripts and is safe since you wrote/pasted the code yourself.
8. Copy the **Web app URL** it gives you (ends in `/exec`).
9. Open `js/main.js` in this project, find this line near the top:
   ```
   const GOOGLE_SCRIPT_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE";
   ```
   and replace the text inside the quotes with the URL you copied.
10. Save, re-upload/redeploy your site. Test the form — a new row should
    appear in your Google Sheet within a few seconds.

**Note:** if you ever change the form's questions, update `Code.gs` to match
(the column names in `sheet.appendRow([...])`) and redeploy the Apps Script
(Deploy → Manage deployments → Edit → New version).

## Mentors section

Works exactly like Faculty, but each mentor can optionally have a photo.

1. Open `data/mentors.js`
2. Copy one `{...}` block to add a new mentor, or delete one to remove
3. To add a photo: drop the image in `assets/mentors/` and set `photo: "assets/mentors/yourfile.jpg"`
4. To leave a mentor without a photo, just set `photo: ""`

## Blogs & Updates

The homepage shows three posts at a time. Blogs and updates are mixed in the
same carousel, which moves one card to the left every 10 seconds. Click
**View All** to open `blog.html`. That page starts on **Blogs**; choose
**Updates** to see notices. The same **Filter** is available on both tabs and
shows posts for the selected standard. The homepage carousel combines `data/blog.js` and `data/updates.js`; the archive reads the same two files.

### Add or change a blog

1. Open `data/blog.js` in your editor.
2. Copy one complete blog object (from its opening `{` to its closing `}`).
3. Paste it before the final `];` at the bottom of the file. Put a comma after
   the previous object, then change the copied text.
4. Keep `type: "blog"`. Change `tag` (the small category label), `title`,
   `excerpt` (the short card text), and `content` (the full popup text).
5. Give the post a `homeOrder` number so it sits in the right place in the mixed homepage carousel. Use the next unused number.
6. Add `standards` so the post appears under the right filter. If you leave it
   out, it defaults to **All**. Use
   `standards: ["All Students"]` for everyone, or list groups such as
   `standards: ["FYJC", "SYJC"]`.

```js
{
  homeOrder: 9,
  type: "blog",
  standards: ["All Students"],
  tag: "Study Tips",
  title: "Your blog title",
  excerpt: "A short line shown on the card.",
  content: `Write the full blog here.`
}
```

### Add a PDF to a blog or update

Put the PDF inside the project, for example `assets/updates/timetable.pdf` or
`assets/blogs/article.pdf` (create the folder if it is not there yet).
PDF-only posts open the PDF when **View PDF** is clicked. To show text and a PDF
in the same popup, use content blocks in the order you want them to appear:

```js
content: [
  { type: "text", text: "The new timetable starts next week." },
  { type: "pdf", file: "assets/updates/timetable.pdf", label: "View PDF" },
  { type: "text", text: "Please check your class and batch timing." }
]
```

For a PDF-only post, use just the PDF block:

```js
content: [
  { type: "pdf", file: "assets/updates/timetable.pdf", label: "View PDF" }
]
```

Keep the `excerpt` as the short description shown on the card. The PDF path is
relative to the project folder; no web URL is needed. The same format works
for blogs in `data/blog.js` and updates in `data/updates.js`. The button says
**View PDF** without an arrow. On phones, the PDF-only card button stays only
as wide as its text.

### Add or change an update

1. Open `data/updates.js`.
2. Copy one complete update object and paste it before the final `];`.
3. Keep `type: "update"`, write its date as `YYYY-MM-DD` (year-month-day), and
put the standards in `standards`. For example, 28 November 2026 is
`"2026-11-28"`. The filter options are made automatically from the standards
used by your blog and update entries; you do not have to edit the filter code.

```js
{
  homeOrder: 9,
  type: "update",
  date: "2026-11-28",
  standards: ["Std IX", "Std X"],
  tag: "Announcement",
  title: "Your update title",
  excerpt: "A short line shown on the card.",
  content: `Write the full update here.`
}
```

Use `standards: ["All Students"]` for an update meant for everyone. If one
update applies to more than one group, add every group in the array, for
example `["FYJC", "SYJC"]`. Use the same spelling wherever a standard is
mentioned; each unique name becomes one filter option. To remove a post,
delete its whole object from the list. The entries already in the file are
examples—replace their sample update titles and dates before publishing.
The homepage carousel mixes the two files using `homeOrder`. Give each new
item the next number; it does not affect the Updates page order. The Updates
page always sorts newest dates first. Update cards show a **New** badge for 15
days from the date in `date`.

### Show the result count again

The result-count HTML is temporarily commented out in `blog.html`, and its
JavaScript update is commented out in `js/render.js`. To restore it, remove the
HTML comment markers around the `blog-result-count` paragraph and remove `//`
from the `resultCount.textContent` line in `render.js`.

## Free Resources

The homepage shows every standard card from `data/resources.js`; there is no
three-card limit. Click anywhere on a standard card to open its resource types.
Choosing a type opens its subjects inside the same popup. The **Back** button
moves to the previous level. Choose a subject or chapter/file label to open
the PDF directly in a new tab; use the browser's PDF controls to download it.
Empty lists show **Coming soon**. No sample PDFs are included; add your own files.

### Add another standard

Open `data/resources.js`, copy one standard object in `RESOURCES_DATA`, and
change its `standard`, `description`, and `resources` fields. The homepage
creates a card for every object automatically, so adding a standard does not
require changing HTML, CSS, or JavaScript.

### Add a subject and its PDF files

1. Open `data/resources.js` and find the standard you want, for example
   `standard: "Std IX"`.
2. Under that standard, find the matching resource type, such as `PYQ`.
   Subjects are listed there as simple names. Add a subject name to the list.
3. To add its PDF, replace that name with an object containing `name` and
   `files`. For example, the `PYQ` entry can look like this:

```js
{
  PYQ: [
    {
      name: "Mathematics",
      files: [{
        label: "2024",
        file: "assets/resources/std-ix/maths-pyq-2024.pdf"
      }]
    },
    "English"
  ]
}
```

4. Put the PDF in `assets/resources/std-ix/`. The file name and `file` path
   must match exactly, including capital letters.

To add another subject with no PDF yet, add its name as a string inside that
resource type's list. The page will show it with **Coming soon**.

`label` is the choice shown to students. It can be a year (`"2024"`) or a
chapter name (`"Chapter 1 - Introduction"`). One file opens its PDF directly.
To let students choose a year or chapter first, add more entries to the same
subject's `files` list:

```js
files: [
  { label: "2024", file: "assets/resources/std-ix/maths-pyq-2024.pdf" },
  { label: "2023", file: "assets/resources/std-ix/maths-pyq-2023.pdf" }
]
```

For chapter files, use chapter names instead:

```js
files: [
  { label: "Chapter 1 - Introduction", file: "assets/resources/std-ix/maths-chapter-1.pdf" },
  { label: "Chapter 2 - Algebra", file: "assets/resources/std-ix/maths-chapter-2.pdf" }
]
```

The same steps work for Textbook, PYQ, Important Questions, or Notes. Subject
names are prefilled for all six standards; remove any that your classes do not
offer, or add your exact language/options. You do not need to edit HTML, CSS,
or JavaScript to add standards, subjects, years, chapters, or PDFs.

### Add an optional Part or any extra folder step

Use this when one subject needs another level, such as **Subject → Part → Year → PDF**. In `data/resources.js`, give the subject an `items` list. Each named folder gets its own `items` list; keep nesting it for as many levels as you need. A PDF entry has `label` and `file` and opens directly when clicked.

```js
{
  name: "Mathematics",
  items: [
    {
      name: "Part 1 (Algebra)",
      items: [
        { label: "2026", file: "assets/resources/STD X/PYQ/2026/Mathematics 1.pdf" },
        { label: "2025", file: "assets/resources/STD X/PYQ/2025/Mathematics 1.pdf" }
      ]
    },
    {
      name: "Part 2 (Geometry)",
      items: [
        { label: "2026", file: "assets/resources/STD X/PYQ/2026/Mathematics 2.pdf" }
      ]
    }
  ]
}
```

To add another level, place a named folder inside `items` and give that folder its own `items` list. For example, Part → Paper → Year → PDF. Subjects without `items` keep the current behavior: one PDF opens directly, and multiple PDFs show their year/chapter choices. The existing `parts: [...]` format is also supported.

The same round **X** close button is used by the gallery, mentor, blog, and
resource popups. To restyle all of them together, edit `.lightbox-close` in
`css/style.css`. No sample PDFs are included in this project.

## Branch icons

The "Main Branch" card automatically gets a slightly different icon (a small
building/home icon) than "First Branch" and "Second Branch" (which get a
location pin) — this is based on matching the exact text "Main Branch" in
`data/branches.js`. If you rename that branch, update the check in
`js/render.js` (search for `"Main Branch"`) to match your new name.

## Notes on fixes made in this update

While going through the uploaded project, a few things were fixed:
- The logo file was named `Logo.png` but the code referenced `logo.png` —
  this works on some computers but breaks on real hosting (which is
  case-sensitive). Renamed the file to `logo.png` to match.
- Prof. Raj Bisht and CA Ashish Medicala's photos were swapped in
  `data/founders.js` — fixed.
- The `<p id="formNote">` element had been deleted from the Admission Form,
  which would have silently broken the entire form (no success/error message,
  and depending on the browser, submissions may not have worked at all).
  Restored it.
- `google-apps-script/Code.gs` didn't have a column for the new "Branch"
  field — added it, so branch selections now save to the Sheet too.
- One Celebration gallery photo (`Celebration1.jpg`) had been accidentally
  commented out — restored it.
