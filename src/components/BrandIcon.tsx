import {
  siClaude,
  siFigma,
  siFirebase,
  siGithub,
  siGooglegemini,
  siMiro,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siReplit,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";

type SimpleIcon = {
  title: string;
  path: string;
};

const OPEN_AI_PATH =
  "M14.10 13.21L14.10 7.00A4.1 4.1 0 1 0 5.91 7.20M12.00 14.42L17.38 11.32A4.1 4.1 0 1 0 13.11 4.32M9.90 13.21L15.28 16.32A4.1 4.1 0 1 0 19.20 9.12M9.90 10.79L9.90 17.00A4.1 4.1 0 1 0 18.09 16.80M12.00 9.58L6.62 12.68A4.1 4.1 0 1 0 10.89 19.68M14.10 10.79L8.72 7.68A4.1 4.1 0 1 0 4.80 14.88";

const customPaths: Record<string, string> = {
  GPT: OPEN_AI_PATH,
  ChatGPT: OPEN_AI_PATH,
  Canva: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c-2.49 0-4.5-2.01-4.5-4.5S10.51 7.5 13 7.5c1.43 0 2.7.67 3.5 1.72l-1.63 1.23c-.42-.58-1.1-.95-1.87-.95-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5c.77 0 1.45-.37 1.87-.95l1.63 1.23c-.8 1.05-2.07 1.72-3.5 1.72z",
  Codex: "M8.5 6L3 11.5L8.5 17M15.5 6L21 11.5L15.5 17",
  Antigravity:
    "M12 3C9.6 3 4.8 13.8 3.4 19.3c-.3 1.1.6 2.2 1.8 2.2 1.2 0 2-.8 2.6-2 .9-1.8 2.1-3.1 4.2-3.1s3.3 1.3 4.2 3.1c.6 1.2 1.4 2 2.6 2 1.2 0 2.1-1.1 1.8-2.2C19.2 13.8 14.4 3 12 3z",
  Stitch: "M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z",
};

const colorfulIconMap: Record<string, string> = {
  Figma: "/icons/figma.svg",
  GPT: "/icons/gpt.svg",
  ChatGPT: "/icons/gpt.svg",
  Lovable: "/icons/lovable-mark.svg",
  Miro: "/icons/miro.svg",
  "Next.js": "/icons/nextjs.svg",
  Nextjs: "/icons/nextjs.svg",
  Claude: "/icons/claude.svg",
  Canva: "/icons/canva.svg",
  Antigravity: "/icons/antigravity.svg",
};

const iconMap: Record<
  string,
  | { kind: "simple"; icon: SimpleIcon }
  | { kind: "custom"; path: string; mode: "fill" | "stroke"; strokeWidth?: number }
  | { kind: "image"; src: string; wide?: boolean }
> = {
  Figma: { kind: "simple", icon: siFigma },
  Replit: { kind: "simple", icon: siReplit },
  Gemini: { kind: "simple", icon: siGooglegemini },
  "Gemini API": { kind: "simple", icon: siGooglegemini },
  Firebase: { kind: "simple", icon: siFirebase },
  "Node.js": { kind: "simple", icon: siNodedotjs },
  Github: { kind: "simple", icon: siGithub },
  GitHub: { kind: "simple", icon: siGithub },
  Claude: { kind: "simple", icon: siClaude },
  Miro: { kind: "simple", icon: siMiro },
  "Next.js": { kind: "simple", icon: siNextdotjs },
  Nextjs: { kind: "simple", icon: siNextdotjs },
  TypeScript: { kind: "simple", icon: siTypescript },
  Tailwind: { kind: "simple", icon: siTailwindcss },
  Vercel: { kind: "simple", icon: siVercel },
  React: { kind: "simple", icon: siReact },
  Motion: { kind: "simple", icon: siReact },
  GPT: { kind: "custom", path: customPaths.GPT, mode: "stroke", strokeWidth: 1.65 },
  ChatGPT: { kind: "custom", path: customPaths.ChatGPT, mode: "stroke", strokeWidth: 1.65 },
  Canva: { kind: "custom", path: customPaths.Canva, mode: "fill" },
  Codex: { kind: "custom", path: customPaths.Codex, mode: "stroke", strokeWidth: 2 },
  Antigravity: { kind: "custom", path: customPaths.Antigravity, mode: "fill" },
  Stitch: { kind: "custom", path: customPaths.Stitch, mode: "stroke", strokeWidth: 2 },
  Lovable: { kind: "image", src: "/icons/lovable-mark.svg" },
};

export function BrandIcon({
  name,
  className = "",
  colorful = false,
}: {
  name: string;
  className?: string;
  colorful?: boolean;
}) {
  if (colorful && colorfulIconMap[name]) {
    return (
      <img
        src={colorfulIconMap[name]}
        alt=""
        aria-hidden="true"
        className={`h-4 w-4 shrink-0 object-contain ${className}`}
      />
    );
  }

  const icon = iconMap[name] ?? {
    kind: "custom" as const,
    path: customPaths.Antigravity,
    mode: "fill" as const,
  };

  if (icon.kind === "simple") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`h-4 w-4 shrink-0 ${className}`}
        fill="currentColor"
      >
        <path d={icon.icon.path} />
      </svg>
    );
  }

  if (icon.kind === "custom") {
    const isFill = icon.mode === "fill";
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`h-4 w-4 shrink-0 ${className}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={icon.strokeWidth ?? 2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d={icon.path}
          fill={isFill ? "currentColor" : "none"}
          stroke={isFill ? "none" : "currentColor"}
        />
      </svg>
    );
  }

  if (icon.kind === "image") {
    return (
      <img
        src={icon.src}
        alt=""
        aria-hidden="true"
        className={`${icon.wide ? "h-3.5 w-12" : "h-4 w-4"} object-contain ${className}`}
      />
    );
  }

  return null;
}
