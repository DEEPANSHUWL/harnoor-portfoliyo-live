// Every video below comes from Harnoor's Google Drive folder.
// `id` is the Google Drive file id. Titles were written from the
// folder + file names; edit `title` / `note` freely.

export type Category =
  | "Brand Ads"
  | "Events"
  | "Sports"
  | "Cinematic"
  | "Music & Film"
  | "Behind the Edit";

export type Work = {
  id: string;
  title: string;
  category: Category;
  note: string;
  folder: string;
  file: string;
  ratio: "9:16" | "16:9" | "3:4";
  date: string;
  featured?: boolean;
};

export const categories: Category[] = [
  "Brand Ads",
  "Events",
  "Sports",
  "Cinematic",
  "Music & Film",
  "Behind the Edit",
];

export const works: Work[] = [
  // ── Boot by Warraich ──
  {
    id: "1Yc2bZtzRsXb_BxbtY4V3K_rKFQbf0R9M",
    title: "Boot by Warraich — Part 1",
    category: "Brand Ads",
    note: "Boot by Warraich, part 1.",
    folder: "Boot_by_Warraich",
    file: "Part 1",
    ratio: "9:16",
    date: "Dec 2026",
    featured: true,
  },
  {
    id: "1IZjfBxzwHt9Wz_tXX1kUlPN2-luTbAkl",
    title: "Boot by Warraich — Part 2",
    category: "Brand Ads",
    note: "Boot by Warraich, part 2.",
    folder: "Boot_by_Warraich",
    file: "Part 2",
    ratio: "9:16",
    date: "Dec 2026",
  },

  // ── Advertisments ──
  {
    id: "19CjhbmBWBZKM6XhVxY71GAITlPu26UEl",
    title: "Café Ad",
    category: "Brand Ads",
    note: "Promotional reel for a café, built around a vintage newspaper reveal.",
    folder: "Advertisments",
    file: "Cafe_ad.mp4",
    ratio: "9:16",
    date: "Oct 2026",
    featured: true,
  },
  {
    id: "1sUxfoJzU7FLDDjbJmhENwg5Pcg6OFXFk",
    title: "Laptop Ad",
    category: "Brand Ads",
    note: "Fast-paced product ad with motion-blur transitions.",
    folder: "Advertisments",
    file: "Laptop_ad.mp4",
    ratio: "9:16",
    date: "Oct 2026",
  },
  {
    id: "12So7clX9PyPs4dGNhhOKmMgrJV3YLtuN",
    title: "Birthday Party",
    category: "Events",
    note: "Celebration coverage — guests, décor and the moments in between.",
    folder: "Advertisments",
    file: "Birthday party",
    ratio: "9:16",
    date: "Oct 2026",
  },

  // ── Herbalife ──
  {
    id: "1-NSZg5jCUTfyZb7jlCDNyf1PuK-0LCY5",
    title: "Herbalife — President Team",
    category: "Events",
    note: "Event film for Herbalife's President Team recognition.",
    folder: "Herbalife",
    file: "President team",
    ratio: "9:16",
    date: "Nov 2026",
    featured: true,
  },
  {
    id: "1bpuEZsrbH1i2_L2Qo_f74IJjlQNXTqUZ",
    title: "Herbalife — Get Team",
    category: "Events",
    note: "Event coverage for Herbalife's Get Team.",
    folder: "Herbalife",
    file: "Get team",
    ratio: "9:16",
    date: "Nov 2026",
  },
  {
    id: "172DepHbjh2PSWIw6-dP9Kjmi8knpWjVw",
    title: "Herbalife — Anchor's Video",
    category: "Events",
    note: "Anchor feature edit for a Herbalife event.",
    folder: "Herbalife",
    file: "Anchor's video",
    ratio: "9:16",
    date: "Nov 2026",
  },

  // ── Sports ──
  {
    id: "1ZiSqt0H-2EVN29eVN11twtPq-amcSjtI",
    title: "Football — Japjeet",
    category: "Sports",
    note: "Player edit with a stylised halftone look.",
    folder: "Project football",
    file: "Football_japjeet.mp4",
    ratio: "9:16",
    date: "Oct 2026",
    featured: true,
  },
  {
    id: "1FDVA7IUP3aJCckyVkvPU1jDn0iI7B2Em",
    title: "Race",
    category: "Sports",
    note: "Speed-driven edit cut to the beat.",
    folder: "Projects self",
    file: "Race.mp4",
    ratio: "9:16",
    date: "Oct 2026",
  },
  {
    id: "1UvV5OWyS92cdJlJW5NZyWQIPZFxyJsiL",
    title: "Gym",
    category: "Sports",
    note: "Training reel with a bold title open.",
    folder: "Projects self",
    file: "Gym.mp4",
    ratio: "9:16",
    date: "Oct 2026",
  },

  // ── Cinematic / personal ──
  {
    id: "15UHTyp00xtIzOuPD50XI4Tad8jMhor5w",
    title: "Bolero",
    category: "Cinematic",
    note: "Black-and-white street piece built around a Mahindra Bolero.",
    folder: "Projects self",
    file: "Bolero.mp4",
    ratio: "3:4",
    date: "Oct 2026",
    featured: true,
  },
  {
    id: "1UxzhaMwwH4wP6SfG9UW9JYYCyIiZH_eJ",
    title: "Arches",
    category: "Cinematic",
    note: "A walk through heritage archways — symmetry and warm light.",
    folder: "Projects self",
    file: "lv_0_20260912145203.mp4",
    ratio: "9:16",
    date: "Sep 2026",
    featured: true,
  },
  {
    id: "10_YhJAoeDmRcFzbjLsnodd4FffycRqkS",
    title: "Among the Trees",
    category: "Cinematic",
    note: "Quiet portrait reel shot in the woods.",
    folder: "Projects self",
    file: "VN20250312_234944.mp4",
    ratio: "9:16",
    date: "Mar 2025",
  },
  {
    id: "1F8fHvyWPgyqToZ92-PEEHK9AAjkX471x",
    title: "Riverside Dusk",
    category: "Cinematic",
    note: "Golden-hour landscape reel by the water.",
    folder: "Projects self",
    file: "lv_0_20250609132700.mp4",
    ratio: "9:16",
    date: "Jun 2025",
  },
  {
    id: "1p75wX3e-tz4jqC9F4PKmrmglvhZfkJAx",
    title: "Auditorium",
    category: "Events",
    note: "On-stage event moments, captured from the crowd.",
    folder: "Projects self",
    file: "lv_0_20250820235623.mp4",
    ratio: "9:16",
    date: "Aug 2025",
  },
  {
    id: "11jTQXMwE3Ke8Hvj0tV7NyYSOww0NBZNN",
    title: "Click",
    category: "Cinematic",
    note: "Widescreen short with a minimal, moody open.",
    folder: "Projects self",
    file: "click.mp4",
    ratio: "16:9",
    date: "Oct 2026",
  },
  {
    id: "1kUHgL8JIS7G24JKw_rJGFWPIlMJh5KSN",
    title: "Title Track",
    category: "Music & Film",
    note: "Music-led edit with on-screen track titling.",
    folder: "Projects self",
    file: "ok.mp4",
    ratio: "9:16",
    date: "Oct 2026",
  },

  // ── Film / music ──
  {
    id: "1g5nKfVd0JshWRpdw2uwVAzeEGXPjynKY",
    title: "Genz BABA!",
    category: "Music & Film",
    note: "Short film in widescreen.",
    folder: "film",
    file: "Genz BABA! 1s.mov",
    ratio: "16:9",
    date: "Oct 2026",
    featured: true,
  },
  {
    id: "10oc9-egbB4wTkSwhEZmuOW9I06l3od7I",
    title: "Lyrical Video",
    category: "Music & Film",
    note: "Lyric video with kinetic black-and-white typography.",
    folder: "lyrical video",
    file: "lv_0_20260702233342.mp4",
    ratio: "9:16",
    date: "Jul 2026",
  },
  {
    id: "1FrgoUH-HL6XwX_zpZNYV7hpjWmtHK0Wn",
    title: "Stock Market Reel",
    category: "Behind the Edit",
    note: "Informational content reel on the stock market.",
    folder: "Stock market",
    file: "VN20241221_231013.mp4",
    ratio: "9:16",
    date: "Dec 2024",
  },
  {
    id: "12TD0qziu1JM_KvnoOEJJlT0uDqR65MUd",
    title: "On the Timeline",
    category: "Behind the Edit",
    note: "Behind the scenes — cutting a project on the editing timeline.",
    folder: "R_extra clips",
    file: "WA_1774079411977.mp4",
    ratio: "9:16",
    date: "Oct 2026",
  },
];

export const thumb = (id: string, w = 800) =>
  `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
export const preview = (id: string) =>
  `https://drive.google.com/file/d/${id}/preview`;
export const view = (id: string) =>
  `https://drive.google.com/file/d/${id}/view`;