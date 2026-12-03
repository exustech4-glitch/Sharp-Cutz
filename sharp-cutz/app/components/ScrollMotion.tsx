"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type LineSplit = { lines: HTMLElement[]; revert: () => void };

function ancestorsWithin(node: Node, root: HTMLElement) {
  const chain: Element[] = [];
  let parent = node.parentElement;
  while (parent && parent !== root) {
    chain.unshift(parent);
    parent = parent.parentElement;
  }
  return chain;
}

/**
 * Splits a heading into masked lines without touching React's own nodes:
 * the original children are set aside and restored on revert. Inline
 * wrappers such as <em> are cloned onto each line so italic words keep their style.
 */
function splitLines(element: HTMLElement): LineSplit {
  const originals = Array.from(element.childNodes);
  const holder = document.createDocumentFragment();
  originals.forEach((node) => holder.appendChild(node.cloneNode(true)));

  const texts: Text[] = [];
  const walker = document.createTreeWalker(holder, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) texts.push(walker.currentNode as Text);

  const words: HTMLSpanElement[] = [];
  texts.forEach((text) => {
    const pieces = document.createDocumentFragment();
    (text.textContent ?? "").split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        pieces.append(part);
        return;
      }
      const word = document.createElement("span");
      word.textContent = part;
      words.push(word);
      pieces.append(word);
    });
    text.replaceWith(pieces);
  });

  element.replaceChildren(holder);

  const groups: HTMLSpanElement[][] = [];
  let previous: DOMRect | null = null;
  words.forEach((word) => {
    const rect = word.getBoundingClientRect();
    if (!previous || rect.top > previous.top + previous.height / 2) groups.push([]);
    groups[groups.length - 1]?.push(word);
    previous = rect;
  });

  const chains = new Map(words.map((word) => [word, ancestorsWithin(word, element)]));
  const lines: HTMLElement[] = [];

  const masks = groups.map((group) => {
    const mask = document.createElement("span");
    mask.className = "gsap-line-mask";
    const line = document.createElement("span");
    line.className = "gsap-line";
    mask.append(line);
    lines.push(line);

    let openSources: Element[] = [];
    let openClones: Element[] = [];

    group.forEach((word, index) => {
      const chain = chains.get(word) ?? [];
      let depth = 0;
      while (depth < chain.length && chain[depth] === openSources[depth]) depth++;
      openSources = openSources.slice(0, depth);
      openClones = openClones.slice(0, depth);

      if (index > 0) (openClones[depth - 1] ?? line).append(" ");

      for (let level = depth; level < chain.length; level++) {
        const source = chain[level];
        if (!source) continue;
        const clone = source.cloneNode(false) as Element;
        (openClones[openClones.length - 1] ?? line).append(clone);
        openSources.push(source);
        openClones.push(clone);
      }

      (openClones[openClones.length - 1] ?? line).append(word.textContent ?? "");
    });

    return mask;
  });

  element.replaceChildren(...masks);

  return {
    lines,
    revert: () => element.replaceChildren(...originals),
  };
}

export default function ScrollMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      document.documentElement.classList.remove("motion-ok");
    });

    mm.add("(prefers-reduced-motion: no-preference)", (context) => {
      let active = true;
      const splits = new Set<LineSplit>();

      const hero = document.querySelector<HTMLElement>("[data-hero]");
      const heroPhotos = document.querySelector<HTMLElement>("[data-hero-parallax]");
      const heroContent = document.querySelector<HTMLElement>("[data-hero-content]");

      if (hero && heroPhotos) {
        gsap.to(heroPhotos, {
          y: () => hero.offsetHeight * 0.3,
          ease: "none",
          scrollTrigger: { trigger: hero, start: 0, end: "bottom top", scrub: true, invalidateOnRefresh: true },
        });
      }

      if (hero && heroContent) {
        gsap.to(heroContent, {
          y: () => hero.offsetHeight * -0.12,
          opacity: 0.6,
          ease: "none",
          scrollTrigger: { trigger: hero, start: 0, end: "bottom top", scrub: true, invalidateOnRefresh: true },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-gsap-hero]:not([data-gsap-heading])").forEach((element, index) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.35 + index * 0.12, clearProps: "transform" },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-gsap-clip]").forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power3.inOut",
            clearProps: "clipPath",
            scrollTrigger: { trigger: element, start: "top 85%", once: true },
          },
        );
      });

      const fadeItems = [
        ...gsap.utils.toArray<HTMLElement>("[data-gsap-fade]"),
        ...gsap.utils
          .toArray<HTMLElement>("[data-gsap-stagger]")
          .flatMap((group) => Array.from(group.children) as HTMLElement[])
          .filter((child) => !child.matches("[data-gsap-heading]")),
      ];

      if (fadeItems.length) {
        gsap.set(fadeItems, { opacity: 0, y: (_index: number, target: HTMLElement) => (target.tagName === "BUTTON" ? 0 : 20) });
        ScrollTrigger.batch(fadeItems, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => {
            context.add(() => {
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.7,
                ease: "power2.out",
                stagger: 0.08,
                overwrite: true,
                clearProps: "transform,opacity",
              });
            });
          },
        });
      }

      type HeadingReveal = { element: HTMLElement; split: LineSplit; tween: gsap.core.Tween; done: boolean };
      const reveals: HeadingReveal[] = [];

      const createReveal = (element: HTMLElement, intro: boolean) => {
        const split = splitLines(element);
        splits.add(split);
        const reveal: HeadingReveal = { element, split, tween: gsap.to({}, {}), done: false };
        reveal.tween = gsap.fromTo(
          split.lines,
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.08,
            delay: intro ? 0.1 : 0,
            scrollTrigger: intro ? undefined : { trigger: element, start: "top 88%", once: true },
            onComplete: () => {
              reveal.done = true;
              split.revert();
              splits.delete(split);
            },
          },
        );
        if (intro) gsap.set(element, { opacity: 1 });
        return reveal;
      };

      document.fonts.ready.then(() => {
        if (!active) return;
        context.add(() => {
          gsap.utils.toArray<HTMLElement>("[data-gsap-heading]").forEach((element) => {
            reveals.push(createReveal(element, element.dataset.gsapHeading === "intro"));
          });
          ScrollTrigger.refresh();
        });
      });

      let lastWidth = window.innerWidth;
      let resizeTimer = 0;
      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          if (window.innerWidth === lastWidth) return;
          lastWidth = window.innerWidth;
          context.add(() => {
            reveals.forEach((reveal, index) => {
              if (reveal.done) return;
              reveal.tween.scrollTrigger?.kill();
              reveal.tween.kill();
              reveal.split.revert();
              splits.delete(reveal.split);
              reveals[index] = createReveal(reveal.element, reveal.element.dataset.gsapHeading === "intro");
            });
          });
        }, 200);
      };
      window.addEventListener("resize", onResize);

      return () => {
        active = false;
        window.clearTimeout(resizeTimer);
        window.removeEventListener("resize", onResize);
        splits.forEach((split) => split.revert());
        splits.clear();
      };
    });

    return () => mm.revert();
  });

  return null;
}
