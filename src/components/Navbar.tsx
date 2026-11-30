import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useGSAP(
    () => {
      // حركة دخول سلسة من الأعلى عند تحميل الصفحة
      gsap.from(navRef.current, {
        y: -80,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 4.5,
      });
    },
    { scope: navRef },
  );

  return (
    <header
      ref={navRef}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-4xl"
    >
      <nav className="flex items-center justify-between px-6 py-3.5 rounded-full border border-zinc-800/80 bg-zinc-900/60 backdrop-blur-md shadow-lg shadow-black/20">
        {/* الشعار / الاسم */}
        <a
          href="#"
          className="text-lg font-bold tracking-tight text-white flex items-center gap-1"
        >
          <span>Alwaleed</span>
          <span className="text-indigo-400">.</span>
        </a>

        {/* روابط سطح المكتب */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* زر التواصل */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-medium hover:bg-indigo-500 hover:text-white transition-all duration-300"
          >
            Let's Talk
          </a>
        </div>

        {/* زر القائمة للهواتف */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-zinc-300 hover:text-white p-1"
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* قائمة الهواتف المنسدلة */}
      {isOpen && (
        <div className="md:hidden mt-3 p-5 rounded-3xl border border-zinc-800 bg-zinc-900/95 backdrop-blur-xl flex flex-col gap-4 text-center shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-zinc-300 hover:text-white py-2 text-base font-medium"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-2 py-3 rounded-full bg-indigo-500 text-white font-medium"
          >
            Let's Talk
          </a>
        </div>
      )}
    </header>
  );
}
