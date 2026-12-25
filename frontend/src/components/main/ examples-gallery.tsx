"use client";

import Image from "next/image";

const photos = [
  { src: "/examples/1.png", alt: "Детский портрет" },
  { src: "/examples/2.png", alt: "Дети" },
  { src: "/examples/3.png", alt: "Детский портрет" },
];

function PhotoCard({ index, className }: { index: number; className: string }) {
  const photo = photos[index];

  return (
    <div className={`absolute overflow-hidden ${className}`}>
      <Image
        key={photo.src}
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(min-width: 1024px) 310px, (min-width: 640px) 210px, 155px"
        className="object-cover animate-in fade-in duration-1000"
      />
    </div>
  );
}

export function ExamplesGallery() {
  return (
    <div className="relative h-[260px] w-full shrink-0 sm:h-[340px] lg:h-[580px] lg:flex-1">
      <div className="absolute top-0 right-1/4 h-64 w-64 rounded-full bg-sky-400/20 blur-[90px]" />
      <div className="absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-violet-400/20 blur-[90px]" />

      <PhotoCard
        index={0}
        className="top-2 right-[25%] z-10 h-[230px] w-[155px] rotate-3 rounded-[22px] shadow-2xl transition-transform duration-500 hover:rotate-0 hover:scale-[1.02] sm:right-[28%] sm:h-[300px] sm:w-[210px] lg:top-4 lg:right-10 lg:h-[440px] lg:w-[310px] lg:rounded-[28px]"
      />

      <PhotoCard
        index={2}
        className="top-10 left-[5%] z-20 h-[145px] w-[105px] -rotate-6 rounded-[18px] border-[4px] border-background shadow-xl transition-transform duration-500 hover:-rotate-2 hover:scale-105 sm:top-16 sm:left-[8%] sm:h-[190px] sm:w-[145px] lg:top-28 lg:left-0 lg:h-[230px] lg:w-[180px] lg:rounded-[24px]"
      />

      <PhotoCard
        index={1}
        className="right-[3%] bottom-4 z-20 h-[130px] w-[100px] rotate-6 rounded-[18px] border-[4px] border-background shadow-xl transition-transform duration-500 hover:rotate-2 hover:scale-105 sm:right-[8%] sm:bottom-8 sm:h-[175px] sm:w-[135px] lg:right-0 lg:bottom-2 lg:h-[190px] lg:w-[155px] lg:rounded-[24px]"
      />
    </div>
  );
}
