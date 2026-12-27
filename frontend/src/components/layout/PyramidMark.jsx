import { useId } from "react";

export default function PyramidMark({ className = "" }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-tile`} x1="5" y1="4" x2="75" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563eb" /><stop offset="1" stopColor="#1e1b4b" />
        </linearGradient>
        <linearGradient id={`${id}-face`} x1="18" y1="25" x2="46" y2="61" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" /><stop offset="1" stopColor="#bfdbfe" />
        </linearGradient>
        <linearGradient id={`${id}-side`} x1="40" y1="20" x2="64" y2="59" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7dd3fc" /><stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="76" height="76" rx="22" fill={`url(#${id}-tile)`} />
      <path d="M40 15 13 57l31 7 23-10L40 15Z" fill="#0f172a" opacity=".25" />
      <path d="M40 14 13 53l30 7-3-46Z" fill={`url(#${id}-face)`} />
      <path d="M40 14 43 60l24-10-27-36Z" fill={`url(#${id}-side)`} />
      <path d="m13 53 30 7 24-10-28 5-26-2Z" fill="#93c5fd" />
      <path d="m40 14-9 14 10-2 8 1-9-13Z" fill="#fcd34d" />
      <path d="m24 41 17 4m-11-13 10 3" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" opacity=".65" />
    </svg>
  );
}
