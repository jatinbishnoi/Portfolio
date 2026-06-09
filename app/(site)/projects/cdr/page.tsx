import ProjectDisplay from "@/app/components/ProjectSection/ProjectDisplay"
import { cdr } from "@/app/data/project-data"
import { Metadata } from "next"
import { SITE_SLUGS } from "@/config/siteConfig"

export const metadata: Metadata = {
  title: "Jatin Kumar - Projects Call Data Records Management System",
  description: "A comprehensive call data records management system built with modern web technologies.",
  keywords: ["Jatin Kumar", "CDR", "SDR", "SQL","Nodejs","Sim Tracking", "React", "TypeScript", "Tailwind CSS"],
  alternates: {
    canonical: SITE_SLUGS.projectLinks.cdr,
  },
}

const CdrPage: React.FC = () => {
  return (
    <>
      <ProjectDisplay projectData={cdr} />
    </>
  )
}

export default CdrPage