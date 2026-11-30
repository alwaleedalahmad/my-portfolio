import type {  Project } from "./../types/project"

export const projects: Project[] = [
  {
    id: 1,
    title: "WaleedStore — Luxury E-Commerce",
    description:
      "A sleek, responsive e-commerce storefront for luxury watches, perfumes, and cars. Features instant product search, category filtering, real-time stock indicators, shopping cart management, and user authentication.",
      notes: "To try out manager privileges, log in with the following account : email: abokhaled8222928@gmail.com , pass: 123456 ." ,
    image: "/waleed-store.png", // ضع صورة المشروع داخل مجلد public بهذا الاسم
    tags: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Redux",
      "RTK Query",
    ],
    liveUrl: "https://waleed-stote.vercel.app/",
    githubUrl:
      "https://github.com/alwaleedalahmad/WaleedStote",
  },
];

