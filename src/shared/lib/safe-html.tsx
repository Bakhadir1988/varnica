import DOMPurify from "isomorphic-dompurify";
import type { ElementType } from "react";

type SafeHtmlProps = {
  html: string;
  className?: string;
  tag?: ElementType;
};

export const SafeHtml = ({
  html,
  className,
  tag: Tag = "div",
}: SafeHtmlProps) => {
  return (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: sanitized by DOMPurify
    <Tag
      className={className}
      dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }}
    />
  );
};
