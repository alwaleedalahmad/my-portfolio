import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
} from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 1. حركة دخول النصوص بتتابع (Timeline)
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      tl.from(".hero-badge", {
        y: -20,
        opacity: 0,
        duration: 4,
      })
        .from(
          ".hero-title-line",
          {
            y: 80,
            opacity: 0,
            duration: 0.9,
            stagger: 0.15,
          },
          "-=0.3",
        )
        .from(
          ".hero-desc",
          { y: 20, opacity: 0, duration: 0.7 },
          "-=0.5",
        )
        .from(
          ".hero-cta",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
          },
          "-=0.4",
        );

      // 2. حركة تتبع الماوس للإضاءة الخلفية
      const handleMouseMove = (e: MouseEvent) => {
        if (!glowRef.current) return;
        gsap.to(glowRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.8,
          ease: "power2.out",
        });
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () =>
        window.removeEventListener(
          "mousemove",
          handleMouseMove,
        );
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative sm:pt-20 pt-25 min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* إضاءة تفاعلية تتبع الماوس */}
      <div
        ref={glowRef}
        className="pointer-events-none fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-indigo-500/15 blur-[120px] z-0"
      />

      <div className="relative z-10 max-w-5xl">
        {/* شارة الحالة */}
        <div className="hero-badge inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 text-sm text-zinc-300 mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Available for new opportunities
        </div>

        {/* العنوان الرئيسي */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6">
          <div className="overflow-hidden">
            <span className="hero-title-line block">
              Crafting Interactive
            </span>
          </div>
          <div className="overflow-hidden">
            <span className="hero-title-line block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">
              Web Experiences.
            </span>
          </div>
        </h1>

        {/* الوصف */}
        <p className="hero-desc text-zinc-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
          Hi, I'm{" "}
          <span className="text-white font-medium">
            Alwaleed Alahmed
          </span>{" "}
          — a Front-End Developer specializing in React,
          TypeScript, and motion-driven interfaces that feel
          alive.
        </p>

        {/* أزرار التفاعل */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="hero-cta group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-zinc-950 font-semibold hover:bg-indigo-400 hover:text-white transition-colors duration-300"
          >
            Explore Projects
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <div className="hero-cta flex items-center gap-3 ml-2">
            <div className="hero-cta flex items-center gap-3 ml-2">
              <a
                href="https://github.com/alwaleedalahmad/WaleedStote"
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-full border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
                aria-label="GitHub"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/alwaleed-alahmad-97b8a3253/"
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-full border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
                aria-label="LinkedIn"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
