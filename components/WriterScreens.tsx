"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Shot = { id: string; label: string; alt: string; caption: string };
export function WriterScreens({ shots, priority = false }: { shots: Shot[]; priority?: boolean }) {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const shot = shots[selected];
  return <figure>
    {shots.length > 1 && <div className="flex gap-2 mb-5" aria-label="Choose a Writer feature">{shots.map((s, i) => <button key={s.id} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)} className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${i === selected ? "bg-black text-white" : "bg-white border border-gray-200 hover:bg-gray-100"}`}>{s.label}</button>)}</div>}
    <button type="button" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge ${shot.label} screenshot`} className="block w-full cursor-zoom-in rounded-2xl border border-black/10 bg-white overflow-hidden shadow-[0_16px_50px_-25px_rgba(0,0,0,0.3)]">
      <Image src={`/images/writer/${shot.id}-ipad${shot.id === "tags" ? "-v2" : ""}.png`} alt={shot.alt} width={2752} height={2064} sizes="(max-width: 767px) 1px, 1100px" priority={priority} className="hidden md:block w-full h-auto" />
      <Image src={`/images/writer/${shot.id}-iphone.png`} alt={shot.alt} width={1320} height={2868} sizes="(max-width: 767px) 90vw, 1px" priority={priority} className="block md:hidden w-full max-h-[620px] object-contain bg-white" />
    </button>
    <figcaption className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-[var(--bias-gray)]"><span>{shot.caption}</span><span>Tap to enlarge ↗</span></figcaption>
    <dialog ref={dialog} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }} className="fixed inset-0 m-auto w-[96vw] max-w-6xl max-h-[94dvh] rounded-2xl bg-white p-4 shadow-2xl backdrop:bg-black/70">
      <div className="flex items-center justify-between gap-4 mb-4"><h2 className="font-semibold">{shot.label}</h2><button type="button" autoFocus onClick={() => dialog.current?.close()} className="rounded-full bg-black text-white px-4 py-2">Close ×</button></div>
      <Image src={`/images/writer/${shot.id}-ipad${shot.id === "tags" ? "-v2" : ""}.png`} alt={shot.alt} width={2752} height={2064} sizes="95vw" className="hidden md:block w-full h-auto" />
      <Image src={`/images/writer/${shot.id}-iphone.png`} alt={shot.alt} width={1320} height={2868} sizes="95vw" className="md:hidden w-full h-auto" />
    </dialog>
  </figure>;
}
