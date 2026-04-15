import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { title?: string };

export const MenuArrowDown = ({
  title = "Стрелка вниз",
  ...props
}: IconProps) => (
  <svg
    width="8"
    height="5"
    viewBox="0 0 8 5"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={title}
    {...props}
  >
    <path d="M3.89711 4.5L7.79422 0H0L3.89711 4.5Z" fill="currentColor" />
  </svg>
);
