import { clsx } from "clsx";
import { forwardRef } from "react";
import styles from "./textarea.module.css";

export type TextareaProps = React.ComponentProps<"textarea"> & {
  error?: boolean;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        className={clsx(styles.root, error && styles.error, className)}
        ref={ref}
        {...props}
      />
    );
  },
);

Textarea.displayName = "Textarea";
