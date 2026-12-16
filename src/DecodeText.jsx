import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "./motion.js";

const DEFAULT_GLYPHS = "∑∫∂√π∞λθµ∇∆∈∉⊕⊗≈≠≤≥01+−×÷=∧∨¬⇒φψΩ";

const randomGlyph = (glyphs) =>
  glyphs[(Math.random() * glyphs.length) | 0];

export default function DecodeText({
  text,
  className = "",
  glyphClassName = "",
  tagName = "span",
  glyphs = DEFAULT_GLYPHS,
  duration = 0.75,
  delay = 0,
  animateOnMount = true,
  ariaHidden = false,
}) {
  const ref = useRef(null);
  const isFirstRender = useRef(true);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const spans = Array.from(el.querySelectorAll("[data-decode-char]"));
    const revealImmediately =
      prefersReducedMotion() || (isFirstRender.current && !animateOnMount);

    isFirstRender.current = false;

    if (revealImmediately) {
      spans.forEach((span) => {
        span.textContent = span.dataset.decodeChar;
        span.dataset.locked = "1";
      });
      return undefined;
    }

    spans.forEach((span) => {
      delete span.dataset.locked;
      if (span.dataset.decodeChar !== " ") {
        span.textContent = randomGlyph(glyphs);
      }
    });

    const progress = { value: 0 };
    let lastShuffle = 0;

    const tween = gsap.to(progress, {
      value: 1,
      duration,
      delay,
      ease: "none",
      onUpdate: () => {
        const now = performance.now();
        const lockedCount = Math.floor(progress.value * spans.length);
        const shouldShuffle = now - lastShuffle >= 42;

        if (shouldShuffle) lastShuffle = now;

        spans.forEach((span, index) => {
          const char = span.dataset.decodeChar;
          if (char === " ") return;

          if (index < lockedCount) {
            span.textContent = char;
            span.dataset.locked = "1";
          } else if (shouldShuffle) {
            span.textContent = randomGlyph(glyphs);
          }
        });
      },
      onComplete: () => {
        spans.forEach((span) => {
          span.textContent = span.dataset.decodeChar;
          span.dataset.locked = "1";
        });
      },
    });

    return () => tween.kill();
  }, [animateOnMount, delay, duration, glyphs, text]);

  const Tag = tagName;

  return (
    <Tag
      ref={ref}
      className={className}
      aria-label={ariaHidden ? undefined : text}
      aria-hidden={ariaHidden || undefined}
    >
      {text.split("").map((char, index) => (
        <span
          key={`${char}-${index}`}
          data-decode-char={char}
          className={glyphClassName}
        >
          {char}
        </span>
      ))}
    </Tag>
  );
}
