import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { clsx } from "clsx";
import { forwardRef } from "react";
import { SafeHtml } from "@/shared/lib";
import styles from "./checkbox.module.css";

export type CheckboxProps = Omit<
  React.ComponentProps<typeof CheckboxPrimitive.Root>,
  "children"
> & {
  label?: string;
};

export const Checkbox = forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, label, ...props }, ref) => {
  return (
    <div className={clsx(styles.wrapper, className)}>
      <CheckboxPrimitive.Root ref={ref} className={styles.root} {...props}>
        <CheckboxPrimitive.Indicator className={styles.indicator}>
          <svg
            width="12"
            height="10"
            viewBox="0 0 12 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M1 5L4.5 8.5L11 1.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label && <SafeHtml html={label} className={styles.label} tag="span" />}
    </div>
  );
});

Checkbox.displayName = "Checkbox";
