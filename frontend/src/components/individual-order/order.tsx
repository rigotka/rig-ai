"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageIcon, Info, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { Field, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Gender, Preview, Subject } from "@/lib/types";

const pricePerSubject = 250;

const genderLabels: Record<Gender, string> = {
  1: "Мальчик",
  2: "Девочка",
};

interface OrderProps {
  photos: Preview[];
  gender: Gender;
  selectedSubjects: Subject[];
  onChangeStep: (step: number) => void;
  onSubmit: (contact: string) => void;
}

export default function Order(props: OrderProps) {
  const [contact, setContact] = useState("");

  const totalPrice = props.selectedSubjects.length * pricePerSubject;

  const canSubmit =
    contact.trim().length > 0 &&
    props.photos.length > 0 &&
    props.selectedSubjects.length > 0;

  return (
    <section className="min-w-0 space-y-8">
      <div className="space-y-1">
        <h2 className="text-xl font-medium tracking-tight">
          Оформление заказа
        </h2>

        <p className="text-sm text-muted-foreground">
          Проверьте выбранные образы и оставьте контактные данные.
        </p>
      </div>

      <div className="grid min-w-0 gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-medium">Фотографии</h3>

                <span className="text-xs tabular-nums text-muted-foreground">
                  {props.photos.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => props.onChangeStep(0)}
                className="cursor-pointer text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Изменить
              </button>
            </div>

            {props.photos.length > 0 ? (
              <ul className="flex gap-2 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {props.photos.map((photo) => (
                  <li
                    key={photo.id}
                    className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-lg bg-muted sm:w-24"
                  >
                    <Image
                      src={photo.url}
                      alt={photo.file.name}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 80px, 96px"
                      className="object-cover"
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                Фотографии не загружены
              </p>
            )}
          </div>

          <div className="border-t border-border" />

          <div className="min-w-0 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-medium">Выбранные образы</h3>

                <span className="text-xs tabular-nums text-muted-foreground">
                  {props.selectedSubjects.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => props.onChangeStep(1)}
                className="cursor-pointer text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Изменить
              </button>
            </div>

            <p className="text-xs text-muted-foreground">
              {genderLabels[props.gender]}
            </p>

            {props.selectedSubjects.length > 0 ? (
              <ul className="grid grid-cols-3 gap-x-3 gap-y-4">
                {props.selectedSubjects.map((subject) => (
                  <li key={subject.id} className="min-w-0 space-y-1.5">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                      {subject.referenceUrl ? (
                        <Image
                          src={subject.referenceUrl}
                          alt={subject.name}
                          fill
                          sizes="(max-width: 768px) 30vw, 130px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <ImageIcon className="size-6 text-muted-foreground/40" />
                        </div>
                      )}
                    </div>

                    <p className="text-xs font-medium leading-snug">
                      {subject.name}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {pricePerSubject} ₽
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">Образы не выбраны</p>
            )}
          </div>
        </div>

        <div className="min-w-0 border-t border-border pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <form
            className="space-y-6"
            onSubmit={(event) => {
              event.preventDefault();

              if (!canSubmit) return;

              props.onSubmit(contact.trim());
            }}
          >
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-base font-medium">Контактные данные</h3>

                <p className="text-sm text-muted-foreground">
                  Укажите удобный способ связи.
                </p>
              </div>

              <Field className="gap-2">
                <FieldLabel htmlFor="contact">Ваш контакт</FieldLabel>

                <Input
                  id="contact"
                  type="text"
                  required
                  value={contact}
                  onChange={(event) => setContact(event.target.value)}
                  placeholder="Почта, телефон или @username"
                  className="h-11"
                />

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Сообщим, когда фотографии будут готовы.
                </p>
              </Field>
            </div>

            <div className="space-y-4 border-t border-border pt-5">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-muted-foreground">Выбрано образов</span>

                <span className="tabular-nums">
                  {props.selectedSubjects.length}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-muted-foreground">
                  Стоимость одного образа
                </span>

                <span className="tabular-nums">{pricePerSubject} ₽</span>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                <span className="font-medium">Итого</span>

                <span className="text-2xl font-semibold tracking-tight tabular-nums">
                  {totalPrice.toLocaleString("ru-RU")} ₽
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

              <p className="text-xs leading-relaxed text-muted-foreground">
                Сейчас ничего оплачивать не нужно. Вы сможете посмотреть готовые
                фотографии и оплатить их после обработки.
              </p>
            </div>

            <Button type="submit" disabled={!canSubmit} className="h-11 w-full">
              Оформить заказ
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
