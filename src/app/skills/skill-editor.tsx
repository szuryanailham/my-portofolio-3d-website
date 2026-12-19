"use client";

import { useEffect, useRef, useState } from "react";

export default function SkillEditor({ id, title, source, children }: { children: React.ReactNode; id: string; title: string; source: string }) {
  const editor = useRef<HTMLPreElement>(null);
  const [status, setStatus] = useState("");

  const [raw, setRaw] = useState(false);
  const [selectSource, setSelectSource] = useState(false);

  useEffect(() => {
    if (selectSource && editor.current) {
      window.getSelection()?.selectAllChildren(editor.current);
      setSelectSource(false);
    }
  }, [selectSource]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(source);
      setStatus("Copied!");
    } catch {
      setRaw(true);
      setSelectSource(true);
      setStatus("Text selected. Use your device’s Copy command.");
    }
  }

  return (
    <section id={id} className="scroll-mt-8 overflow-clip rounded-xl border border-neutral-700 bg-[#131313]">
      <div className="sticky top-0 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-700 bg-neutral-900 px-4 py-3 md:px-6">
        <div className="font-semibold"><span className="mr-2 font-mono text-[#ff9500]" aria-hidden="true">#</span>{title}</div>
        <div className="flex items-center gap-3 text-sm font-semibold">
          <span role="status" className="text-xs text-neutral-300">{status}</span>
          <button
            type="button"
            className="cursor-pointer rounded-md border border-neutral-600 px-3 py-2 hover:border-[#ff9500]"
            onClick={() => {
              setRaw(!raw);
              setStatus("");
            }}
          >
            {raw ? "Preview" : "Raw .md"}
          </button>
          <button type="button" onClick={copy} className="cursor-pointer rounded-md bg-[#ff9500] px-4 py-2 text-black hover:bg-orange-300">Copy</button>
        </div>
      </div>
      {!raw && children}
      <pre hidden={!raw}
        ref={editor}
        className="whitespace-pre-wrap [overflow-wrap:anywhere] p-4 font-mono text-base leading-7 text-neutral-200 md:p-6 md:text-sm md:leading-6"
      >{source}</pre>
    </section>
  );
}
