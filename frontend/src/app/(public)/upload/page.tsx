"use client";

import { ArrowLeft, Check } from "lucide-react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { useEffect, useState } from "react";
import UploadPhotos from "@/components/individual-order/upload-photos";
import { Gender, Preview, Subject } from "@/lib/types";
import Subjects from "@/components/individual-order/subjects";
import { getAll } from "@/lib/api/public/main-page";
import Order from "@/components/individual-order/order";

const steps = ["Фотографии", "Образы", "Контакт и итог"] as const;

export default function IndividualOrderPage() {
  const [step, setStep] = useState<number>(0);

  const [photos, setPhotos] = useState<Preview[]>([]);

  const [gender, setGender] = useState<Gender>(1);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [subjectsError, setSubjectsError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    async function loadSubjects() {
      try {
        const data = await getAll();

        setSubjects(data);
      } catch {
        setSubjectsError("Не удалось загрузить образы.");
      }
    }

    loadSubjects();
  }, [retryCount]);

  function goToStep(next: number) {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function retrySubjects() {
    setSubjectsError("");
    setRetryCount((previous) => previous + 1);
  }

  function canContinue() {
    if (step === 0) {
      return photos.length > 0;
    }
    if (step === 1) {
      return selectedIds.length > 0;
    }
  }

  function renderContent() {
    switch (step) {
      case 0:
        return (
          <UploadPhotos
            photos={photos}
            onPhotosChange={(photos: Preview[]) => {
              setPhotos(photos);
            }}
          />
        );
      case 1:
        return (
          <Subjects
            gender={gender}
            subjects={subjects}
            selectedIds={selectedIds}
            error={subjectsError}
            onSelectedIdsChange={setSelectedIds}
            onRetry={retrySubjects}
            onGenderChange={setGender}
          />
        );
      case 2:
        return (
          <Order
            gender={gender}
            photos={photos}
            selectedSubjects={subjects.filter((subject) =>
              selectedIds.includes(subject.id),
            )}
            onChangeStep={goToStep}
            onSubmit={(contact: string) => {
              console.log(photos);
              console.log(selectedIds);
              console.log(contact);
            }}
          />
        );
    }
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-4 sm:px-8 sm:py-4">
      <Link
        href="/"
        className={buttonVariants({
          variant: "ghost",
          className: "-ml-2 mb-7 px-2",
        })}
      >
        <ArrowLeft className="size-4" /> На главную
      </Link>
      <nav aria-label="Этапы оформления">
        <ol className="grid grid-cols-3 gap-3 sm:gap-6">
          {steps.map((label, index) => (
            <li key={label} className="min-w-0">
              <button
                type="button"
                aria-current={step === index ? "step" : undefined}
                disabled={index >= step}
                onClick={() => goToStep(index)}
                className="group flex w-full flex-col gap-2 text-left disabled:cursor-default"
              >
                <span
                  className={`h-0.5 w-full rounded-full ${index <= step ? "bg-foreground" : "bg-border"}`}
                />
                <span
                  className={`flex items-center gap-1.5 text-xs sm:text-sm ${index === step ? "font-medium text-foreground" : "text-muted-foreground"}`}
                >
                  {index < step ? (
                    <Check className="size-3.5 shrink-0" />
                  ) : (
                    <span className="tabular-nums">{index + 1}.</span>
                  )}
                  <span>{label}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mt-8">{renderContent()}</div>

      <div className="mt-8 flex justify-end">
        {step < 2 && (
          <Button
            size="lg"
            className="ml-auto h-11 flex-1 px-6 sm:flex-none"
            disabled={!canContinue()}
            onClick={() => goToStep(step + 1)}
          >
            Продолжить
          </Button>
        )}
      </div>
    </div>
  );
}
