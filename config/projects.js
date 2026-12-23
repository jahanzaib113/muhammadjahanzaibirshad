/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS — the four websites shown in the gallery.
 * ─────────────────────────────────────────────────────────────
 *
 *  To REORDER: move the entries up or down in this list.
 *  To RENAME:  change `name`.
 *  To RE-CATEGORISE: change `category` (Frontend, Backend, Full Stack, E-commerce …).
 *  To REPLACE A SCREENSHOT: put the new image in /public/images/projects/
 *              (WebP, PNG or JPG; a full-page desktop screenshot around
 *              1366 px wide works well) and update `image`, `width`, `height`.
 *              `width`/`height` are the image's real pixel size: they keep
 *              the proportions correct and prevent layout shift.
 *
 *  NAMES / CATEGORIES: chosen from what each screenshot shows. Change freely.
 *  Screenshots were cleaned: "Activate Windows" watermark and browser
 *  scrollbars cropped off, and a student's name/photo/roll number blurred
 *  in the Student Portal image.
 *
 *  `slug` is used as the key for likes. If you change a slug, likes saved
 *  under the old slug in visitors' browsers no longer apply.
 *
 *  liveUrl / githubUrl: shown as small buttons on the card and in the
 *  preview. Leave "" to hide a button.
 */

export const projects = [
  {
    slug: "maintainiq",
    name: "MaintainIQ Maintenance Dashboard",
    category: "Frontend",
    liveUrl: "https://animated-bavarois-187fbe.netlify.app/",
    githubUrl: "https://github.com/jahanzaib113/Hackathon",
    image: "/images/projects/maintainiq.webp",
    width: 1362,
    height: 525,
  },
  {
    slug: "student-portal",
    name: "SMIT Multi-Portal",
    category: "Frontend",
    liveUrl: "https://tubular-tiramisu-059c65.netlify.app/",
    githubUrl: "", // add the repo link once the src folder is on GitHub
    image: "/images/projects/student-portal.webp",
    width: 1366,
    height: 526,
  },
  {
    slug: "shopco",
    name: "Shop.co Fashion Store",
    category: "E-commerce",
    liveUrl: "https://shimmering-peony-1210d3.netlify.app/",
    githubUrl: "https://github.com/jahanzaib113/react-website",
    image: "/images/projects/shopco.webp",
    width: 1352,
    height: 520,
  },
  {
    slug: "amazon-clone",
    name: "Amazon Clone",
    category: "E-commerce",
    liveUrl: "https://wonderful-kataifi-7ccf97.netlify.app/",
    githubUrl: "", // GitHub disabled the old repo (trademark); add a new link if re-uploaded
    image: "/images/projects/amazon-clone.webp",
    width: 1352,
    height: 536,
  },
];
