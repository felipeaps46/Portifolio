import { projects } from "../data/projects";
import profile from "../assets/fotos/profile.jpeg";
import voogleImage from "../assets/capas/voogle.webp";
import voogleFlow from "../assets/capas/voogle-fluxo.mp4";
import vooglePoster from "../assets/capas/voogle-poster.webp";
import award1 from "../assets/fotos/award-1.jpg";
import award2 from "../assets/fotos/award-2.jpg";
import award3 from "../assets/fotos/award-3.jpg";

export { profile, award1, award2, award3 };

const GH = "https://github.com/felipeaps46/";

// Ordem em que os projetos aparecem, a chave de cada um em site.projects.items,
// o texto da barra de endereço da capa e o repositório.
// `flow`: gravação de um fluxo no app, tocada no hover da capa no lugar da rolagem.
// `still`: capa de uma tela só, que não rola no hover.
const ORDER: { id: string; key: string; address: string; repo?: string; flow?: { video: string; poster: string }; still?: boolean }[] = [
  { id: "2", key: "autocustoms", address: "autocustoms", repo: `${GH}AutoCustoms` },
  { id: "7", key: "ajunta", address: "ajunta/login", repo: `${GH}Ajunta` },
  { id: "1", key: "voogle", address: "voogle", repo: "https://github.com/ProjetoVoogle/Voogle", flow: { video: voogleFlow, poster: vooglePoster } },
  { id: "3", key: "portfolio", address: "felipe/portfolio", repo: `${GH}Portifolio` },
  { id: "4", key: "gagro", address: "g-agro/painel-controle", still: true, repo: `${GH}pmg-es-2024-2-ti2-3687100-g-agro` },
  { id: "6", key: "optima", address: "optima/home", repo: `${GH}pmg-es-2025-1-ti3-9577100-optima` },
  { id: "5", key: "bbf", address: "basicobemfeito", still: true, repo: `${GH}BasicoBemFeito` },
];

export type SiteProject = {
  id: string;
  n: string;
  key: string;
  titleKey: string;
  stack: string[];
  done: boolean;
  image?: string;
  address: string;
  flow?: { video: string; poster: string };
  still?: boolean;
  video?: string;
  siteLink?: string;
  gitHubLink?: string;
};

export const SITE_PROJECTS: SiteProject[] = ORDER.flatMap(({ id, key, address, repo, flow, still }, i) => {
  const p = projects.find((x) => x.id === id);
  if (!p) return [];
  return [
    {
      id,
      n: String(i + 1).padStart(2, "0"),
      key,
      titleKey: p.title,
      stack: p.languages,
      done: p.status === "projects.status.done",
      image: p.image,
      address,
      flow,
      still,
      video: p.video,
      siteLink: p.siteLink,
      gitHubLink: repo ?? p.gitHubLink,
    },
  ];
});

export type Experience = {
  key: "vtreal" | "voogle" | "awards" | "degree" | "school";
  photo?: string;
  /** object-position da foto (ex.: capturas de página inteira mostram o topo). */
  pos?: string;
  gray?: boolean;
  /** Caminho de um logo oficial; sem ele, o cartão mostra o nome em texto. */
  logo?: string;
  list: boolean;
  cta?: string;
};

export const EXPERIENCES: Experience[] = [
  { key: "vtreal", photo: profile, gray: true, list: true },
  { key: "voogle", photo: voogleImage, pos: "50% 0%", list: false, cta: "#projetos" },
  { key: "awards", photo: award1, list: true, cta: "#/arquivo" },
  { key: "degree", photo: award2, list: false },
  { key: "school", list: false, cta: "#contato" },
];

/** Certificados e papers da página Arquivo. Enquanto vazios, a página mostra "em breve". */
export const CERTIFICATES: { name: string; org: string; year: string; href: string }[] = [];
export const PAPERS: { title: string; venue: string; year: string; href: string }[] = [];

export const STACK_MAIN = "JS · TS · Java · Go · PHP";
export const STACK_MORE = "React · React Native · Expo · Flutter · Node.js · Prisma · Tailwind · Docker · GraphQL · SQL · Git";
