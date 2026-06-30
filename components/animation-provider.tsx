"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function AnimationProvider() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.defaults({ ease: "power3.out", duration: 0.75 });

      gsap.from("[data-animate='nav']", {
        y: -18,
        opacity: 0,
        duration: 0.7
      });

      gsap.from("[data-animate='hero-pill']", {
        y: 18,
        opacity: 0,
        delay: 0.05
      });

      gsap.from("[data-animate='hero-title']", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        delay: 0.12
      });

      gsap.from("[data-animate='hero-copy']", {
        y: 22,
        opacity: 0,
        delay: 0.24
      });

      gsap.from("[data-animate='hero-actions']", {
        y: 18,
        opacity: 0,
        delay: 0.34
      });

      gsap.from("[data-animate='dashboard-preview']", {
        y: 38,
        opacity: 0,
        scale: 0.98,
        duration: 1,
        delay: 0.42
      });

      gsap.utils.toArray<HTMLElement>("[data-animate='section']").forEach((section) => {
        gsap.from(section, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true
          }
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-animate='card']").forEach((card) => {
        gsap.from(card, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true
          }
        });

        const lift = gsap.to(card, {
          y: -6,
          scale: 1.012,
          boxShadow: "0 22px 60px rgba(37, 99, 235, 0.12)",
          paused: true,
          duration: 0.28,
          ease: "power2.out"
        });

        card.addEventListener("mouseenter", () => lift.play());
        card.addEventListener("mouseleave", () => lift.reverse());
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((counter) => {
        const raw = counter.dataset.count || counter.textContent || "0";
        const target = Number(raw.replace(/[^0-9.]/g, ""));
        if (!Number.isFinite(target)) return;
        const suffix = raw.includes("%") ? "%" : raw.includes("h") ? "h" : "";
        const state = { value: 0 };
        gsap.to(state, {
          value: target,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: counter,
            start: "top 90%",
            once: true
          },
          onUpdate: () => {
            counter.textContent = `${Math.round(state.value)}${suffix}`;
          }
        });
      });

      const barChart = document.querySelector<HTMLElement>("[data-bar-chart]");
      if (barChart) {
        const bars = barChart.querySelectorAll<HTMLElement>("[data-chart-bar]");
        gsap.set(bars, { scaleY: 0, transformOrigin: "bottom center" });
        ScrollTrigger.create({
          trigger: barChart,
          start: "top 82%",
          once: true,
          onEnter: () => {
            gsap.to(bars, {
              scaleY: 1,
              duration: 0.9,
              stagger: 0.07,
              ease: "back.out(1.7)",
              clearProps: "transform"
            });
          }
        });
      }

      gsap.utils.toArray<SVGElement>(".recharts-bar-rectangle path, .recharts-rectangle").forEach((bar, index) => {
        gsap.from(bar, {
          scaleY: 0,
          transformOrigin: "bottom center",
          duration: 0.7,
          delay: Math.min(index * 0.025, 0.35),
          ease: "power3.out",
          scrollTrigger: {
            trigger: bar,
            start: "top 92%",
            once: true
          }
        });
      });

      const preview = document.querySelector<HTMLElement>("[data-parallax='dashboard']");
      if (preview) {
        const layers = preview.querySelectorAll<HTMLElement>("[data-parallax-layer]");
        const moveX = gsap.quickTo(layers, "x", { duration: 0.45, ease: "power3.out" });
        const moveY = gsap.quickTo(layers, "y", { duration: 0.45, ease: "power3.out" });
        preview.addEventListener("mousemove", (event) => {
          const rect = preview.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          moveX(x * 12);
          moveY(y * 10);
        });
        preview.addEventListener("mouseleave", () => {
          moveX(0);
          moveY(0);
        });
      }

      gsap.to("[data-animate='pulse']", {
        scale: 1.08,
        opacity: 0.74,
        repeat: -1,
        yoyo: true,
        duration: 1.25,
        ease: "sine.inOut",
        stagger: 0.18
      });
    });

    return () => context.revert();
  }, []);

  return null;
}
