"use client";

import Image from "next/image";
import { useRef } from "react";
import { Check, ImageIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { Gender, Subject } from "@/lib/types";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

const pricePerSubject = 250;

const genders: { value: Gender; label: string }[] = [
  { value: 1, label: "Мальчик" },
  { value: 2, label: "Девочка" },
];

interface SubjectsProps {
  gender: Gender;
  subjects: Subject[];
  selectedIds: string[];
  error: string;
  onSelectedIdsChange: (ids: string[]) => void;
  onGenderChange: (gender: Gender) => void;
  onRetry: () => void;
}

export default function Subjects(props: SubjectsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const availableSubjects = props.subjects.filter(
    (subject) => subject.gender === 0 || subject.gender === props.gender,
  );

  const selectedSubjects = availableSubjects.filter((subject) =>
    props.selectedIds.includes(subject.id),
  );

  const totalPrice = selectedSubjects.length * pricePerSubject;

  const allSelected =
    availableSubjects.length > 0 &&
    selectedSubjects.length === availableSubjects.length;

  function changeGender(next: Gender) {
    props.onGenderChange(next);

    props.onSelectedIdsChange(
      props.selectedIds.filter((id) =>
        props.subjects.some(
          (subject) =>
            subject.id === id &&
            (subject.gender === 0 || subject.gender === next),
        ),
      ),
    );

    scrollRef.current?.scrollTo({
      left: 0,
      behavior: "instant",
    });
  }

  function toggleSubject(id: string) {
    props.onSelectedIdsChange(
      props.selectedIds.includes(id)
        ? props.selectedIds.filter((item) => item !== id)
        : [...props.selectedIds, id],
    );
  }

  function toggleAll() {
    props.onSelectedIdsChange(
      allSelected ? [] : availableSubjects.map((subject) => subject.id),
    );
  }

  function scroll(direction: "left" | "right") {
    const container = scrollRef.current;

    if (!container) return;

    container.scrollBy({
      left:
        direction === "left"
          ? -container.clientWidth * 0.8
          : container.clientWidth * 0.8,
      behavior: "smooth",
    });
  }

  return (
    <section className="min-w-0 space-y-5">
      <div className="space-y-1">
        <h2 className="text-xl font-medium tracking-tight">Выберите образы</h2>

        <p className="text-sm text-muted-foreground">
          Выберите понравившиеся образы для вашего ребёнка. Стоимость одного
          образа — {pricePerSubject} ₽.
        </p>
      </div>

      <div className="min-w-0">
        <div className="relative z-10 flex items-end gap-1">
          {genders.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={props.gender === item.value}
              onClick={() => changeGender(item.value)}
              className={cn(
                "-mb-px flex-1 cursor-pointer rounded-t-xl border border-border px-6 py-3 text-sm font-medium transition-colors sm:flex-none sm:px-10",
                props.gender === item.value
                  ? "border-b-background bg-background text-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/50 hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="min-w-0 space-y-5 rounded-b-xl border border-border bg-background p-4 sm:rounded-tr-xl sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-medium">Доступные образы</h3>

              {!props.error && (
                <span className="text-xs tabular-nums text-muted-foreground">
                  {availableSubjects.length}
                </span>
              )}
            </div>

            {!props.error && availableSubjects.length > 0 && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleAll}
                  className="cursor-pointer text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
                >
                  {allSelected ? "Сбросить выбор" : "Выбрать все"}
                </button>

                <div className="hidden items-center gap-1 sm:flex">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label="Предыдущие образы"
                    className="rounded-full"
                    onClick={() => scroll("left")}
                  >
                    <ChevronLeft className="size-4" />
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label="Следующие образы"
                    className="rounded-full"
                    onClick={() => scroll("right")}
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>

          {props.error ? (
            <div className="flex min-h-48 flex-col items-center justify-center gap-3 rounded-xl border border-dashed">
              <p role="alert" className="text-sm text-muted-foreground">
                {props.error}
              </p>

              <Button type="button" variant="outline" onClick={props.onRetry}>
                Повторить
              </Button>
            </div>
          ) : availableSubjects.length === 0 ? (
            <div className="flex min-h-48 flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-muted-foreground">
              <ImageIcon className="size-6" />

              <p className="text-sm">Подходящих образов пока нет</p>
            </div>
          ) : (
            <div
              ref={scrollRef}
              className="flex w-full min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {availableSubjects.map((subject) => {
                const checked = props.selectedIds.includes(subject.id);

                return (
                  <button
                    key={subject.id}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggleSubject(subject.id)}
                    className="group w-[140px] shrink-0 snap-start cursor-pointer self-start rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-[175px] lg:w-[190px]"
                  >
                    <div
                      className={cn(
                        "relative aspect-[3/4] overflow-hidden rounded-xl bg-muted ring-1 transition-all duration-200",
                        checked
                          ? "ring-2 ring-teal-500 ring-offset-2 ring-offset-background"
                          : "ring-border group-hover:ring-muted-foreground/50",
                      )}
                    >
                      {subject.referenceUrl ? (
                        <Image
                          src={subject.referenceUrl}
                          alt={subject.name}
                          fill
                          sizes="(max-width: 640px) 140px, (max-width: 1024px) 175px, 190px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <ImageIcon className="size-8 text-muted-foreground/40" />
                        </div>
                      )}

                      <span
                        className={cn(
                          "absolute right-2 top-2 flex size-7 items-center justify-center rounded-full border shadow-sm backdrop-blur-sm transition-all",
                          checked
                            ? "border-teal-500 bg-teal-500 text-white"
                            : "border-white/80 bg-black/15",
                        )}
                      >
                        {checked && (
                          <Check className="size-4" strokeWidth={2.5} />
                        )}
                      </span>
                    </div>

                    <div className="space-y-0.5 px-0.5 pt-2.5">
                      <p
                        className={cn(
                          "text-sm font-medium leading-snug transition-colors",
                          checked && "text-teal-600 dark:text-teal-400",
                        )}
                      >
                        {subject.name}
                      </p>

                      <p className="text-xs tabular-nums text-muted-foreground">
                        {pricePerSubject} ₽
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {!props.error && (
            <div className="flex items-center justify-between gap-4 border-t pt-5">
              <div className="space-y-1">
                <p className="text-sm font-medium">
                  Выбрано образов: {selectedSubjects.length}
                </p>

                <p className="text-xs text-muted-foreground">
                  {pricePerSubject} ₽ за образ
                </p>
              </div>

              <div className="text-right">
                <p className="text-xs text-muted-foreground">Итого</p>

                <p className="text-2xl font-semibold tracking-tight tabular-nums">
                  {totalPrice.toLocaleString("ru-RU")} ₽
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
