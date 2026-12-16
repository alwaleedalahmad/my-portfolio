import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({
  onComplete,
}: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const paths =
        gsap.utils.toArray<SVGPathElement>(".letter-path");

      // تجهيز أطوال المسارات لكل حرف لبدء الرسم من الصفر
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      // 1. رسم حروف ALWALEED بالخطوط المضيئة فقط بالتتابع
      tl.to(paths, {
        strokeDashoffset: 0,
        duration: 1.4,
        stagger: 0.12,
        ease: "power2.inOut",
      })
        // 2. إخفاء الشعار للأعلى بنعومة بدون أي ملء للحروف
        .to(".logo-wrapper", {
          scale: 0.94,
          opacity: 0,
          duration: 0.4,
          delay: 0.35,
          ease: "power2.in",
        })
        // 3. سحب شاشة التحميل للأعلى كالستارة لكشف الموقع
        .to(
          containerRef.current,
          {
            yPercent: -100,
            duration: 0.85,
            ease: "power4.inOut",
          },
          "-=0.1",
        );
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-zinc-950 flex flex-col items-center justify-center px-6"
    >
      <div className="logo-wrapper w-full max-w-3xl flex flex-col items-center">
        {/* رسم اسم ALWALEED بمسارات SVG متوهجة بدون ملء */}
        <svg
          viewBox="0 0 820 120"
          className="w-full h-auto overflow-visible drop-shadow-[0_0_18px_rgba(99,102,241,0.85)]"
        >
          <defs>
            <linearGradient
              id="neonGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="50%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>

          <g
            fill="none"
            stroke="url(#neonGrad)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* A */}
            <path
              className="letter-path"
              d="M 20 100 L 50 20 L 80 100 M 32 72 L 68 72"
            />
            {/* L */}
            <path
              className="letter-path"
              d="M 115 20 L 115 100 L 165 100"
            />
            {/* W */}
            <path
              className="letter-path"
              d="M 195 20 L 215 100 L 238 45 L 261 100 L 281 20"
            />
            {/* A */}
            <path
              className="letter-path"
              d="M 310 100 L 340 20 L 370 100 M 322 72 L 358 72"
            />
            {/* L */}
            <path
              className="letter-path"
              d="M 405 20 L 405 100 L 455 100"
            />
            {/* E */}
            <path
              className="letter-path"
              d="M 540 20 L 490 20 L 490 100 L 540 100 M 490 60 L 530 60"
            />
            {/* E */}
            <path
              className="letter-path"
              d="M 625 20 L 575 20 L 575 100 L 625 100 M 575 60 L 615 60"
            />
            {/* D */}
            <path
              className="letter-path"
              d="M 665 20 L 665 100 L 700 100 C 735 100, 735 20, 700 20 Z"
            />
          </g>
        </svg>

        <p className="mt-4 text-xs tracking-[0.35em] text-indigo-300/60 uppercase font-mono">
          Full-Stack Developer
        </p>
      </div>
    </div>
  );
}
