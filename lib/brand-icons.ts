/**
 * lib/brand-icons.ts
 * Real product marks for the tools named on the site, from the simple-icons set.
 * Import this from Server Components only: the SVG paths then stay out of the
 * client bundle.
 */
import {
  siBoost,
  siCaddy,
  siCplusplus,
  siDeepgram,
  siDocker,
  siExpress,
  siFastapi,
  siGit,
  siGithub,
  siGithubactions,
  siGooglecloud,
  siGooglecolab,
  siGooglegemini,
  siHuggingface,
  siJavascript,
  siK6,
  siLangchain,
  siLanggraph,
  siLinux,
  siMaplibre,
  siMdx,
  siMedusa,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siNumpy,
  siOpenapiinitiative,
  siPandas,
  siPosthog,
  siPostgresql,
  siPrisma,
  siPydantic,
  siPytest,
  siPython,
  siReact,
  siRedis,
  siScikitlearn,
  siScipy,
  siSqlalchemy,
  siSqlite,
  siStripe,
  siSupabase,
  siSwagger,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siVitest,
  siWebrtc,
  siWhatsapp,
  siZod,
  type SimpleIcon,
} from "simple-icons";

export interface BrandIcon {
  title: string;
  path: string;
  /** The brand colour, lifted to near-white when it would vanish on the dark ground. */
  color: string;
}

const ICONS: Record<string, SimpleIcon> = {
  "boost": siBoost,
  "caddy": siCaddy,
  "c++": siCplusplus,
  "deepgram": siDeepgram,
  "docker": siDocker,
  "docker compose": siDocker,
  "express": siExpress,
  "fastapi": siFastapi,
  "git": siGit,
  "github": siGithub,
  "github actions": siGithubactions,
  "google cloud": siGooglecloud,
  "google colab": siGooglecolab,
  "gemini": siGooglegemini,
  "medgemma": siHuggingface,
  "hugging face": siHuggingface,
  "javascript": siJavascript,
  "k6": siK6,
  "langchain": siLangchain,
  "langgraph": siLanggraph,
  "linux": siLinux,
  "maplibre": siMaplibre,
  "mdx": siMdx,
  "medusa": siMedusa,
  "next.js": siNextdotjs,
  "nginx": siNginx,
  "node.js": siNodedotjs,
  "numpy": siNumpy,
  "openapi": siOpenapiinitiative,
  "pandas": siPandas,
  "posthog": siPosthog,
  "postgresql": siPostgresql,
  "prisma": siPrisma,
  "pydantic": siPydantic,
  "pytest": siPytest,
  "python": siPython,
  "react": siReact,
  "redis": siRedis,
  "scikit-learn": siScikitlearn,
  "scipy": siScipy,
  "sqlalchemy": siSqlalchemy,
  "sqlite": siSqlite,
  "stripe": siStripe,
  "supabase": siSupabase,
  "swagger": siSwagger,
  "tailwind css": siTailwindcss,
  "typescript": siTypescript,
  "vercel": siVercel,
  "vite": siVite,
  "vitest": siVitest,
  "webrtc": siWebrtc,
  "whatsapp": siWhatsapp,
  "zod": siZod,
};

/** Relative luminance of a 6-digit hex colour. */
function luminance(hex: string): number {
  const channel = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
}

/** Looks a tool up by the name used in copy. Returns null when there is no real mark. */
export function brandIcon(name: string): BrandIcon | null {
  const icon = ICONS[name.trim().toLowerCase()];
  if (!icon) return null;
  // Black and near-black marks (Next.js, Express, GitHub, NumPy) are drawn in the
  // text colour so they stay visible. Every other mark keeps its own colour.
  const color = luminance(icon.hex) < 0.09 ? "#eef0f2" : `#${icon.hex}`;
  return { title: icon.title, path: icon.path, color };
}
