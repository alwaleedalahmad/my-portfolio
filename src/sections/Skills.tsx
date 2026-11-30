import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Code2,
  Palette,
  Sparkles,
  Wrench,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const marqueeItems = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "GSAP Animations",
  "Redux toolkit",
  "RTK query",
  "JavaScript (ES6+)",
  "Responsive Design",
  "REST APIs",
  "Git & GitHub",
];

const skillCategories = [
  {
    title: "Core Front-End",
    icon: Code2,
    skills: [
      "React 19",
      "Redux",
      "RTK Query",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5 & Semantic Web",
    ],
  },
  {
    title: "Styling & UI",
    icon: Palette,
    skills: [
      "Tailwind CSS",
      "CSS3 / Grid / Flexbox",
      "Responsive Design",
      "UI/UX Principles",
    ],
  },
  {
    title: "Motion & Interaction",
    icon: Sparkles,
    skills: [
      "GSAP",
      "ScrollTrigger",
      "Micro-interactions",
      "Smooth Transitions",
    ],
  },
  {
    title: "Tools & Workflow",
    icon: Wrench,
    skills: [
      "Git & GitHub",
      "Vite",
      "RESTful APIs",
      "State Management",
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 1. حركة الشريط اللانهائي (Infinite Marquee)
      const marqueeTween = gsap.to(".marquee-track", {
        xPercent: -50,
        repeat: -1,
        duration: 20,
        ease: "none",
      });

      const marqueeEl = marqueeRef.current;
      const handleMouseEnter = () =>
        gsap.to(marqueeTween, {
          timeScale: 0.2,
          duration: 0.5,
        });
      const handleMouseLeave = () =>
        gsap.to(marqueeTween, {
          timeScale: 1,
          duration: 0.5,
        });

      marqueeEl?.addEventListener(
        "mouseenter",
        handleMouseEnter,
      );
      marqueeEl?.addEventListener(
        "mouseleave",
        handleMouseLeave,
      );

      // 2. حركة ظهور بطاقات المهارات عند التمرير (مُصلحة)
      gsap.fromTo(
        ".skill-card",
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform", // تنظيف الـ transform بعد انتهاء الحركة
          scrollTrigger: {
            trigger: ".skills-grid",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        },
      );

      return () => {
        marqueeEl?.removeEventListener(
          "mouseenter",
          handleMouseEnter,
        );
        marqueeEl?.removeEventListener(
          "mouseleave",
          handleMouseLeave,
        );
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 overflow-hidden border-y border-zinc-900 bg-zinc-950/50"
    >
      {/* الشريط المتحرك اللانهائي */}
      <div
        ref={marqueeRef}
        className="relative flex overflow-hidden py-6 mb-20 border-y border-zinc-800/60 bg-zinc-900/30 select-none"
      >
        <div className="marquee-track flex whitespace-nowrap gap-12 pr-12">
          {[...marqueeItems, ...marqueeItems].map(
            (item, index) => (
              <div
                key={index}
                className="flex items-center gap-12"
              >
                <span className="text-2xl md:text-4xl font-bold text-zinc-700 hover:text-indigo-400 transition-colors duration-300">
                  {item}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500/50" />
              </div>
            ),
          )}
        </div>
      </div>

      {/* الشبكة التفصيلية للمهارات */}
      <div className="px-6 md:px-16 lg:px-24 max-w-7xl mx-auto">
        <div className="mb-14">
          <span className="text-indigo-400 font-medium text-sm tracking-wider uppercase">
            Tech Stack
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 tracking-tight">
            Tools & Technologies
          </h2>
        </div>

        <div className="skills-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="skill-card p-6 rounded-3xl border border-zinc-800/80 bg-zinc-900/40 hover:border-indigo-500/40 hover:bg-zinc-900/70 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold text-white mb-4">
                  {category.title}
                </h3>

                <ul className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-zinc-400 text-sm flex items-center gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400/70" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
