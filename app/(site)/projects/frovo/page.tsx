import ProjectDisplay from "@/app/components/ProjectSection/ProjectDisplay"
import { frovo } from "@/app/data/project-data"
import { Metadata } from "next"
import { SITE_SLUGS } from "@/config/siteConfig"

export const metadata: Metadata = {
  title: "Jatin Kumar - Projects Frovo Smart Vending",
  description: "Designing and developing the RBAC model and web presence for Frovo, India's leading smart vending startup. And delivering a polished, production-ready platform that effectively communicates the brand to both consumers and corporate partners.",
  keywords: ["Jatin Kumar", "Frovo", "Smart Vending", "Next.js", "Web Design", "UI/UX", "Bangalore", "Startup"],
  alternates: {
    canonical: SITE_SLUGS.projectLinks.frovo,
  },
}

const FrovoPage: React.FC = () => {
  return (
    <>
      <ProjectDisplay projectData={frovo} />
    </>
  )
}

export default FrovoPage