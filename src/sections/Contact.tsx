import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, Copy, Mail, Send } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const email = "abokhaled8222928@gmail.com"; // استبدله ببريدك الإلكتروني الحقيقي

  useGSAP(
    () => {
      gsap.from(".contact-animate", {
        y: 40,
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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="pt-24 pb-12 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto border-t border-zinc-900"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* الجانب الأيسر: الدعوة للتواصل ونسخ الإيميل */}
        <div className="contact-animate flex flex-col justify-between">
          <div>
            <span className="text-indigo-400 font-medium text-sm tracking-wider uppercase">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mt-2 tracking-tight leading-tight">
              Let's build something{" "}
              <span className="text-indigo-400">great</span>{" "}
              together.
            </h2>
            <p className="text-zinc-400 mt-4 max-w-md leading-relaxed">
              Have a project in mind, a job opportunity, or
              just want to say hi? Feel free to reach out
              directly.
            </p>
          </div>

          <div className="mt-8">
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">
              Direct Email
            </p>
            <button
              onClick={handleCopyEmail}
              className="group inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-zinc-800 bg-zinc-900/60 hover:border-indigo-500/50 transition-all"
            >
              <Mail className="w-5 h-5 text-indigo-400" />
              <span className="text-zinc-200 font-medium">
                {email}
              </span>
              {copied ? (
                <span className="inline-flex items-center gap-1 text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                  <Check className="w-3.5 h-3.5" /> Copied
                </span>
              ) : (
                <Copy className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
              )}
            </button>
          </div>
        </div>

        {/* الجانب الأيمن: نموذج الرسائل */}
        <form
          onSubmit={handleSubmit}
          className="contact-animate p-8 rounded-3xl border border-zinc-800/80 bg-zinc-900/40 space-y-5"
        >
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Your Name
            </label>
            <input
              type="text"
              required
              placeholder="khaled ali"
              className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Your Email
            </label>
            <input
              type="email"
              required
              placeholder="khaled@example.com"
              className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Message
            </label>
            <textarea
              rows={4}
              required
              placeholder="Tell me about your project..."
              className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {submitted ? (
              <>
                <Check className="w-5 h-5" /> Message Sent!
              </>
            ) : (
              <>
                <Send className="w-4 h-4" /> Send Message
              </>
            )}
          </button>
        </form>
      </div>

      {/* شريط الحقوق السفلي */}
      <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
        <p>
          © {new Date().getFullYear()} Alwaleed. All rights
          reserved.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/alwaleedalahmad/WaleedStote"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/alwaleed-alahmad-97b8a3253/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
