"use client";
import React, { useRef } from "react";
import { easeOut, motion, MotionValue, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";

type Offset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

/** 0 -> 1 as the target moves through the viewport. Jumps to 1 for reduced-motion users. */
export function useProg(ref: React.RefObject<HTMLElement | null>, offset: Offset = ["start 0.9", "end 0.85"]) {
  const rm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const done = useMotionValue(1);
  return rm ? done : scrollYProgress;
}

function Word({ w, p, a }: { w: string; p: MotionValue<number>; a: number }) {
  const opacity = useTransform(p, [a, Math.min(1, a + 0.1)], [0.18, 1]);
  return <motion.span style={{ opacity }} className="mr-[.25em] inline-block">{w}</motion.span>;
}

/** Paragraph whose words fill in one by one as you scroll. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const p = useProg(ref, ["start 0.88", "end 0.55"]);
  const words = text.split(" ");
  return <p ref={ref} className={className}>{words.map((w, i) => <Word key={i} w={w} p={p} a={(i / words.length) * 0.9} />)}</p>;
}

/** Photo grows from a small tilted window to full size (end value leaves room for the offset shadow). */
export function PhotoReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = useProg(ref, ["start 0.95", "start 0.35"]);
  const clipPath = useTransform(p, [0, 1], ["inset(150px 120px 150px 120px)", "inset(-40px -40px -40px -40px)"]);
  const scale = useTransform(p, [0, 1], [1.25, 1]);
  const rotate = useTransform(p, [0, 1], [-6, 0]);
  return (
    <motion.div ref={ref} style={{ clipPath, rotate }}>
      <motion.div style={{ scale }}>{children}</motion.div>
    </motion.div>
  );
}

/** Wrapper that rises, straightens and fades in while scrolling (sits outside the card's own animation). */
export function ScrollCard({ children, i }: { children: React.ReactNode; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = useProg(ref, ["start 0.98", "start 0.55"]);
  const y = useTransform(p, [0, 1], [80, 0], { ease: easeOut });
  const rotate = useTransform(p, [0, 1], [i % 2 ? 3 : -3, 0]);
  const opacity = useTransform(p, [0, 0.6], [0.15, 1]);
  return <motion.div ref={ref} style={{ y, rotate, opacity }}>{children}</motion.div>;
}

/** Counts up to the number inside a metric string ("750+", "Top 3.5%", "#29") as you scroll. */
export function Metric({ value, p, className }: { value: string; p: MotionValue<number>; className?: string }) {
  const m = value.match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/);
  const dec = m ? (m[2].split(".")[1] || "").length : 0;
  const text = useTransform(p, (v: number) => (m ? `${m[1]}${(Math.min(1, v) * parseFloat(m[2])).toFixed(dec)}${m[3]}` : value));
  return <motion.div className={className}>{text}</motion.div>;
}

/** Chip that starts scattered and rotated, then converges into its place in the grid. */
export function ScatterChip({ s, p, className, style }: { s: string; p: MotionValue<number>; className?: string; style?: React.CSSProperties }) {
  const h = [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const [rx, ry, rr] = [(h % 360) - 180, ((h >> 3) % 260) - 130, ((h >> 5) % 70) - 35];
  const x = useTransform(p, [0, 0.85], [rx, 0], { ease: easeOut });
  const y = useTransform(p, [0, 0.85], [ry, 0], { ease: easeOut });
  const rotate = useTransform(p, [0, 0.85], [rr, 0]);
  const opacity = useTransform(p, [0, 0.35], [0, 1]);
  return <motion.span className={className} style={{ ...style, x, y, rotate, opacity }}>{s}</motion.span>;
}

/** Vertical line that draws down as the section scrolls. */
export function TimelineLine({ p }: { p: MotionValue<number> }) {
  return (
    <>
      <div className="absolute bottom-0 top-0 -left-2 w-0.5 lg:-left-4" style={{ background: "var(--border)" }} aria-hidden="true" />
      <motion.div className="absolute bottom-0 top-0 -left-2 w-0.5 origin-top lg:-left-4" style={{ scaleY: p, background: "var(--accent)" }} aria-hidden="true" />
    </>
  );
}

/** Dot on the timeline that lights up once the line reaches it. */
export function TimelineDot({ p, at }: { p: MotionValue<number>; at: number }) {
  const scale = useTransform(p, [at, at + 0.06], [0, 1]);
  return (
    <span className="absolute top-7 -left-[14px] h-3 w-3 rounded-full border-2 lg:-left-[22px]" style={{ borderColor: "var(--accent)", background: "var(--paper)" }} aria-hidden="true">
      <motion.span className="absolute inset-0 rounded-full" style={{ scale, background: "var(--accent)" }} />
    </span>
  );
}

/** Big outlined text that slides across the screen as you scroll past. */
export function MarqueeBand({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = useProg(ref, ["start end", "end start"]);
  const x = useTransform(p, [0, 1], ["12%", "-48%"]);
  return (
    <div ref={ref} className="overflow-hidden border-b-2 py-12" style={{ borderColor: "var(--border)" }} aria-hidden="true">
      <motion.p style={{ x, WebkitTextStroke: "2px var(--ink)", color: "transparent" }}
        className="font-display whitespace-nowrap text-[clamp(3.5rem,12vw,9rem)] font-black uppercase leading-none">
        {`${text} · ${text} · ${text}`}
      </motion.p>
    </div>
  );
}

