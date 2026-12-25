import { useState } from "react";
import { Header } from "../layout/header";
import { ExamplesGallery } from "../main/ examples-gallery";
import { Button } from "../ui/button";

const gradients = [
  "from-teal-400 via-sky-500 to-violet-500",
  "from-pink-400 via-rose-500 to-orange-400",
  "from-blue-400 via-indigo-500 to-purple-500",
  "from-emerald-400 via-teal-500 to-cyan-500",
  "from-amber-400 via-orange-500 to-red-500",
  "from-fuchsia-400 via-purple-500 to-indigo-500",
];

export default function HeroSetcion() {
  const [gradient] = useState(
    () => gradients[Math.floor(Math.random() * gradients.length)],
  );

  return (
    <section className="flex min-h-screen flex-col overflow-hidden">
      <Header />

      <div className="container mx-auto flex flex-1 items-center px-4 lg:px-12">
        <div className="flex w-full flex-col items-center gap-6 py-6 lg:flex-row lg:gap-10 lg:py-1">
          <div className="relative z-10 flex w-full flex-1 flex-col">
            <h1 className="max-w-2xl text-4xl leading-[1.05] font-black tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Современные школьные и детсадовские фотографии
              <br />
              <span
                className={`inline-block bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}
              >
                без скучных фонов
              </span>
            </h1>
            <p className="my-6 max-w-xl text-lg leading-8 text-muted-foreground lg:text-xl">
              Берём на себя всё: от выездной съёмки класса до создания
              уникальных образов, готовых цифровых архивов и печати фотокниг с
              доставкой.
            </p>
            <div className="flex justify-center gap-4 lg:justify-end">
              <Button
                size="lg"
                className="h-14 min-w-30 rounded-4xl px-10 text-lg"
              >
                Получить
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 min-w-30 rounded-4xl px-10 text-lg"
              >
                Записаться
              </Button>
            </div>
          </div>
          {typeof window !== "undefined" && window.innerWidth >= 1024 && (
            <ExamplesGallery />
          )}
        </div>
      </div>
    </section>
  );
}
