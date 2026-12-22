"use client";

import { useEffect, useState } from "react";
import {
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  School,
  Layers3,
  Clock,
  Maximize2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type ReviewItem = {
  id: number;
  source: string;
  generated: string;
  fileName: string;
  session: string;
  school: string;
  className: string;
  theme: string;
  generatedAt: string;
};

const reviewItems: ReviewItem[] = [
  {
    id: 1,
    source:
      "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=900",
    generated:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=900",
    fileName: "IMG_2048.jpg",
    session: "Школьная фотосессия",
    school: "Гимназия №1",
    className: "4А класс",
    theme: "Зимняя сказка",
    generatedAt: "20.12.2026, 10:42",
  },
  {
    id: 2,
    source:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=900",
    generated:
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=900",
    fileName: "IMG_2049.jpg",
    session: "Школьная фотосессия",
    school: "Гимназия №1",
    className: "4А класс",
    theme: "Школьная классика",
    generatedAt: "20.12.2026, 10:44",
  },
  {
    id: 3,
    source:
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=900",
    generated:
      "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=900",
    fileName: "IMG_2050.jpg",
    session: "Школьная фотосессия",
    school: "Гимназия №1",
    className: "4А класс",
    theme: "Весенняя прогулка",
    generatedAt: "20.12.2026, 10:47",
  },
];

export default function ReviewAdmin() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [comment, setComment] = useState("");
  const [reviewed, setReviewed] = useState<number[]>([]);
  const [rejected, setRejected] = useState<number[]>([]);
  const [fullscreen, setFullscreen] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  const current = reviewItems[currentIndex];

  const images = current
    ? [
        { src: current.source, label: "Исходник" },
        { src: current.generated, label: "Генерация" },
      ]
    : [];

  const nextItem = () => {
    setComment("");
    setCurrentIndex((prev) => Math.min(prev + 1, reviewItems.length - 1));
  };

  const previousItem = () => {
    setComment("");
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const approve = () => {
    if (!current) return;

    setReviewed((prev) => [...prev, current.id]);
    nextItem();
  };

  const reject = () => {
    if (!current || !comment.trim()) return;

    setRejected((prev) => [...prev, current.id]);
    nextItem();
  };

  const openFullscreen = (index: number) => {
    setImageIndex(index);
    setFullscreen(true);
  };

  const closeFullscreen = () => setFullscreen(false);

  const switchImage = (direction: number) => {
    setImageIndex((prev) => Math.max(0, Math.min(1, prev + direction)));
  };

  useEffect(() => {
    if (!fullscreen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeFullscreen();
      if (e.key === "ArrowLeft") switchImage(-1);
      if (e.key === "ArrowRight") switchImage(1);
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [fullscreen]);

  const isReviewed = current && reviewed.includes(current.id);
  const isRejected = current && rejected.includes(current.id);
  const completed = reviewed.length + rejected.length;

  return (
    <div className="space-y-4 p-4 sm:p-6">
      {current && !isReviewed && !isRejected ? (
        <>
          {/* Информация */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <School className="size-3.5" />
                {current.school} · {current.className}
              </span>

              <span className="flex items-center gap-1.5">
                <Layers3 className="size-3.5" />
                {current.theme}
              </span>

              <span>{current.fileName}</span>
            </div>

            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                className="size-7"
                disabled={currentIndex === 0}
                onClick={previousItem}
              >
                <ChevronLeft className="size-3.5" />
              </Button>

              <span className="min-w-14 text-center text-xs tabular-nums text-muted-foreground">
                {currentIndex + 1} / {reviewItems.length}
              </span>

              <Button
                variant="outline"
                size="icon"
                className="size-7"
                disabled={currentIndex === reviewItems.length - 1}
                onClick={nextItem}
              >
                <ChevronRight className="size-3.5" />
              </Button>
            </div>
          </div>

          {/* Фотографии */}
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Исходник */}
            <div className="min-w-0 space-y-2">
              <p className="text-sm font-medium">Исходник</p>

              <button
                type="button"
                onClick={() => openFullscreen(0)}
                className="group relative flex aspect-[4/3] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-lg bg-muted/30"
              >
                <img
                  src={current.source}
                  alt="Исходная фотография"
                  className="h-full w-full object-contain"
                />

                <span className="absolute right-2 top-2 rounded-md bg-black/50 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="size-4" />
                </span>
              </button>
            </div>

            {/* Генерация */}
            <div className="min-w-0 space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Генерация</p>

                {/* <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Clock className="size-3" />
                  {current.generatedAt}
                </span> */}
              </div>

              <button
                type="button"
                onClick={() => openFullscreen(1)}
                className="group relative flex aspect-[4/3] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-lg bg-muted/30"
              >
                <img
                  src={current.generated}
                  alt="Сгенерированная фотография"
                  className="h-full w-full object-contain"
                />

                <span className="absolute right-2 top-2 rounded-md bg-black/50 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="size-4" />
                </span>
              </button>
            </div>
          </div>

          {/* Комментарий */}
          <div className="space-y-2">
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Комментарий"
              rows={2}
              className="resize-y text-sm"
            />
          </div>

          {/* Кнопки */}
          <div className="flex justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 px-4 text-xs text-destructive hover:text-destructive"
              onClick={reject}
              disabled={!comment.trim()}
            >
              <X className="mr-1.5 size-3.5" />
              Отклонить
            </Button>

            <Button
              size="sm"
              className="h-8 bg-emerald-600 px-4 text-xs text-white hover:bg-emerald-700"
              onClick={approve}
            >
              <Check className="mr-1.5 size-3.5" />
              Принять
            </Button>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 py-16">
          <div className="flex size-12 items-center justify-center rounded-full bg-emerald-50">
            <Check className="size-6 text-emerald-600" />
          </div>

          <div className="text-center">
            <p className="text-sm font-semibold">Проверка завершена</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Проверено фотографий: {completed} из {reviewItems.length}
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            className="h-8 text-xs"
            onClick={() => {
              setCurrentIndex(0);
              setReviewed([]);
              setRejected([]);
              setComment("");
            }}
          >
            <RotateCcw className="mr-1.5 size-3.5" />
            Начать заново
          </Button>
        </div>
      )}

      {/* Полноэкранный просмотр */}
      {fullscreen && current && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-black">
          {/* Верхняя панель */}
          <div className="flex h-14 shrink-0 items-center justify-between px-4 text-white">
            <span className="text-sm font-medium">
              {images[imageIndex].label}
            </span>

            <div className="flex items-center gap-3">
              <span className="text-xs text-white/50">
                {imageIndex + 1} / 2
              </span>

              <button
                onClick={closeFullscreen}
                className="rounded-md p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          {/* Фотография */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-3">
            <img
              src={images[imageIndex].src}
              alt={images[imageIndex].label}
              className="max-h-full max-w-full object-contain"
            />

            {/* Предыдущая фотография */}
            <button
              onClick={() => switchImage(-1)}
              disabled={imageIndex === 0}
              className="absolute left-3 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-20"
            >
              <ChevronLeft className="size-6" />
            </button>

            {/* Следующая фотография */}
            <button
              onClick={() => switchImage(1)}
              disabled={imageIndex === 1}
              className="absolute right-3 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-20"
            >
              <ChevronRight className="size-6" />
            </button>
          </div>

          {/* Нижняя навигация */}
          <div className="flex h-14 shrink-0 items-center justify-center gap-3">
            <button
              onClick={() => setImageIndex(0)}
              className={`rounded-md px-4 py-1.5 text-xs transition ${
                imageIndex === 0
                  ? "bg-white text-black"
                  : "text-white/60 hover:bg-white/10"
              }`}
            >
              Исходник
            </button>

            <button
              onClick={() => setImageIndex(1)}
              className={`rounded-md px-4 py-1.5 text-xs transition ${
                imageIndex === 1
                  ? "bg-white text-black"
                  : "text-white/60 hover:bg-white/10"
              }`}
            >
              Генерация
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
