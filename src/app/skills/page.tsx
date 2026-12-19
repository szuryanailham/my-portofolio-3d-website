import Link from "next/link";
import { skills } from "./catalog";

export const metadata = {
  title: "Skills | Ilham Suryana",
  description: "Browse and copy reusable AI skills.",
};

export default function SkillsPage() {
  return (
    <main className="mx-auto w-[90%] max-w-[1104px] py-10 md:py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-[#ff9500]">Ilham Suryana / Library</p>
      <h1 className="mt-5 text-7xl md:text-8xl">Skills<span className="text-[#ff9500]">.</span></h1>
      <nav aria-label="Skills" className="mt-9 grid gap-4 md:grid-cols-2">
        {skills.map(({ id, title }) => (
          <Link
            key={id}
            href={`/skills/${id}`}
            className="flex items-center justify-between gap-4 rounded-xl border border-neutral-700 bg-[#131313] p-6 text-xl font-semibold hover:border-[#ff9500]"
          >
            Prompt {title}
            <span aria-hidden="true" className="text-[#ff9500]">→</span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
