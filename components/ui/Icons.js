import {
  SiReact, SiNextdotjs, SiJavascript, SiTypescript, SiHtml5, SiCss, SiTailwindcss,
  SiBootstrap, SiStyledcomponents, SiShadcnui, SiNodedotjs, SiExpress, SiMongodb,
  SiMysql, SiPostgresql, SiGit, SiGithub, SiVercel,
} from "react-icons/si";
import {
  LuLayers, LuMonitor, LuServer, LuShoppingCart, LuDatabase, LuSmartphone, LuWaypoints, LuCode,
} from "react-icons/lu";

/** Technology logos, keyed by the `icon` field in config/skills.js */
export const techIcons = {
  react: SiReact,
  nextjs: SiNextdotjs,
  javascript: SiJavascript,
  typescript: SiTypescript,
  html: SiHtml5,
  css: SiCss,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  styled: SiStyledcomponents,
  shadcn: SiShadcnui,
  node: SiNodedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  git: SiGit,
  github: SiGithub,
  vercel: SiVercel,
};

/** Service icons, keyed by the `icon` field in config/services.js */
export const serviceIcons = {
  layers: LuLayers,
  monitor: LuMonitor,
  server: LuServer,
  cart: LuShoppingCart,
  database: LuDatabase,
  devices: LuSmartphone,
  api: LuWaypoints,
};

export function TechIcon({ name, ...props }) {
  const Icon = techIcons[name] || LuCode;
  return <Icon aria-hidden="true" {...props} />;
}
