import { clsx } from "clsx";
import { forwardRef } from "react";
import styles from "./input.module.css";

export type InputProps = Omit<React.ComponentProps<"input">, "type"> & {
  type?: string;
  error?: boolean;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, type = "text", ...props }, ref) => {
    return (
      <input
        type={type}
        className={clsx(styles.root, error && styles.error, className)}
        ref={ref}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
