"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";

import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Entrances: 12px of travel over 300ms with ease-out, staggered 100ms apart. */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: EASE },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: EASE } },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.3, ease: EASE },
  },
};

/** Each variant owns its transition, so a delay has to be merged into it. */
function withDelay(variants: Variants, delay: number): Variants {
  if (!delay) return variants;
  const visible = variants.visible as { transition?: object };
  return {
    ...variants,
    visible: { ...visible, transition: { ...visible.transition, delay } },
  } as Variants;
}

type RevealProps = React.ComponentProps<typeof motion.div> & {
  delay?: number;
  variant?: "up" | "in" | "scale";
  once?: boolean;
  amount?: number;
};

const variantMap = { up: fadeUp, in: fadeIn, scale: scaleIn } as const;

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
  once = true,
  amount = 0.1,
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin: "0px 0px -80px 0px" }}
      variants={withDelay(variantMap[variant], delay)}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = React.ComponentProps<typeof motion.div> & {
  stagger?: number;
  delay?: number;
  once?: boolean;
};

export function Stagger({
  children,
  className,
  stagger = 0.1,
  delay = 0,
  once = true,
  ...props
}: StaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.15, margin: "0px 0px -60px 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type StaggerItemProps = React.ComponentProps<typeof motion.div> & {
  variant?: "up" | "in" | "scale";
};

export function StaggerItem({
  children,
  className,
  variant = "up",
  ...props
}: StaggerItemProps) {
  return (
    <motion.div
      variants={variantMap[variant]}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
