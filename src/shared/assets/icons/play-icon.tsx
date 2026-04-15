import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { title?: string };

export const PlayIcon = ({ title = "Воспроизвести", ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="white"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label={title}
    {...props}
  >
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);
