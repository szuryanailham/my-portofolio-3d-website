import { readFileSync } from "node:fs";
import Markdown from "react-markdown";
import "./markdown.css";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { skills } from "../catalog";
import SkillEditor from "../skill-editor";

export function generateStaticParams() {
  return skills.map(({ id }) => ({ id }));
}

export default async function SkillPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === "nextjs-creative-frontend") permanentRedirect("/skills/front-end-animation");
  const skill = skills.find((item) => item.id === id);
  if (!skill) notFound();

  const source = readFileSync(`public/skills/${skill.id}/SKILL.md`, "utf8");
  // Keep YAML metadata in the raw file and clipboard only.
  const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");

  return (
    <main className="mx-auto w-[90%] max-w-[1104px] py-10 md:py-16">
      <nav aria-label="Skills" className="mb-8 flex flex-wrap gap-5 text-sm font-semibold">
        <Link href="/skills" className="text-[#ff9500]">← Skills</Link>
        {skills.map((item) => (
          <Link
            key={item.id}
            href={`/skills/${item.id}`}
            aria-current={item.id === id ? "page" : undefined}
            className="hover:underline aria-[current=page]:text-[#ff9500]"
          >
            {item.title}
          </Link>
        ))}
      </nav>
      <SkillEditor key={skill.id} id={skill.id} title={skill.title} source={source}>
        <article className="skill-markdown p-4 md:p-8">
          <Markdown>{body}</Markdown>
        </article>
      </SkillEditor>
      <section lang="id" className="mt-10 max-w-2xl">
        <h2 className="text-2xl font-semibold">Cara menggunakan skill ini</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-neutral-300 marker:text-[#ff9500]">
          <li>Klik <strong>Copy</strong>, lalu tempel teks ke kolom pesan di aplikasi AI Anda.</li>
          <li>
            Pada teks yang sudah ditempel, ubah hanya bagian <strong>Project configuration</strong>.
            Isi sesuai dengan detail proyek Anda. Gunakan <code>AUTO</code> jika Anda ingin
            AI memberikan rekomendasi.
          </li>
          <li>Tambahkan permintaan Anda di akhir teks, lalu kirim pesan.</li>
        </ol>
        <blockquote className="mt-5 border-l-2 border-[#ff9500] pl-4 leading-7 text-neutral-300">
          “Buat desain halaman utama untuk kedai kopi saya. Utamakan tampilan di ponsel
          agar pengunjung mudah menemukan menu, jam buka, dan petunjuk arah.”
        </blockquote>
      </section>
    </main>
  );
}
