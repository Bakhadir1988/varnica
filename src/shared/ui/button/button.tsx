import { Slot } from "@radix-ui/react-slot";
import { clsx } from "clsx";
import { forwardRef } from "react";
import styles from "./button.module.css";

type ButtonVariant = "primary" | "outline" | "ghost" | "secondary";

export type ButtonProps = React.ComponentProps<"button"> & {
  asChild?: boolean;
  variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: styles.primary,
  outline: styles.outline,
  ghost: styles.ghost,
  secondary: styles.secondary,
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={clsx(styles.base, variantClasses[variant], className)}
        ref={ref}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
