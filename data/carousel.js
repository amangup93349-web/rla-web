// ============================================
// HERO CAROUSEL — the auto-changing photo strip
// inside the "What We Offer" card on the home page.
// Changes photo automatically every 5 seconds.
//
// How to add your photos:
// 1. Drop 8-10 image files into assets/hero-carousel/
// 2. List their filenames below, in the order you
//    want them to appear.
// ============================================

const CAROUSEL_DATA = {
  intervalSeconds: 5,

  // Text shown above the video/photos in the hero card. Edit here.
  heroText: [
    "Rankers & Learners Academy is a coaching institute in Mira Road built on one simple idea — learn from professionals, not just professors. Founded by a CA Finalist and a Chartered Accountant, we train students for Std. IX & X, FYJC/SYJC Commerce, and CA/CS/CMA Foundation, with small batches, weekly tests, and faculty who've actually worked in the field they teach."
  ],

  images: [
    { src: "assets/hero-carousel/intro.mp4", caption: "Academy Intro", type: "video", poster: "assets/intro-poster.jpg" },
   // { src: "assets/hero-carousel/bab.jpeg", caption: "Hii, My Name is Luffy" },
   // { src: "assets/hero-carousel/end.png", caption: "Hii, My Name is Asta" },
    ]
};