import { StaticImageData } from "next/image"
import { AnalyticCardProps } from "../components/ProjectSection/ResultsSection"
import { RadialProgressRing } from "../components/ProjectSection/RadialProgressRing"
import { LineChart } from "../components/ProjectSection/LineChart"
import { REVIEW_MAP, type ReviewProps } from "./review-data"


export interface ProjectHeroProps {
  title: string | React.ReactNode
  client: string
  year: string
  description: string | React.ReactNode
  categories: string[]
  // link to the client's website
  link: string
}

export type ProjectData = {
  hero: ProjectHeroProps
  beforeAfter?: {
    heroBefore: StaticImageData
    heroBeforeMobile: StaticImageData
    iframe?: string
    heroAfter?: StaticImageData
    beforeAltText: string
    beforeMobileAltText: string
    afterAltText: string
  }
  results: AnalyticCardProps[]
  review?: ReviewProps
  slug: string
}


export const frovo: ProjectData = {
  hero: {
    title: "Building the RBAC model for Frovo - India's Smart Vending Startup",
    client: "Frovo Marketplace Pvt. Ltd.",
    year: "2025",
    description: (
      <>
        Frovo is on a mission to make daily essentials available anytime, anywhere through smart vending machines across Bangalore - open 24/7, cashless, and powered by a mobile app. I designed and built their entire web presence from scratch: a high-converting consumer landing page, a B2B business solutions portal, a careers page, and a full contact system - giving this pre-launch startup a
        <span className="font-semibold">polished, production-ready platform</span> that communicates the brand clearly to both consumers and corporate partners.
      </>
    ),
    categories: ["Next.js", "Web Design", "UI/UX", "RBAC Model", "Web Development"],
    link: "https://adminpanel.frovo.in/login",
  },
  slug: "frovo",
  results: [
    {
      title: "Lighthouse Score",
      description: "Google performance score on launch",
      percentageIncrease: 97,
      chart: <RadialProgressRing percentage={97} />,
      dataSource: "Measured via Google Lighthouse",
    },
    {
      title: "Mobile Score",
      description: "Pixel-perfect across all device sizes",
      percentageIncrease: 100,
      chart: <RadialProgressRing percentage={100} />,
      dataSource: "Tested across 12+ device breakpoints",
    },
    {
      title: "Faster Load",
      description: "Faster than industry average load time",
      percentageIncrease: 60,
      chart: <LineChart />,
      dataSource: "Compared to 3.4s industry benchmark",
    },
  ],
  review: REVIEW_MAP.frovo,
}

export const arrowVision: ProjectData = {
  hero: {
    title: "ArrowVision - Making the Internet Slightly Less Ugly",
    client: "ArrowVision",
    year: "2026",
    description: (
      <>
        As a Founding Member and Full Stack Developer at ArrowVision, I built the entire digital platform for this agency offering design, development, marketing, and brand design services. From a bold dark-mode landing page to a curated work showcase and a 6-step process section, the site positions ArrowVision as a{" "}
        <span className="font-semibold">premium, no-nonsense creative agency</span> that turns ideas into production-ready digital products.
      </>
    ),
    categories: ["Web Development", "App Development","Web Design", "UI/UX", "Brand Design"],
    link: "https://www.arrowvision.in",
  },
  slug: "arrow-vision",
  results: [
    {
      title: "Lighthouse Score",
      description: "Google performance score on launch",
      percentageIncrease: 97,
      chart: <RadialProgressRing percentage={97} />,
      dataSource: "Measured via Google Lighthouse",
    },
    {
      title: "Mobile Score",
      description: "Pixel-perfect across all breakpoints",
      percentageIncrease: 100,
      chart: <RadialProgressRing percentage={100} />,
      dataSource: "Tested across 12+ device sizes",
    },
    {
      title: "Faster Load",
      description: "Faster than industry average load time",
      percentageIncrease: 60,
      chart: <LineChart />,
      dataSource: "Compared to 3.4s industry benchmark",
    },
  ],
}

export const cdr: ProjectData = {
  hero: {
    title: "CDR - Call Data Records Management System",
    client: "Personal Project",
    year: "2025",
    description:
      "A personal side project where I built a full-featured call data records management system using modern web technologies. CDR provides a comprehensive solution for managing and analyzing call data, with features like real-time reporting, customizable dashboards, and seamless integration with existing systems.",
    categories: ["React", "Node.js", "SQL", "TypeScript", "Tailwind CSS","CDR","SDR","Sim Tracking"],
    link: "https://github.com/jatinbishnoi/CDR",
  },
  slug: "cdr",

  results: [
    {
      title: "Efficiency Boost",
      description: "Significant improvement in data processing speed",
      percentageIncrease: 93,
      chart: <RadialProgressRing percentage={93} />,
      dataSource: "Measured via Google Lighthouse",
    },
    {
      title: "Larger Data Handling",
      description: "Successfully manages significantly larger datasets without performance degradation",
      percentageIncrease: 80,
      chart: <RadialProgressRing percentage={80} />,
      dataSource: "Tested across all breakpoints",
    },
    {
      title: "Multiple Data Source Integration",
      description: "Seamless integration with various data sources and formats, providing a unified view of call data records",
      percentageIncrease: 95,
      chart: <RadialProgressRing percentage={95} />,
      dataSource: "Compared to 3.4s industry benchmark",
    },
    {
      title: "User-Friendly Interface",
      description: "Intuitive and user-friendly interface for easy navigation and data analysis",
      percentageIncrease: 90,
      chart: <RadialProgressRing percentage={90} />,
      dataSource: "User feedback and usability testing",
    },
    {
      title: "Live Loading and Real-Time Updates",
      description: "Real-time data updates and smooth loading experiences",
      percentageIncrease: 85,
      chart: <RadialProgressRing percentage={85} />,
      dataSource: "User feedback and usability testing",
    }
  ],
}

export const travel: ProjectData = {
  hero: {
    title: "Hilink - Travel App Frontend",
    client: "Personal Project",
    year: "2025",
    description:
      "A frontend-only build of the Hilink travel and camping app website. Built to practice UI development with React and Tailwind CSS — featuring a hero section, offline maps feature highlights, AR trail guidance, adventure scheduling, camp location cards, social proof stats, and app store CTAs.",
    categories: ["React", "Tailwind CSS", "Frontend", "UI Build"],
    link: "https://travel-app-sandy-one.vercel.app/",
  },
  slug: "travel",
  results: [
    {
      title: "Lighthouse Score",
      description: "Google performance score",
      percentageIncrease: 99,
      chart: <RadialProgressRing percentage={99} />,
      dataSource: "Measured via Google Lighthouse",
    },
    {
      title: "Mobile Score",
      description: "Fully responsive across all devices",
      percentageIncrease: 100,
      chart: <RadialProgressRing percentage={100} />,
      dataSource: "Tested across all breakpoints",
    },
    {
      title: "Faster Load",
      description: "Faster than industry average",
      percentageIncrease: 60,
      chart: <LineChart />,
      dataSource: "Compared to 3.4s industry benchmark",
    },
  ],
}
