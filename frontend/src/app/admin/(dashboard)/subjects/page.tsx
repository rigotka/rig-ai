"use client";

import { useEffect, useRef, useState } from "react";
import {
  MoreHorizontal,
  Pencil,
  Trash2,
  Plus,
  Loader2,
  ImagePlus,
  X,
} from "lucide-react";
import NextImage from "next/image";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import * as subjectsApi from "@/lib/api/admin/subjects";
import { Subject } from "@/lib/types";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type DialogMode = "create" | "edit" | "view";

type SubjectForm = {
  name: string;
  tag: string;
  gender: number;
  positivePrompt: string;
  negativePrompt: string;
  referenceImage: File | null;
};

const emptyForm: SubjectForm = {
  name: "",
  tag: "",
  gender: 0,
  positivePrompt: "",
  negativePrompt: "",
  referenceImage: null,
};

export default function SubjectsAdmin() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loadedImages, setLoadedImages] = useState<string[]>([]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<DialogMode>("create");

  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [form, setForm] = useState<SubjectForm>(emptyForm);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!form.referenceImage) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(form.referenceImage);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [form.referenceImage]);

  const loadSubjects = async () => {
    try {
      const data = await subjectsApi.getAll();
      setSubjects(data);
    } catch (error) {
      console.error("Failed to load subjects:", error);
    }
  };

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        setLoading(true);
        await loadSubjects();
      } finally {
        setLoading(false);
      }
    };

    fetchSubjects();
  }, []);

  const handleImageChange = (file?: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Выберите файл изображения.");
      return;
    }

    setForm((prev) => ({
      ...prev,
      referenceImage: file,
    }));

    setError("");
  };

  const removeSelectedImage = () => {
    setForm((prev) => ({
      ...prev,
      referenceImage: null,
    }));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const openCreateDialog = () => {
    setSelectedSubject(null);
    setForm(emptyForm);
    setError("");
    setDialogMode("create");
    setDialogOpen(true);
  };

  const openEditDialog = (subject: Subject) => {
    setSelectedSubject(subject);

    setForm({
      name: subject.name,
      tag: subject.tag,
      gender: subject.gender,
      positivePrompt: subject.positivePrompt,
      negativePrompt: subject.negativePrompt,
      referenceImage: null,
    });

    setError("");
    setDialogMode("edit");
    setDialogOpen(true);
  };

  const openViewDialog = (subject: Subject) => {
    setSelectedSubject(subject);
    setError("");
    setDialogMode("view");
    setDialogOpen(true);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      const formData = new FormData();

      formData.append("Name", form.name);
      formData.append("Tag", form.tag);
      formData.append("Gender", String(form.gender));
      formData.append("PositivePrompt", form.positivePrompt);
      formData.append("NegativePrompt", form.negativePrompt);

      if (form.referenceImage) {
        formData.append("ReferenceImage", form.referenceImage);
      }

      if (dialogMode === "create") {
        await subjectsApi.create(formData);
      } else if (dialogMode === "edit" && selectedSubject) {
        await subjectsApi.update(selectedSubject.id, formData);
      }

      setDialogOpen(false);
      await loadSubjects();
    } catch (error) {
      console.error("Failed to save subject:", error);
      setError("Не удалось сохранить тематику. Попробуйте ещё раз.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (subject: Subject) => {
    try {
      await subjectsApi.remove(subject.id);
      await loadSubjects();
    } catch (error) {
      console.error("Failed to delete subject:", error);
    }
  };

  const isReadOnly = dialogMode === "view";

  const getGenderLabel = (gender: number) => {
    switch (gender) {
      case 0:
        return "Любой";
      case 1:
        return "Мужской";
      case 2:
        return "Женский";
      default:
        return "Не указан";
    }
  };

  return (
    <div className="p-4 sm:p-6">
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[110px]">Референс</TableHead>
              <TableHead>Название</TableHead>
              <TableHead>Тэг</TableHead>
              <TableHead>Пол</TableHead>
              <TableHead className="w-[60px]" />
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center">
                  <Loader2 className="mx-auto h-6 w-6 animate-spin text-muted-foreground" />
                </TableCell>
              </TableRow>
            ) : subjects.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-32 text-center text-muted-foreground"
                >
                  Тематики пока не добавлены
                </TableCell>
              </TableRow>
            ) : (
              subjects.map((subject) => {
                const isLoaded = loadedImages.includes(subject.id);

                return (
                  <TableRow
                    key={subject.id}
                    className="cursor-pointer"
                    onClick={() => openViewDialog(subject)}
                  >
                    <TableCell className="p-2">
                      <div className="relative w-full overflow-hidden rounded-md border bg-muted">
                        {!isLoaded && (
                          <div className="absolute inset-0 z-10 flex items-center justify-center">
                            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                          </div>
                        )}

                        <NextImage
                          src={subject.referenceUrl}
                          alt={subject.name}
                          width={300}
                          height={400}
                          unoptimized
                          onLoad={() =>
                            setLoadedImages((prev) =>
                              prev.includes(subject.id)
                                ? prev
                                : [...prev, subject.id],
                            )
                          }
                          onError={() =>
                            setLoadedImages((prev) =>
                              prev.includes(subject.id)
                                ? prev
                                : [...prev, subject.id],
                            )
                          }
                          className={`block aspect-[3/4] w-full object-cover transition-opacity duration-300 ${
                            isLoaded ? "opacity-100" : "opacity-0"
                          }`}
                        />
                      </div>
                    </TableCell>

                    <TableCell className="font-medium">
                      {subject.name}
                    </TableCell>

                    <TableCell className="text-muted-foreground">
                      {subject.tag}
                    </TableCell>

                    <TableCell className="text-muted-foreground">
                      {getGenderLabel(subject.gender)}
                    </TableCell>

                    <TableCell onClick={(event) => event.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={(event) => event.stopPropagation()}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Открыть меню</span>
                            </Button>
                          }
                        />

                        <DropdownMenuContent
                          align="end"
                          onClick={(event) => event.stopPropagation()}
                        >
                          <DropdownMenuItem
                            onClick={() => openEditDialog(subject)}
                          >
                            <Pencil className="mr-2 h-4 w-4" />
                            Редактировать
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDelete(subject)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Удалить
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      <div className="mt-4 flex justify-end">
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Добавить тематику
        </Button>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>
              {dialogMode === "create"
                ? "Новая тематика"
                : dialogMode === "edit"
                  ? "Редактирование тематики"
                  : `Название: ${selectedSubject?.name}`}
            </DialogTitle>

            <DialogDescription>
              {dialogMode === "create"
                ? "Заполните информацию о новой тематике."
                : dialogMode === "edit"
                  ? "Измените необходимые данные."
                  : `ID: ${selectedSubject?.id}`}
            </DialogDescription>
          </DialogHeader>

          {isReadOnly && selectedSubject ? (
            <div className="space-y-5">
              <div className="flex justify-center">
                <div className="relative aspect-[3/4] w-48 overflow-hidden rounded-md border bg-muted">
                  <NextImage
                    src={selectedSubject.referenceUrl}
                    alt={selectedSubject.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Тэг</p>
                  <p className="font-medium">{selectedSubject.tag}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Пол</p>
                  <p className="font-medium">
                    {getGenderLabel(selectedSubject.gender)}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Positive Prompt</Label>
                <div className="rounded-md border bg-muted/30 p-3 text-sm whitespace-pre-wrap">
                  {selectedSubject.positivePrompt}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Negative Prompt</Label>
                <div className="rounded-md border bg-muted/30 p-3 text-sm whitespace-pre-wrap">
                  {selectedSubject.negativePrompt}
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject-name">Название</Label>
                <Input
                  id="subject-name"
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Например, Космическая тематика"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="subject-tag">Тэг</Label>
                  <Input
                    id="subject-tag"
                    value={form.tag}
                    onChange={(event) =>
                      setForm({ ...form, tag: event.target.value })
                    }
                    placeholder="space"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject-gender">Пол</Label>

                  <Select
                    value={String(form.gender)}
                    onValueChange={(value) =>
                      setForm({ ...form, gender: Number(value) })
                    }
                  >
                    <SelectTrigger id="subject-gender" className="w-full">
                      <SelectValue>{getGenderLabel(form.gender)}</SelectValue>
                    </SelectTrigger>

                    <SelectContent alignItemWithTrigger={false}>
                      <SelectItem value="0">Любой</SelectItem>
                      <SelectItem value="1">Мужской</SelectItem>
                      <SelectItem value="2">Женский</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="positive-prompt">Positive Prompt</Label>
                <Textarea
                  id="positive-prompt"
                  value={form.positivePrompt}
                  onChange={(event) =>
                    setForm({ ...form, positivePrompt: event.target.value })
                  }
                  rows={4}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="negative-prompt">Negative Prompt</Label>
                <Textarea
                  id="negative-prompt"
                  value={form.negativePrompt}
                  onChange={(event) =>
                    setForm({ ...form, negativePrompt: event.target.value })
                  }
                  rows={4}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Референсное изображение</Label>

                <div
                  onDragOver={(event) => {
                    event.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={(event) => {
                    event.preventDefault();
                    setIsDragging(false);
                  }}
                  onDrop={(event) => {
                    event.preventDefault();
                    setIsDragging(false);
                    handleImageChange(event.dataTransfer.files?.[0]);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`relative flex h-40 cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-md border-2 border-dashed transition-colors ${
                    isDragging
                      ? "border-primary bg-primary/10"
                      : "border-muted-foreground/25 bg-muted/20 hover:bg-muted/50"
                  }`}
                >
                  {previewUrl ? (
                    <>
                      <NextImage
                        src={previewUrl}
                        alt="Предпросмотр изображения"
                        fill
                        unoptimized
                        className="object-contain p-2"
                      />

                      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-background/90 px-3 py-2">
                        <span className="max-w-[80%] truncate text-xs font-medium">
                          {form.referenceImage?.name}
                        </span>

                        <button
                          type="button"
                          className="text-muted-foreground hover:text-destructive"
                          onClick={(event) => {
                            event.stopPropagation();
                            removeSelectedImage();
                          }}
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <ImagePlus className="h-8 w-8 text-muted-foreground" />

                      <span className="text-sm font-medium">
                        {isDragging
                          ? "Отпустите изображение"
                          : "Перетащите изображение сюда"}
                      </span>

                      <span className="text-xs text-muted-foreground">
                        или нажмите для выбора файла
                      </span>
                    </>
                  )}
                </div>

                <Input
                  ref={fileInputRef}
                  id="reference-image"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) =>
                    handleImageChange(event.target.files?.[0])
                  }
                  required={dialogMode === "create" && !form.referenceImage}
                />
              </div>

              {error && <p className="text-sm text-destructive">{error}</p>}

              <DialogFooter>
                <Button type="submit" disabled={saving}>
                  {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {dialogMode === "create" ? "Создать" : "Сохранить"}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDialogOpen(false)}
                  disabled={saving}
                >
                  Отмена
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
