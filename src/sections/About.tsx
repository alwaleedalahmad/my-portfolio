import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Cpu, Layers, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".about-bento", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto"
    >
      <div className="mb-14">
        <span className="text-indigo-400 font-medium text-sm tracking-wider uppercase">
          About Me
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mt-2 tracking-tight">
          Passionate About Clean Code & Motion
        </h2>
      </div>

      {/* شبكة Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* البطاقة الرئيسية */}
        <div className="about-bento md:col-span-2 p-8 md:p-10 rounded-3xl border border-zinc-800/80 bg-zinc-900/40 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Turning complex ideas into smooth web
              interfaces.
            </h3>
            <p className="text-zinc-400 leading-relaxed mb-4">
              I'm{" "}
              <span className="text-white font-medium">
                Waleed
              </span>
              , a Front-End Developer focused on building
              fast, accessible, and visually engaging web
              applications. With a strong foundation in
              React, TypeScript, and Tailwind CSS, I bridge
              the gap between design and engineering.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              My goal is not just to make websites work, but
              to make them feel alive through thoughtful
              GSAP animations and responsive
              micro-interactions.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-8 mt-8 border-t border-zinc-800/80">
            <div>
              <span className="text-3xl font-bold text-white block">
                10+
              </span>
              <span className="text-xs text-zinc-400">
                Projects Built
              </span>
            </div>
            <div>
              <span className="text-3xl font-bold text-indigo-400 block">
                100%
              </span>
              <span className="text-xs text-zinc-400">
                Responsive UI
              </span>
            </div>
            <div>
              <span className="text-3xl font-bold text-white block">
                Modern
              </span>
              <span className="text-xs text-zinc-400">
                Tech Stack
              </span>
            </div>
          </div>
        </div>

        {/* العمود الجانبي للركائز الأساسية */}
        <div className="flex flex-col gap-6">
          <div className="about-bento p-6 rounded-3xl border border-zinc-800/80 bg-zinc-900/40 flex-1">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">
              Performance First
            </h4>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Optimized rendering, clean component
              architecture, and fast load times across all
              devices.
            </p>
          </div>

          <div className="about-bento p-6 rounded-3xl border border-zinc-800/80 bg-zinc-900/40 flex-1">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">
              Interactive UI
            </h4>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Fluid animations and intuitive user journeys
              powered by GSAP and modern CSS.
            </p>
          </div>

          <div className="about-bento p-6 rounded-3xl border border-zinc-800/80 bg-zinc-900/40 flex-1">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-4">
              <Cpu className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">
              Scalable TypeScript
            </h4>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Strictly typed, maintainable codebases built
              for real-world production apps.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
