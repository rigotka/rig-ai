"use client";

import { useRef, useState } from "react";
import {
  Upload,
  ImagePlus,
  X,
  MapPin,
  School,
  FileImage,
  Users,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function UploadReadyAdmin() {
  const [city, setCity] = useState("");
  const [school, setSchool] = useState("");
  const [className, setClassName] = useState("");
  const [useExistingSchool, setUseExistingSchool] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);

  const photosInputRef = useRef<HTMLInputElement>(null);

  const handlePhotosChange = (files: FileList | null) => {
    if (!files) return;
    setPhotos((prev) => [...prev, ...Array.from(files)]);
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  function handleUpload(): void {
    console.log({
      city,
      school,
      className,
      useExistingSchool,
      photos,
    });
  }

  return (
    <div className="p-4 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Информация о школе</CardTitle>
              <CardDescription>
                Укажите город, школу и класс, к которым относятся фотографии.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* <div className="flex items-center gap-2">
                <Checkbox
                  id="existing-school"
                  checked={useExistingSchool}
                  onCheckedChange={(checked) =>
                    setUseExistingSchool(checked === true)
                  }
                />
                <Label
                  htmlFor="existing-school"
                  className="cursor-pointer text-sm font-normal"
                >
                  Загрузить в уже существующую школу
                </Label>
              </div> */}

              <div className="grid gap-4 sm:grid-cols-2">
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

                <div className="space-y-2">
                  <Label htmlFor="class">Класс</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 size-4 text-muted-foreground" />
                    <Input
                      id="class"
                      placeholder="Например, 4А"
                      value={className}
                      onChange={(e) => setClassName(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="relative">
              <CardTitle className="text-base">Готовые фотографии</CardTitle>
              <CardDescription>
                Выберите фотографии, сгенерированные во внешнем сервисе.
              </CardDescription>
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
                onChange={(e) => {
                  handlePhotosChange(e.target.files);
                  e.target.value = "";
                }}
              />

              <button
                type="button"
                onClick={() => photosInputRef.current?.click()}
                className="flex h-44 w-full flex-col items-center justify-center rounded-lg border border-dashed text-center transition-colors hover:bg-muted/50"
              >
                <div className="mb-3 rounded-full bg-muted p-3">
                  <ImagePlus className="size-6 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium">Выбор фотографий</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Можно выбрать несколько файлов
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  JPG, PNG, WEBP
                </p>
              </button>

              {photos.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">Выбранные фотографии</p>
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

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Сводка</CardTitle>
              <CardDescription>Информация о текущей загрузке</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-muted-foreground">Тип загрузки</span>
                  <span className="text-right font-medium">
                    Готовые фотографии
                  </span>
                </div>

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

                <div className="flex justify-between gap-3">
                  <span className="text-muted-foreground">Класс</span>
                  <span className="text-right font-medium">
                    {className || "Не указан"}
                  </span>
                </div>

                <div className="space-y-2 border-t pt-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Существующая школа
                    </span>
                    <span className="font-medium">
                      {useExistingSchool ? "Да" : "Нет"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Фотографии</span>
                    <span className="font-medium">{photos.length}</span>
                  </div>
                </div>
              </div>

              <Button
                className="w-full"
                onClick={handleUpload}
                disabled={photos.length === 0}
              >
                <Upload className="mr-2 size-4" />
                Загрузить фотографии
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                Загрузка недоступна
              </p>
            </CardContent>
          </Card>

          <div className="rounded-lg border bg-muted/30 p-4">
            <div className="flex gap-2">
              <div>
                <p className="text-sm font-medium">Важно</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Загружайте готовые фотографии, предназначенные для одной
                  школы. Если фотографии относятся к разным школам или классам,
                  создайте отдельные загрузки.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
