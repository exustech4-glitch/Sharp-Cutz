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

const inCutsStage = (element: Element) => Boolean(element.closest("[data-cuts-stage]"));

function revealClip(element: HTMLElement) {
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
}

function revealCardCopy(copy: HTMLElement) {
  const number = copy.querySelector<HTMLElement>("[data-gsap-number]");
  const rest = Array.from(copy.children).filter((child) => child !== number);
  const timeline = gsap.timeline({
    defaults: { ease: "power2.out", clearProps: "transform,opacity" },
    scrollTrigger: { trigger: copy, start: "top 90%", once: true },
  });
  if (number) {
    gsap.set(number, { opacity: 0, y: 12 });
    timeline.to(number, { opacity: 1, y: 0, duration: 0.5 }, 0);
  }
  timeline.fromTo(rest, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, number ? 0.2 : 0);
}

const SWAP_GAP = 1.5;
const SWAP_LEAD = 0.25;

function stickyHeaderHeight() {
  return Array.from(document.querySelectorAll<HTMLElement>("header")).reduce((height, header) => {
    if (header.offsetHeight === 0 || getComputedStyle(header).position !== "sticky") return height;
    return Math.max(height, header.offsetHeight);
  }, 0);
}

function visibleHeight(element: HTMLElement | null) {
  if (!element || getComputedStyle(element).display === "none") return 0;
  return element.offsetHeight;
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

      gsap.utils
        .toArray<HTMLElement>("[data-gsap-clip]")
        .filter((element) => !inCutsStage(element))
        .forEach(revealClip);

      const progressBar = document.querySelector<HTMLElement>("[data-scroll-progress]");
      if (progressBar) {
        gsap.set(progressBar, { opacity: 1 });
        gsap.fromTo(
          progressBar,
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-gsap-rule]").forEach((heading) => {
        gsap.fromTo(
          heading,
          { "--rule-scale": 0 },
          {
            "--rule-scale": 1,
            ease: "none",
            scrollTrigger: { trigger: heading, start: "top 90%", end: "top 55%", scrub: 0.5 },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-gsap-list]").forEach((list) => {
        gsap.fromTo(
          Array.from(list.children),
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.1,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: list, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils
        .toArray<HTMLElement>("[data-gsap-card]")
        .filter((copy) => !inCutsStage(copy))
        .forEach(revealCardCopy);

      gsap.utils.toArray<HTMLElement>("[data-gsap-scale-in]").forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0, scale: 0.94 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: block, start: "top 85%", once: true },
          },
        );
      });

      let pressedButton: HTMLElement | null = null;
      const pressTo = (button: HTMLElement, value: number) => {
        context.add(() => {
          gsap.to(button, {
            "--press": value,
            duration: value < 1 ? 0.12 : 0.35,
            ease: value < 1 ? "power2.out" : "back.out(3)",
            overwrite: true,
          });
        });
      };
      const press = (target: EventTarget | null) => {
        const button = target instanceof Element ? target.closest<HTMLElement>("[data-book-button]") : null;
        if (!button) return;
        pressedButton = button;
        pressTo(button, 0.97);
      };
      const release = () => {
        if (pressedButton) pressTo(pressedButton, 1);
        pressedButton = null;
      };
      const onPointerDown = (event: PointerEvent) => {
        if (event.button === 0) press(event.target);
      };
      const onKeyDown = (event: KeyboardEvent) => {
        if (!event.repeat && (event.key === " " || event.key === "Enter")) press(event.target);
      };
      document.addEventListener("pointerdown", onPointerDown);
      document.addEventListener("keydown", onKeyDown);
      window.addEventListener("pointerup", release);
      window.addEventListener("pointercancel", release);
      document.addEventListener("keyup", release);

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
        document.removeEventListener("pointerdown", onPointerDown);
        document.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("pointerup", release);
        window.removeEventListener("pointercancel", release);
        document.removeEventListener("keyup", release);
        splits.forEach((split) => split.revert());
        splits.clear();
      };
    });

    // Pinning fights collapsing mobile address bars, so small screens keep the stacked reveals.
    mm.add("(max-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const stage = document.querySelector<HTMLElement>("[data-cuts-stage]");
      if (!stage) return;
      gsap.utils.toArray<HTMLElement>("[data-gsap-clip]", stage).forEach(revealClip);
      gsap.utils.toArray<HTMLElement>("[data-gsap-card]", stage).forEach(revealCardCopy);
    });

    mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
      const section = document.querySelector<HTMLElement>("#cuts");
      const stage = section?.querySelector<HTMLElement>("[data-cuts-stage]");
      if (!section || !stage) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-cut-card]", stage);
      if (cards.length < 2) return;

      const images = cards.flatMap((card) => {
        const image = card.querySelector<HTMLElement>("[data-gsap-clip]");
        return image ? [image] : [];
      });
      const bookBar = document.querySelector<HTMLElement>("[data-book-bar]");

      stage.dataset.pinned = "";

      const fitStage = () => {
        images.forEach((image) => (image.style.maxHeight = ""));
        const tallest = Math.max(...images.map((image) => image.offsetHeight));
        const chrome = section.offsetHeight - tallest;
        const room = window.innerHeight - stickyHeaderHeight() - visibleHeight(bookBar) - chrome;
        const maxHeight = `${Math.max(200, Math.floor(room))}px`;
        images.forEach((image) => (image.style.maxHeight = maxHeight));
      };
      fitStage();
      ScrollTrigger.addEventListener("refreshInit", fitStage);

      let active = 0;
      const setActive = (index: number) => {
        active = index;
        cards.forEach((card, cardIndex) => {
          card.style.pointerEvents = cardIndex === index ? "" : "none";
        });
      };
      setActive(0);

      gsap.set(cards.slice(1), { opacity: 0, y: 40 });

      const swapTime = (index: number) => (index - 1) * SWAP_GAP + SWAP_LEAD;
      const timeline = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        onUpdate: () => {
          const time = timeline.time();
          let index = 0;
          for (let next = 1; next < cards.length; next++) {
            if (time >= swapTime(next) + 0.5) index = next;
          }
          if (index !== active) setActive(index);
        },
        scrollTrigger: {
          trigger: section,
          start: () => `top ${stickyHeaderHeight()}px`,
          end: () => `+=${(cards.length - 1) * window.innerHeight * 0.8}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
        },
      });

      cards.slice(1).forEach((card, offset) => {
        const index = offset + 1;
        const previous = cards[offset];
        if (!previous) return;
        timeline
          .to(previous, { opacity: 0, y: -40 }, swapTime(index))
          .to(card, { opacity: 1, y: 0 }, swapTime(index));
      });
      timeline.to({}, { duration: SWAP_LEAD });

      // Keyboard users tabbing to a faded card's Book button get scrolled to that card.
      const onFocusIn = (event: FocusEvent) => {
        const index = cards.findIndex((card) => card.contains(event.target as Node));
        const trigger = timeline.scrollTrigger;
        if (index < 0 || index === active || !trigger) return;
        const time = index === 0 ? 0 : swapTime(index) + 1;
        const top = trigger.start + (time / timeline.duration()) * (trigger.end - trigger.start);
        window.scrollTo({ top, behavior: "instant" });
      };
      stage.addEventListener("focusin", onFocusIn);

      return () => {
        stage.removeEventListener("focusin", onFocusIn);
        ScrollTrigger.removeEventListener("refreshInit", fitStage);
        delete stage.dataset.pinned;
        images.forEach((image) => (image.style.maxHeight = ""));
        cards.forEach((card) => (card.style.pointerEvents = ""));
      };
    });

    return () => mm.revert();
  });

  return <div className="scroll-progress" aria-hidden="true" data-scroll-progress="" />;
}
