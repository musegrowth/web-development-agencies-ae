import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/*
 * Ahrefs-style buttons: flat, bold, 4px corners. Gold `primary` is the one
 * main action per view; `outline` is the secondary; `outline-light` and
 * `invert` sit on the green band.
 */
const buttonVariants = cva(
  "inline-flex max-w-full items-center justify-center gap-2 text-center rounded-sm border border-transparent font-display font-semibold transition-[background-color,border-color,color,translate] duration-150 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[2.25] active:translate-y-px",
  {
    variants: {
      variant: {
        primary: "bg-cta text-cta-foreground hover:bg-cta-hover",
        accent: "bg-accent text-accent-foreground hover:bg-accent-strong",
        outline:
          "border-foreground/25 bg-transparent text-foreground hover:border-accent hover:text-accent",
        "outline-light":
          "border-white/50 bg-transparent text-white hover:border-white hover:bg-white/10 focus-visible:outline-white",
        ghost: "font-medium text-muted-foreground hover:bg-surface hover:text-foreground",
        link: "font-medium text-foreground underline-offset-4 hover:underline",
        invert:
          "bg-white text-primary hover:bg-white/90 focus-visible:outline-white",
      },
      size: {
        sm: "min-h-9 px-4 py-1.5 text-sm [&_svg]:size-3.5",
        md: "min-h-11 px-5 py-2.5 text-sm [&_svg]:size-4",
        lg: "min-h-12 px-7 py-3 text-base [&_svg]:size-4",
        xl: "min-h-14 px-8 py-3.5 text-lg [&_svg]:size-[1.125rem]",
        icon: "relative size-10 [&_svg]:size-4 after:absolute after:-inset-0.5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button };
