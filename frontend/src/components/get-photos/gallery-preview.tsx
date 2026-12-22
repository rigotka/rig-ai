"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import NextImage from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { Check, ChevronLeft, ChevronRight, Plus, X } from "lucide-react";

import { Image } from "@/lib/types";
import { Button } from "../ui/button";

interface GalleryLightboxProps {
  images: Image[];
  startIndex: number;
  selectedImages: number[];
  onToggle: (id: number) => void;
  onClose: () => void;
}

export default function GalleryLightbox(props: GalleryLightboxProps) {
  const { images, startIndex, selectedImages, onToggle, onClose } = props;

  const [current, setCurrent] = useState(startIndex);

  // Основная карусель (свайпы + стрелки)
  const [mainRef, mainApi] = useEmblaCarousel({ startIndex });
  // Лента превью снизу
  const [thumbsRef, thumbsApi] = useEmblaCarousel({
    containScroll: "keepSnaps",
    dragFree: true,
  });

  const onSelect = useCallback(() => {
    if (!mainApi) return;
    const index = mainApi.selectedScrollSnap();
    setCurrent(index);
    thumbsApi?.scrollTo(index);
  }, [mainApi, thumbsApi]);

  useEffect(() => {
    if (!mainApi) return;
    onSelect();
    mainApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      mainApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [mainApi, onSelect]);

  // Клавиатура: ← → Esc
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") mainApi?.scrollPrev();
      if (e.key === "ArrowRight") mainApi?.scrollNext();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mainApi, onClose]);

  // Блокируем скролл страницы под лайтбоксом
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const currentImage = images[current];
  const isSelected = currentImage
    ? selectedImages.includes(currentImage.id)
    : false;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Просмотр фотографии"
      className="fixed inset-0 z-50 flex flex-col bg-black/95 text-white"
    >
      {/* Верхняя панель */}
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-sm text-white/70">
          {current + 1} / {images.length}
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full text-white hover:bg-white/10 hover:text-white"
          onClick={onClose}
          aria-label="Закрыть"
        >
          <X className="size-5" />
        </Button>
      </div>

      {/* Большое фото */}
      <div className="relative min-h-0 flex-1">
        <div ref={mainRef} className="h-full overflow-hidden">
          <div className="flex h-full">
            {images.map((image, i) => (
              <div
                key={image.id}
                className="relative h-full min-w-0 flex-[0_0_100%]"
              >
                <NextImage
                  src={image.url}
                  alt="Фотография из галереи"
                  fill
                  sizes="100vw"
                  priority={i === startIndex}
                  draggable={false}
                  className="select-none object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Стрелки (на телефонах скрыты — там свайпы) */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-4 top-1/2 hidden size-11 -translate-y-1/2 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white disabled:opacity-30 sm:flex"
          onClick={() => mainApi?.scrollPrev()}
          disabled={current === 0}
          aria-label="Предыдущее фото"
        >
          <ChevronLeft className="size-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-1/2 hidden size-11 -translate-y-1/2 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white disabled:opacity-30 sm:flex"
          onClick={() => mainApi?.scrollNext()}
          disabled={current === images.length - 1}
          aria-label="Следующее фото"
        >
          <ChevronRight className="size-6" />
        </Button>
      </div>

      {/* Кнопка корзины */}
      <div className="flex justify-center px-4 py-3">
        <Button
          className="w-full gap-2 rounded-xl sm:w-auto"
          variant={isSelected ? "secondary" : "default"}
          onClick={() => currentImage && onToggle(currentImage.id)}
        >
          {isSelected ? (
            <>
              <Check className="size-4" />
              <span>В корзине — убрать</span>
            </>
          ) : (
            <>
              <Plus className="size-4" />
              <span>Добавить в корзину ({currentImage?.price} руб.)</span>
            </>
          )}
        </Button>
      </div>

      {/* Превью снизу */}
      <div className="pb-4">
        <div ref={thumbsRef} className="overflow-hidden">
          <div className="flex gap-2 px-4">
            {images.map((image, i) => {
              const inCart = selectedImages.includes(image.id);
              return (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => mainApi?.scrollTo(i)}
                  aria-label={`Фото ${i + 1}`}
                  className={`relative size-16 flex-[0_0_auto] overflow-hidden rounded-lg border-2 transition-all sm:size-20 ${
                    i === current
                      ? "border-white"
                      : "border-transparent opacity-50 hover:opacity-100"
                  }`}
                >
                  <NextImage
                    src={image.url}
                    alt=""
                    fill
                    sizes="80px"
                    draggable={false}
                    className="object-cover"
                  />
                  {inCart && (
                    <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-primary">
                      <Check className="size-3 text-white" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
