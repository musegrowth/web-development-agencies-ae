import * as React from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

type SectionHeadingProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
  children?: React.ReactNode;
};

export function SectionHeading({
  title,
  description,
  align = "center",
  className,
  children,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >

      <h2
        className={cn(
          "text-balance text-3xl font-bold leading-[1.1] tracking-display sm:text-4xl",
          align === "center" && "max-w-3xl",
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "max-w-xl text-pretty text-base leading-relaxed text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}

      {children}
    </Reveal>
  );
}
