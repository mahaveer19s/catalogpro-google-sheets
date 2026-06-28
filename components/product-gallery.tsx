"use client";

import { X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const gallery = images.length ? images : ["https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=80"];
  const [active, setActive] = useState(gallery[0]);
  const [lightbox, setLightbox] = useState(false);

  return (
    <div>
      <button onClick={() => setLightbox(true)} className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-premium">
        <Image src={active} alt={name} fill priority className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 50vw, 100vw" />
        <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-bold">
          <ZoomIn size={17} /> Zoom
        </span>
      </button>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {gallery.slice(0, 4).map((image) => (
          <button key={image} onClick={() => setActive(image)} className={`relative aspect-square overflow-hidden rounded-2xl border ${active === image ? "border-brand-600" : "border-transparent"}`}>
            <Image src={image} alt={name} fill className="object-cover" sizes="120px" />
          </button>
        ))}
      </div>
      {lightbox && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-ink/90 p-4">
          <button onClick={() => setLightbox(false)} className="absolute right-5 top-5 rounded-full bg-white p-3" aria-label="Close lightbox">
            <X />
          </button>
          <div className="relative h-[82vh] w-full max-w-6xl">
            <Image src={active} alt={name} fill className="object-contain" sizes="100vw" />
          </div>
        </div>
      )}
    </div>
  );
}
