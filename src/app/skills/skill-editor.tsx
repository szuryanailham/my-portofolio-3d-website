"use client";

import { useRef, useState } from "react";

export default function SkillEditor({ id, title, source }: { id: string; title: string; source: string }) {
  const editor = useRef<HTMLPreElement>(null);
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(source);
      setStatus("Copied!");
    } catch {
      if (editor.current) window.getSelection()?.selectAllChildren(editor.current);
      setStatus("Text selected. Use your device’s Copy command.");
    }
  }

  return (
    <section id={id} className="scroll-mt-8 overflow-clip rounded-xl border border-neutral-700 bg-[#131313]">
      <div className="sticky top-0 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-700 bg-neutral-900 px-4 py-3 md:px-6">
        <h1 className="font-semibold"><span className="mr-2 font-mono text-[#ff9500]" aria-hidden="true">#</span>{title}</h1>
        <div className="flex items-center gap-3 text-sm font-semibold">
          <span role="status" className="text-xs text-neutral-300">{status}</span>
          <button type="button" onClick={copy} className="cursor-pointer rounded-md bg-[#ff9500] px-4 py-2 text-black hover:bg-orange-300">Copy</button>
        </div>
      </div>
      <pre
        ref={editor}
        className="whitespace-pre-wrap [overflow-wrap:anywhere] p-4 font-mono text-base leading-7 text-neutral-200 md:p-6 md:text-sm md:leading-6"
      >{source}</pre>
    </section>
  );
}
