export const DOMAIN_URL = "https://www.jatinkumar.online"

export const SITE_CONFIG = {
  title: "Jatin Kumar - Full Stack Developer Portfolio",
  description: "Portfolio of Jatin Kumar, Seattle-based full-stack Developer. Specializing in Next.js, React, TypeScript, and Tailwind CSS.",
  url: DOMAIN_URL ?? "http://localhost:3000",
  siteName: "Jatin Kumar",
  keywords: ["Jatin Kumar","Jatin", "Next.js", "React", "TypeScript", "Full-Stack Developer", "Mumbai"],
  ogImage: "/assets/bg-home-poster-optimized.webp",
  logo: "/yatish-logo.png",
} as const

export const SITE_NAP = {
  name: "Jatin Kumar",
  googleBusinessType: "LocalBusiness" as const,
  contact: "Jatin Kumar",
  contactTitle: "Full Stack Developer",
  email: "jatinkumar160902@gmail.com",
  phone: "+917988270331",
  profiles: {
    linkedIn: "https://www.linkedin.com/in/jatin-kumar29/",
    github: "https://github.com/jatinbishnoi",
    x: "https://x.com/jatinbish",
  } as const,
  logo: "/jatin-logo.png",
  favicon: "/jatin-logo.png",
} as const

export const RESUME_PDF = "/Resume%20(Jatin_Kumar).pdf"

export const SITE_SLUGS = {
  home: "/",
  projects: "/projects",
  contact: "/#contact",
  about: "/#about-jatin-kumar",
  resume: "/resume",
  projectLinks: {
    frovo: "/projects/frovo",
    arrowVision: "/projects/arrow-vision",
    cdr: "/projects/cdr",
    travel: "/projects/travel",
  },
} as const

const flattenSlugs = (obj: Record<string, string | Record<string, string>>): string[] => {
  return Object.values(obj).flatMap((value) => (typeof value === "string" ? [value] : flattenSlugs(value)))
}

export const ALL_PAGES: string[] = Object.values(SITE_SLUGS).flatMap((value) => (typeof value === "string" ? [value] : flattenSlugs(value)))
