"use client";

import { getAll } from "@/lib/api/public/main-page";
import { Subject } from "@/lib/types";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function SubjectsSetcion() {
  const [themes, setThemes] = useState<Subject[]>([]);

  useEffect(() => {
    async function loadThemes() {
      try {
        const data = await getAll();
        setThemes(data);
      } catch (error) {
        console.error("Не удалось загрузить тематики", error);
      }
    }

    loadThemes();
  }, []);

  if (themes.length === 0) return null;

  const repeat = Math.ceil(8 / themes.length);
  const half = Array.from({ length: repeat }, () => themes).flat();
  const items = [...half, ...half];

  return (
    <section className="overflow-hidden bg-gray-200 py-20">
      <div className="container mx-auto px-4 lg:px-12">
        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Наши образы</h2>
        <p className="mb-10 max-w-2xl text-lg text-muted-foreground">
          Выберите образ, который понравится вашему ребёнку.
        </p>
      </div>

      <div className="group motion-reduce:overflow-x-auto">
        <ul
          className="flex w-max animate-[themes-scroll_linear_infinite] motion-reduce:animate-none"
          style={{ animationDuration: `${half.length * 6}s` }}
        >
          {items.map((theme, index) => (
            <li
              key={`${theme.id}-${index}`}
              aria-hidden={index >= themes.length}
              className="mr-5 w-56 shrink-0 sm:w-72"
            >
              <div className="relative mx-auto aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-2xl bg-gray-200">
                <Image
                  src={theme.referenceUrl}
                  alt={theme.name}
                  fill
                  sizes="280px"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-3 text-lg font-semibold">{theme.name}</h3>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        @keyframes themes-scroll {
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
