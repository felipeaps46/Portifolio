import type { CardType } from "../Types/cardType";
import bbfVideo from '../assets/demos/bbf.mp4'
import gagroVideo from '../assets/demos/gagro.mp4'
import optimaVideo from '../assets/demos/optima.mp4'
import voogleVideo from '../assets/demos/voogle.mp4'
import autocustomsVideo from '../assets/demos/autocustoms.mp4'
import ajuntaVideo from '../assets/demos/ajunta.mp4'
import autocustomsImage from "../assets/capas/autocustoms.webp"
import ajuntaImage from "../assets/capas/ajunta.webp"
import bbfImage from "../assets/capas/bbf.webp"
import gagroImage from "../assets/capas/gagro.webp"
import optimaImage from "../assets/capas/optima.webp"
import portifolioImage from "../assets/capas/portfolio.webp"
import voogleImage from "../assets/capas/voogle.webp"

export const projects: CardType[] = [
  {
    id: "1",
    title: "projects.Voogle.title",
    description: "projects.Voogle.description",
    languages: ["React", "Tailwind", "TypeScript"],
    type: "projects.types.landing",
    status: "projects.status.done",
    image: voogleImage,
    date: '01/05/2023',
    highlight: true,
    video: voogleVideo,
  },
  {
    id: "2",
    title: "projects.AutoCustoms.title",
    description: "projects.AutoCustoms.description",
    languages: ["Next.js", "TypeScript", "Flutter", "Go", "GraphQL", "PostgreSQL", "RabbitMQ", "Python", "Docker", "AWS"],
    type: "projects.types.others",
    status: "projects.status.done",
    highlight: true,
    date: '10/03/2026',
    image: autocustomsImage,
    video: autocustomsVideo
  },
  {
    id: "3",
    title: "projects.Portifolio.title",
    description: "projects.Portifolio.description",
    languages: ["React", "TypeScript", "Vite", "Python", "FastAPI", "LangChain", "Gemini"],
    type: "projects.types.sites",
    status: "projects.status.done",
    image: portifolioImage,
    date: '01/05/2023'
  },
  {
    id: "4",
    title: "projects.G-agro.title",
    description: "projects.G-agro.description",
    languages: ["React", "JavaScript", "Java", "SpringBoot", "PostgreSQL"],
    type: "projects.types.sites",
    status: "projects.status.done",
    image: gagroImage,
    date: '01/05/2023',
    video: gagroVideo
  },
  {
    id: "5",
    title: "projects.BasicoBemFeito.title",
    description: "projects.BasicoBemFeito.description",
    languages: ["HTML5", "CSS3", "JavaScript"],
    type: "projects.types.sites",
    status: "projects.status.done",
    image: bbfImage,
    date: '01/05/2023',
    video: bbfVideo
  },
  {
    id: "6",
    title: "projects.Optima.title",
    description: "projects.Optima.description",
    languages: ["Next.Js", "SCSS", "TypeScript", "Node.js", "Express.js", "Prisma", "PostgreSQL"],
    type: "projects.types.sites",
    status: "projects.status.done",
    image: optimaImage,
    date: '01/05/2023',
    video: optimaVideo
  },
  {
    id: "7",
    title: "projects.Ajunta.title",
    description: "projects.Ajunta.description",
    languages: ["Next.js", "TypeScript", "Tailwind", "Go", "GraphQL", "PostgreSQL", "RabbitMQ", "Python", "FastAPI", "Docker", "AWS"],
    type: "projects.types.sites",
    status: "projects.status.done",
    image: ajuntaImage,
    video: ajuntaVideo,
    date: '22/08/2025',
    highlight: true
  },

];