"use client";

import { useRef, useState } from "react";
import {
  Upload,
  FileSpreadsheet,
  ImagePlus,
  X,
  MapPin,
  School,
  Users,
  FileImage,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function UploadAdmin() {
  const [city, setCity] = useState("");
  const [school, setSchool] = useState("");
  const [className, setClassName] = useState("");

  const [roster, setRoster] = useState<File | null>(null);
  const [photos, setPhotos] = useState<File[]>([]);

  const rosterInputRef = useRef<HTMLInputElement>(null);
  const photosInputRef = useRef<HTMLInputElement>(null);

  const handlePhotosChange = (files: FileList | null) => {
    if (!files) return;
    setPhotos((prev) => [...prev, ...Array.from(files)]);
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  function handleUpload(): void {
    console.log("....");
  }

  return (
    <div className="p-4 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Информация о школе</CardTitle>
              <CardDescription>Укажите, для школы.</CardDescription>
              <CardDescription>
                чекбокс с загрузкой в уже сущ школу
              </CardDescription>
            </CardHeader>

            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="city">Город</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 size-4 text-muted-foreground" />
                  <Input
                    id="city"
                    placeholder="Например, Москва"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="school">Школа</Label>
                <div className="relative">
                  <School className="absolute left-3 top-3 size-4 text-muted-foreground" />
                  <Input
                    id="school"
                    placeholder="Например, Школа № 12"
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Левая карточка */}
          <div className="grid items-start gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Ведомость учеников</CardTitle>
                <CardDescription>Загрузите ведомость.</CardDescription>
              </CardHeader>

              <CardContent>
                <input
                  ref={rosterInputRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  className="hidden"
                  onChange={(e) => setRoster(e.target.files?.[0] ?? null)}
                />

                {roster ? (
                  <div className="flex items-center">
                    <div className="flex w-full items-center justify-between gap-3 rounded-lg border p-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="rounded-md bg-primary/10 p-2">
                          <FileSpreadsheet className="size-5 text-primary" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {roster.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {(roster.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setRoster(null)}
                      >
                        <X className="size-4" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => rosterInputRef.current?.click()}
                    className="flex h-44 w-full flex-col items-center justify-center rounded-lg border border-dashed text-center transition-colors hover:bg-muted/50"
                  >
                    <div className="mb-3 rounded-full bg-muted p-3">
                      <FileSpreadsheet className="size-6 text-muted-foreground" />
                    </div>
                    <p className="text-sm font-medium">Ведомость</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      XLSX, XLS или CSV
                    </p>
                  </button>
                )}
              </CardContent>
            </Card>

            {/* Правая карточка */}
            <Card>
              <CardHeader className="relative">
                <CardTitle className="text-base">Исходные фотографии</CardTitle>
                <CardDescription>Выберите фотографии.</CardDescription>
                <span className="absolute right-6 top-0 text-sm text-muted-foreground">
                  {photos.length} файлов
                </span>
              </CardHeader>

              <CardContent className="space-y-4">
                <input
                  ref={photosInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => handlePhotosChange(e.target.files)}
                />

                <button
                  type="button"
                  onClick={() => photosInputRef.current?.click()}
                  className="flex h-44 w-full flex-col items-center justify-center rounded-lg border border-dashed text-center transition-colors hover:bg-muted/50"
                >
                  <div className="mb-3 rounded-full bg-muted p-3">
                    <ImagePlus className="size-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm font-medium">Выбор фото</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Можно выбрать несколько файлов
                  </p>
                </button>

                {photos.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">
                        Выбранные фотографии
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setPhotos([])}
                      >
                        Очистить
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {photos.map((photo, index) => (
                        <div
                          key={`${photo.name}-${index}`}
                          className="flex min-w-0 items-center gap-2 rounded-lg border p-2"
                        >
                          <FileImage className="size-5 shrink-0 text-muted-foreground" />
                          <span className="flex-1 truncate text-xs">
                            {photo.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => removePhoto(index)}
                            className="text-muted-foreground hover:text-destructive"
                          >
                            <X className="size-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Сводка</CardTitle>
              <CardDescription>Информация о текущей загрузке</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-muted-foreground">Город</span>
                  <span className="text-right font-medium">
                    {city || "Не указан"}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-muted-foreground">Школа</span>
                  <span className="text-right font-medium">
                    {school || "Не указана"}
                  </span>
                </div>

                <div className="space-y-2 border-t pt-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Ведомость</span>
                    <span className="font-medium">
                      {roster ? "Загружена" : "Нет"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Фотографии</span>
                    <span className="font-medium">{photos.length}</span>
                  </div>
                </div>
              </div>

              <Button className="w-full" onClick={() => handleUpload()}>
                <Upload className="mr-2 size-4" />
                Загрузить исходники
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                Загрузка недоступна
              </p>
            </CardContent>
          </Card>

          <div className="rounded-lg border bg-muted/30 p-4">
            <div className="flex gap-2">
              <div>
                <p className="text-sm font-medium">Переделать</p>
                {/* <p className="text-sm font-medium">Важно</p> */}
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Каждая загрузка относится к отдельному классу. Для другого
                  класса необходимо создать отдельную загрузку. После загрузки
                  исходники будут доступны для дальнейшей обработки.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
