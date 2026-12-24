"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      className={cn(
        "group border-b border-border",
        className,
      )}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          "flex flex-1 items-center justify-between gap-6 py-6 text-left font-display text-base font-semibold tracking-normal text-foreground transition-colors [text-wrap:pretty] hover:text-accent sm:py-7 sm:text-lg",
          className,
        )}
        {...props}
      >
        {children}
        <Plus
          aria-hidden
          strokeWidth={1.75}
          className="size-6 shrink-0 text-foreground transition-[rotate,color] duration-200 group-data-[state=open]:rotate-45 group-data-[state=open]:text-accent"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    // Always mounted so the height transition can reverse mid-flight; `invisible`
    // takes the closed panel out of the tab order and the accessibility tree.
    <AccordionPrimitive.Content
      forceMount
      {...props}
      hidden={false}
      className="grid transition-[grid-template-rows,opacity,visibility] duration-[250ms] data-[state=closed]:invisible data-[state=closed]:grid-rows-[0fr] data-[state=closed]:opacity-0 data-[state=closed]:duration-150 data-[state=open]:grid-rows-[1fr]"
    >
      <div className="min-h-0 overflow-hidden">
        <div
          className={cn(
            "-mt-2 pb-7 pr-12 text-base leading-relaxed text-muted-foreground",
            className,
          )}
        >
          {children}
        </div>
      </div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
