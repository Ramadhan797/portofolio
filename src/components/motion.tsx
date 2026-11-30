"use client";

import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { useRef, type ReactNode } from "react";

export const easeOut = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({
  children,
  className = "",
  scale = false,
}: {
  children: ReactNode;
  className?: string;
  scale?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={`motion-reveal ${className}`}
      initial={reduced ? false : { opacity: 0, y: 22, scale: scale ? 0.983 : 1 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

export function HeroReveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const group: Variants = {
    hidden: {},
    visible: { transition: { delayChildren: 0.1, staggerChildren: 0.09 } },
  };
  return (
    <motion.div
      className="hero-copy"
      variants={group}
      initial={reduced ? false : "hidden"}
      animate="visible"
    >
      {children}
    </motion.div>
  );
}

export function HeroLine({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={`motion-reveal ${className}`}
      variants={{
        hidden: { opacity: 0, y: 19 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.68, ease: easeOut } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function HeroHeadline({ lines }: { lines: readonly string[] }) {
  return (
    <motion.h1
      className="hero-title"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.085 } } }}
    >
      {lines.map((line, index) => (
        <motion.span
          key={line}
          className={`motion-reveal hero-title-line${index === 1 ? " hero-title-accent" : ""}`}
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
          }}
        >
          {line}
        </motion.span>
      ))}
    </motion.h1>
  );
}

export function ScrollArt({ children, hero = false }: { children: ReactNode; hero?: boolean }) {
  const reference = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: reference,
    offset: hero ? ["start start", "end start"] : ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], hero ? [0, 64] : [-15, 15]);

  return (
    <div ref={reference} className="art-scroll" aria-hidden="true">
      <motion.div
        className="art-entrance motion-reveal"
        initial={hero && !reduced ? { opacity: 0, scale: 0.98 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.13, ease: easeOut }}
      >
        <motion.div className="parallax-art" style={reduced ? undefined : { y }}>
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

export function HeroButton({ href, children }: { href: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.a
      href={href}
      className="button button-primary"
      whileTap={reduced ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.14 }}
    >
      {children}
    </motion.a>
  );
}
