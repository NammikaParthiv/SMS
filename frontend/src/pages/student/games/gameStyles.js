export const shell = "grid gap-6 pb-4 text-[var(--ink)] max-sm:gap-4 [--ink:#17233d] [--muted:#52627a] [--surface:#fff] [--border:#dbe4f2] [--accent:#4f46e5] [.theme-dark_&]:[--ink:#f1f5f9] [.theme-dark_&]:[--muted:#c0cce0] [.theme-dark_&]:[--surface:#172033] [.theme-dark_&]:[--border:#34435d] [.theme-dark_&]:[--accent:#a5b4fc]";
export const muted = "text-[var(--muted)] leading-[1.55]";
export const heading = "mt-2 mb-1 text-[length:clamp(2rem,5vw,3.35rem)] leading-[1.12] font-[850] tracking-[-0.045em]";
export const focus = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-indigo-500";
export const surface = "border border-[var(--border)] bg-[var(--surface)]";
export const stage = `flex flex-col items-center gap-[.85rem] rounded-3xl text-center p-[clamp(1rem,3vw,2rem)] ${surface}`;
export const reset = `inline-flex w-fit cursor-pointer items-center gap-2 rounded-[.85rem] px-[.9rem] py-[.65rem] font-bold text-[var(--ink)] ${surface} ${focus}`;
export const tag = "inline-flex items-center gap-[.4rem] rounded-full px-[.65rem] py-[.3rem] text-[.76rem] font-[750] tracking-[.04em] [color:var(--card-accent,var(--accent))] [background:#818cf81c] [.theme-dark_&]:text-indigo-200";
export const scores = "grid grid-cols-3 overflow-hidden rounded-[1.2rem] border border-[var(--border)] bg-[var(--surface)] [&>div]:flex [&>div]:flex-col [&>div]:items-center [&>div]:gap-[.15rem] [&>div]:px-1 [&>div]:py-[.9rem] [&>div+div]:border-l [&>div+div]:border-[var(--border)] [&_span]:text-[.85rem] [&_span]:font-semibold [&_span]:text-[var(--muted)] [&_strong]:text-[1.65rem] [&_strong]:leading-tight";

export const cardThemes = {
  tic: {
    accent: "[--card-accent:#4f46e5]",
    art: "[background:radial-gradient(circle_at_30%_20%,#fff_0%,transparent_45%),linear-gradient(135deg,#e0e7ff,#c4b5fd)]",
    tag: "",
    dark: "[.theme-dark_&]:text-indigo-200",
  },
  rps: {
    accent: "[--card-accent:#c2410c]",
    art: "[background:radial-gradient(circle_at_30%_20%,#fff7ed_0%,transparent_45%),linear-gradient(135deg,#ffedd5,#fdba74)]",
    tag: "bg-orange-400/15",
    dark: "[.theme-dark_&]:text-orange-200",
  },
  memory: {
    accent: "[--card-accent:#15803d]",
    art: "[background:radial-gradient(circle_at_30%_20%,#f0fdf4,transparent_45%),linear-gradient(135deg,#dcfce7,#86efac)]",
    tag: "bg-green-500/15",
    dark: "[.theme-dark_&]:text-green-200",
  },
  math: {
    accent: "[--card-accent:#1d4ed8]",
    art: "[background:radial-gradient(circle_at_30%_20%,#eff6ff,transparent_45%),linear-gradient(135deg,#dbeafe,#93c5fd)]",
    tag: "bg-blue-500/15",
    dark: "[.theme-dark_&]:text-blue-200",
  },
};
