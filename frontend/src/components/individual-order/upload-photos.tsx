"use client";

import Image from "next/image";
import { Preview } from "@/lib/types";
import { ImagePlus, X } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "../ui/button";

function PortraitDiagram({
  angle,
}: {
  angle: "front" | "threeQuarter" | "blocked";
}) {
  const turned = angle === "threeQuarter";
  const blocked = angle === "blocked";

  return (
    <svg
      viewBox="0 0 100 112"
      aria-hidden="true"
      className="mx-auto h-20 w-full"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        className="text-muted-foreground"
      >
        <rect
          x="12"
          y="4"
          width="76"
          height="103"
          rx="7"
          className="fill-muted/40 stroke-border"
        />
        <path
          d="M25 24v-7h7M68 17h7v7M25 87v7h7M68 94h7v-7"
          className="stroke-border"
          strokeWidth="2"
        />
        {turned ? (
          <>
            <path d="M25 101c0-11 6-19 19-23l4-7m27 30c-1-11-8-19-22-23l-1-7" />
            <path
              d="M43 25c-9 3-13 13-12 24 1 13 11 25 24 25 10 0 18-11 19-18l-5-5 1-7c-1-12-7-23-20-23-5 0-8 2-10 4Z"
              className="fill-background"
            />
            <path
              d="M32 45c1-16 12-26 25-22 7 2 11 8 12 16-9 1-16-3-19-9-3 10-9 13-18 15Z"
              className="fill-muted"
            />
            <path d="M47 45h5m9 0h4M61 48l3 7-5 1M53 61c3 2 7 2 10 0" />
            <path d="M33 48c-5-2-7 4-2 9" />
          </>
        ) : (
          <>
            <path d="M24 101c0-11 7-20 20-23l2-7m30 30c0-11-7-20-20-23l-2-7" />
            <path
              d="M50 24c-15 0-22 11-22 24 0 15 10 28 22 28s22-13 22-28c0-13-7-24-22-24Z"
              className="fill-background"
            />
            <path
              d="M28 44c0-17 8-25 22-25 14 0 22 11 22 25-10-1-17-7-20-13-6 9-15 12-24 13Z"
              className="fill-muted"
            />
            <path d="M38 47h6m12 0h6M50 49l-2 8h4M44 63c4 3 8 3 12 0" />
            <path d="M28 48c-6-2-7 7 1 10m43-10c6-2 7 7-1 10" />
            {blocked && (
              <rect
                x="35"
                y="43"
                width="30"
                height="24"
                rx="3"
                className="fill-muted-foreground/50 stroke-muted-foreground"
              />
            )}
          </>
        )}
      </g>
      <circle
        cx="80"
        cy="99"
        r="10"
        className={blocked ? "fill-red-500" : "fill-emerald-500"}
      />
      {blocked ? (
        <path
          d="m77 96 6 6m0-6-6 6"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="m76 99 3 3 5-6"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function PhotoGuide() {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        {(
          [
            ["front", "Анфас"],
            ["threeQuarter", "В три четверти"],
            ["blocked", "Лицо закрыто"],
          ] as const
        ).map(([angle, label]) => (
          <div key={angle} className="px-1 text-center">
            <PortraitDiagram angle={angle} />
            <p className="mt-1 text-xs font-medium leading-tight">{label}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        Лицо открыто, хорошее освещение, без фильтров.
      </p>
    </div>
  );
}

interface UploadingPhotosProps {
  photos: Preview[];
  onPhotosChange: (photos: Preview[]) => void;
}

export default function UploadPhotos(props: UploadingPhotosProps) {
  const maxPhotos = 4;

  const [dragging, setDragging] = useState(false);
  const [fileError, setFileError] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const urls = useRef(new Set<string>());

  function addPhotos(files: FileList | null) {
    if (!files) return;
    const next = [...props.photos];
    const errors: string[] = [];
    for (const file of Array.from(files)) {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        errors.push("Допустимые форматы: JPG, PNG, WebP.");
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        errors.push("Размер фотографии не должен превышать 10 МБ.");
        continue;
      }
      const id = [file.name, file.size, file.lastModified].join(":");
      if (next.some((photo) => photo.id === id)) continue;
      if (next.length >= maxPhotos) {
        errors.push("Можно добавить не более 4 фотографий.");
        break;
      }
      const url = URL.createObjectURL(file);
      urls.current.add(url);
      next.push({ id, file, url });
    }
    props.onPhotosChange(next);
    setFileError([...new Set(errors)].join(" "));
  }

  function removePhoto(id: string) {
    const photo = props.photos.find((item) => item.id === id);

    if (photo) {
      URL.revokeObjectURL(photo.url);
      urls.current.delete(photo.url);
    }

    props.onPhotosChange(props.photos.filter((item) => item.id !== id));
    setFileError("");
  }

  return (
    <section className="space-y-3" aria-labelledby="photos-title">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="photos-title" className="text-xl font-medium tracking-tight">
          Загрузите фотографии
        </h2>
        <span className="shrink-0 text-sm tabular-nums text-muted-foreground">
          {props.photos.length} / {maxPhotos}
        </span>
      </div>
      <p className="text-sm text-muted-foreground">
        Добавьте от 1 до 4 фотографий ребёнка.
      </p>
      <div className="grid items-center gap-5 sm:grid-cols-2">
        <div>
          <input
            type="file"
            ref={inputRef}
            multiple
            disabled={props.photos.length >= maxPhotos}
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => {
              addPhotos(event.target.files);
              event.currentTarget.value = "";
            }}
          />
          <button
            type="button"
            disabled={props.photos.length >= maxPhotos}
            className={
              "flex min-h-32 w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-5 text-center transition-colors focus-visible:outline-ring hover:bg-muted/40 disabled:cursor-default disabled:opacity-50 " +
              (dragging ? "border-foreground bg-muted/50" : "border-border")
            }
            onClick={() => inputRef.current?.click()}
            onDragOver={(event) => {
              event.preventDefault();
              if (props.photos.length < maxPhotos) setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              if (props.photos.length < maxPhotos)
                addPhotos(event.dataTransfer.files);
            }}
          >
            <ImagePlus className="size-5 text-muted-foreground" />
            <span className="text-sm font-medium">
              {props.photos.length >= maxPhotos
                ? "Загружено 4 фотографии"
                : props.photos.length
                  ? "Добавить фотографии"
                  : "Загрузить фотографии"}
            </span>
            <span className="text-xs text-muted-foreground">
              JPG, PNG, WebP · до 10 МБ на файл
            </span>
          </button>
        </div>
        <PhotoGuide />
      </div>
      {fileError && (
        <p role="alert" className="text-sm text-destructive">
          {fileError}
        </p>
      )}
      {props.photos.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {props.photos.map((photo) => (
            <li
              key={photo.id}
              className="relative size-20 overflow-hidden rounded-md border bg-muted"
            >
              <Image
                src={photo.url}
                alt={photo.file.name}
                fill
                unoptimized
                sizes="80px"
                className="object-cover"
              />
              <Button
                type="button"
                variant="outline"
                size="icon-xs"
                aria-label={"Удалить " + photo.file.name}
                className="absolute right-1 top-1 bg-background"
                onClick={() => removePhoto(photo.id)}
              >
                <X />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
