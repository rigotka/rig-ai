"use client";

import { useEffect, useState } from "react";
import {
  Play,
  Clock3,
  CheckCircle2,
  Loader2,
  Images,
  Sparkles,
  ChevronDown,
  MapPin,
  School,
  CalendarDays,
  ArrowRight,
  MoreHorizontal,
  Settings2,
  CircleHelp,
  Zap,
  Check,
  Search,
  ImageIcon,
} from "lucide-react";
import NextImage from "next/image";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import * as subjectsApi from "@/lib/api/admin/subjects";
import { Subject } from "@/lib/types";

const sessions = [
  {
    id: 1,
    city: "Москва",
    school: "Школа №12",
    className: "4А",
    date: "20.12.2026",
    photos: 128,
    status: "Ready",
  },
  {
    id: 2,
    city: "Казань",
    school: "Лицей №5",
    className: "2Б",
    date: "19.12.2026",
    photos: 84,
    status: "Ready",
  },
  {
    id: 3,
    city: "Самара",
    school: "Школа №8",
    className: "3В",
    date: "18.12.2026",
    photos: 96,
    status: "Ready",
  },
];

const jobs = [
  {
    id: 1,
    school: "Школа №12",
    className: "4А",
    city: "Москва",
    theme: "Новогодняя",
    total: 128,
    completed: 76,
    failed: 2,
    status: "processing",
  },
  {
    id: 2,
    school: "Школа №5",
    className: "2Б",
    city: "Белград",
    theme: "Космос",
    total: 96,
    completed: 0,
    failed: 0,
    status: "pending",
  },
  {
    id: 3,
    school: "Школа №3",
    className: "5А",
    city: "Самара",
    theme: "Школьная",
    total: 96,
    completed: 96,
    failed: 0,
    status: "completed",
  },
];

export default function GenerationsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [subjectsLoading, setSubjectsLoading] = useState(true);
  const [subjectsError, setSubjectsError] = useState("");

  const [selectedSession, setSelectedSession] = useState("1");
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [model, setModel] = useState("nano-banana");
  const [priority, setPriority] = useState("normal");
  const [search, setSearch] = useState("");

  // Загрузка тематик с сервера
  useEffect(() => {
    const loadSubjects = async () => {
      try {
        setSubjectsLoading(true);
        setSubjectsError("");

        const data = await subjectsApi.getAll();
        setSubjects(data);
      } catch (error) {
        console.error("Failed to load subjects:", error);
        setSubjectsError("Не удалось загрузить тематики.");
      } finally {
        setSubjectsLoading(false);
      }
    };

    loadSubjects();
  }, []);

  const currentSession = sessions.find(
    (session) => session.id.toString() === selectedSession,
  );

  const toggleTheme = (id: string) => {
    setSelectedThemes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const filteredSessions = sessions.filter((session) =>
    [session.city, session.school, session.className]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const totalTasks = (currentSession?.photos ?? 0) * selectedThemes.length;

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
    <div className="space-y-4 p-4 sm:p-6">
      {/* Заголовок */}
      {/* <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Генерация</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Запуск AI-обработки фотографий и управление очередью генераций.
          </p>
        </div>

        <Button variant="outline" size="sm" className="h-9 self-start">
          <Settings2 className="mr-2 size-4" />
          Настройки
        </Button>
      </div> */}

      {/* Статистика */}
      {/* <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
        <StatCard title="Ожидают генерации" value={12} color="text-amber-600" />
        <StatCard title="В обработке" value={3} color="text-blue-600" />
        <StatCard
          title="Создано фотографий"
          value={248}
          color="text-emerald-600"
        />
        <StatCard title="Ошибки" value={2} color="text-red-600" />
      </div> */}

      {/* Основная область */}
      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-4">
          {/* Выбор фотосессии */}
          <Card className="shadow-none">
            <CardHeader className="space-y-1 pb-3">
              <CardTitle className="text-base">1. Выбор фотосессии</CardTitle>
              <CardDescription>
                Выберите фотосессию, фотографии которой нужно обработать.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                <Input
                  placeholder="Поиск по городу, школе или классу..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-9 pl-9"
                />
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {filteredSessions.map((session) => {
                  const isSelected = selectedSession === session.id.toString();

                  return (
                    <button
                      key={session.id}
                      type="button"
                      onClick={() => setSelectedSession(session.id.toString())}
                      className={`rounded-lg border p-3 text-left transition-colors ${
                        isSelected
                          ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                          : "hover:bg-muted/40"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted">
                            <School className="size-4 text-muted-foreground" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold">
                              {session.city} · {session.school}
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {session.className} класс
                            </p>
                          </div>
                        </div>

                        {isSelected && (
                          <div className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                            <Check className="size-3" />
                          </div>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Images className="size-3.5" />
                          {session.photos} фото
                        </span>
                        <span className="flex items-center gap-1">
                          <CalendarDays className="size-3.5" />
                          {session.date}
                        </span>
                      </div>

                      <div className="mt-3 border-t pt-2.5">
                        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                          <CheckCircle2 className="mr-1 size-3" />
                          Готова к генерации
                        </Badge>
                      </div>
                    </button>
                  );
                })}
              </div>

              {filteredSessions.length === 0 && (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  Фотосессии не найдены.
                </p>
              )}

              <p className="text-xs text-muted-foreground">
                Доступны фотосессии с загруженными исходниками.
              </p>
            </CardContent>
          </Card>

          {/* Выбор тематик */}
          <Card className="shadow-none">
            <CardHeader className="space-y-1 pb-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base">2. Выбор тематик</CardTitle>
                  <CardDescription className="mt-1">
                    Выберите одну или несколько тематик для обработки
                    фотографий.
                  </CardDescription>
                </div>

                {!subjectsLoading && subjects.length > 0 && (
                  <Badge variant="secondary" className="shrink-0">
                    {selectedThemes.length} / {subjects.length}
                  </Badge>
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              {subjectsLoading ? (
                <div className="flex h-36 items-center justify-center">
                  <Loader2 className="size-6 animate-spin text-muted-foreground" />
                </div>
              ) : subjectsError ? (
                <div className="flex h-36 flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
                  <ImageIcon className="size-8 opacity-40" />
                  <p>{subjectsError}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={async () => {
                      try {
                        setSubjectsLoading(true);
                        setSubjectsError("");
                        const data = await subjectsApi.getAll();
                        setSubjects(data);
                      } catch (error) {
                        console.error("Failed to load subjects:", error);
                        setSubjectsError("Не удалось загрузить тематики.");
                      } finally {
                        setSubjectsLoading(false);
                      }
                    }}
                  >
                    Повторить
                  </Button>
                </div>
              ) : subjects.length === 0 ? (
                <div className="flex h-36 flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Sparkles className="size-8 opacity-40" />
                  <p>Тематики пока не добавлены.</p>
                  <p className="text-xs">
                    Сначала добавьте тематики в соответствующем разделе.
                  </p>
                </div>
              ) : (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {subjects.map((subject) => {
                    const isSelected = selectedThemes.includes(subject.id);

                    return (
                      <button
                        key={subject.id}
                        type="button"
                        onClick={() => toggleTheme(subject.id)}
                        className={`flex min-w-0 items-center gap-3 rounded-lg border p-2.5 text-left transition-colors ${
                          isSelected
                            ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                            : "hover:bg-muted/40"
                        }`}
                      >
                        {/* Референсное изображение тематики */}
                        <div className="relative size-[76px] shrink-0 overflow-hidden rounded-md border bg-muted">
                          <NextImage
                            src={subject.referenceUrl}
                            alt={subject.name}
                            fill
                            unoptimized
                            sizes="76px"
                            className="object-cover"
                          />
                        </div>

                        {/* Информация о тематике */}
                        <div className="min-w-0 flex-1 space-y-1">
                          <p className="truncate text-sm font-semibold">
                            {subject.name}
                          </p>

                          <p className="truncate text-xs text-muted-foreground">
                            {subject.tag}
                          </p>

                          <Badge
                            variant="secondary"
                            className="text-[10px] font-normal"
                          >
                            {getGenderLabel(subject.gender)}
                          </Badge>
                        </div>

                        <Checkbox
                          checked={isSelected}
                          className="pointer-events-none shrink-0"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/50 px-3 py-2.5">
                <span className="text-xs text-muted-foreground">
                  Выбрано тематик:{" "}
                  <span className="font-semibold text-foreground">
                    {selectedThemes.length}
                  </span>
                </span>
                <span className="text-xs text-muted-foreground">
                  Можно выбрать несколько
                </span>
              </div> */}
            </CardContent>
          </Card>

          {/* Параметры */}
          {/* <Card className="shadow-none">
            <CardHeader className="space-y-1 pb-3">
              <CardTitle className="text-base">
                3. Параметры генерации
              </CardTitle>
              <CardDescription>
                Настройки обработки выбранных фотографий.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">
                    Модель генерации
                  </label>
                  <Select value={model} onValueChange={setModel}>
                    <SelectTrigger className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nano-banana">Nano Banana</SelectItem>
                      <SelectItem value="nano-banana-pro">
                        Nano Banana Pro
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium">Приоритет</label>
                  <Select value={priority} onValueChange={setPriority}>
                    <SelectTrigger className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Обычный</SelectItem>
                      <SelectItem value="high">Высокий</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-3 border-t pt-3">
                <div className="flex items-center gap-2">
                  <Checkbox id="originals" defaultChecked />
                  <label htmlFor="originals" className="cursor-pointer text-xs">
                    Сохранять оригиналы без изменений
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <Checkbox id="review" defaultChecked />
                  <label htmlFor="review" className="cursor-pointer text-xs">
                    Автоматически отправлять результаты на ревью
                  </label>
                </div>
              </div>

              <div className="flex gap-2 rounded-lg border bg-muted/30 p-3">
                <CircleHelp className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Для каждой комбинации исходной фотографии и тематики создаётся
                  отдельное задание на генерацию.
                </p>
              </div>
            </CardContent>
          </Card> */}
        </div>

        {/* Правая колонка */}
        <div className="sticky top-14 self-start z-10">
          <Card className="shadow-none">
            <CardHeader className="space-y-1 pb-3">
              <CardTitle className="text-base">Сводка запуска</CardTitle>
              <CardDescription>Параметры выбранной генерации.</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-3">
                <SummaryRow
                  label="Фотосессия"
                  value={currentSession?.school ?? "Не выбрана"}
                />
                <SummaryRow
                  label="Класс"
                  value={currentSession?.className ?? "—"}
                />
                <SummaryRow label="Город" value={currentSession?.city ?? "—"} />
                <SummaryRow
                  label="Исходных фотографий"
                  value={currentSession?.photos.toString() ?? "0"}
                />
                <SummaryRow
                  label="Выбрано тематик"
                  value={selectedThemes.length.toString()}
                />
              </div>

              <div className="border-t pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    Всего заданий
                  </span>
                  <span className="text-2xl font-semibold tabular-nums">
                    {totalTasks}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {currentSession?.photos ?? 0} фото × {selectedThemes.length}{" "}
                  тематик
                </p>
              </div>

              <Button
                className="h-9 w-full"
                disabled={
                  !selectedSession ||
                  selectedThemes.length === 0 ||
                  subjectsLoading
                }
              >
                <Play className="mr-2 size-4 fill-current" />
                Запустить генерацию
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                Задания будут добавлены в общую очередь
              </p>
            </CardContent>
          </Card>

          {/* <Card className="shadow-none">
            <CardHeader className="space-y-1 pb-3">
              <CardTitle className="text-base">Состояние очереди</CardTitle>
              <CardDescription>Текущая нагрузка генерации.</CardDescription>
            </CardHeader>

            <CardContent className="space-y-3">
              <QueueStat
                icon={Loader2}
                label="В обработке"
                value={3}
                color="text-blue-600"
              />
              <QueueStat
                icon={Clock3}
                label="В ожидании"
                value={12}
                color="text-amber-600"
              />
              <QueueStat
                icon={CheckCircle2}
                label="Завершено сегодня"
                value={248}
                color="text-emerald-600"
              />

              <div className="border-t pt-3">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Общий прогресс</span>
                  <span className="font-medium">68%</span>
                </div>
                <Progress value={68} className="h-1.5" />
              </div>

              <Button variant="outline" size="sm" className="w-full">
                Перейти к очереди
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </CardContent>
          </Card> */}

          {/* <div className="flex gap-2 rounded-lg border bg-muted/30 p-3">
            <Zap className="mt-0.5 size-4 shrink-0 text-amber-500" />
            <div>
              <p className="text-xs font-medium">Фоновая обработка</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Генерация продолжится независимо от открытой страницы.
              </p>
            </div>
          </div> */}
        </div>
      </div>

      {/* Последние генерации */}
      {/* <Card className="shadow-none">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
          <div>
            <CardTitle className="text-base">Последние генерации</CardTitle>
            <CardDescription className="mt-1">
              Состояние запущенных и завершённых заданий.
            </CardDescription>
          </div>
          <Button variant="outline" size="sm" className="h-8">
            Все генерации
            <ArrowRight className="ml-2 size-3.5" />
          </Button>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="border-b text-left text-xs text-muted-foreground">
                  <th className="pb-3 font-medium">Фотосессия</th>
                  <th className="pb-3 font-medium">Тематика</th>
                  <th className="pb-3 font-medium">Прогресс</th>
                  <th className="pb-3 font-medium">Результат</th>
                  <th className="pb-3 font-medium">Статус</th>
                  <th className="pb-3" />
                </tr>
              </thead>

              <tbody>
                {jobs.map((job) => {
                  const progress = Math.round(
                    (job.completed / job.total) * 100,
                  );

                  return (
                    <tr key={job.id} className="border-b last:border-0">
                      <td className="py-3 pr-3">
                        <p className="text-xs font-medium">{job.school}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {job.city} · {job.className}
                        </p>
                      </td>

                      <td className="py-3 pr-3">
                        <Badge variant="secondary" className="font-normal">
                          {job.theme}
                        </Badge>
                      </td>

                      <td className="py-3 pr-3">
                        <div className="w-28 space-y-1">
                          <p className="text-xs tabular-nums">{progress}%</p>
                          <Progress value={progress} className="h-1.5" />
                        </div>
                      </td>

                      <td className="py-3 pr-3">
                        <p className="text-xs font-medium tabular-nums">
                          {job.completed} / {job.total}
                        </p>
                        {job.failed > 0 && (
                          <p className="mt-1 text-xs text-red-600">
                            Ошибок: {job.failed}
                          </p>
                        )}
                      </td>

                      <td className="py-3 pr-3">
                        {job.status === "processing" && (
                          <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                            <Loader2 className="mr-1 size-3" />В процессе
                          </Badge>
                        )}
                        {job.status === "pending" && (
                          <Badge variant="secondary">
                            <Clock3 className="mr-1 size-3" />В очереди
                          </Badge>
                        )}
                        {job.status === "completed" && (
                          <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                            <CheckCircle2 className="mr-1 size-3" />
                            Завершена
                          </Badge>
                        )}
                      </td>

                      <td className="py-3 text-right">
                        <Button variant="ghost" size="icon" className="size-8">
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card> */}
    </div>
  );
}

function StatCard({
  title,
  value,
  color = "text-foreground",
}: {
  title: string;
  value: number;
  color?: string;
}) {
  return (
    <Card className="shadow-none">
      <CardContent className="flex flex-col gap-1">
        <p className="text-xs font-medium text-muted-foreground">{title}</p>
        <p
          className={`text-xl font-semibold leading-tight tabular-nums ${color}`}
        >
          {value}
        </p>
      </CardContent>
    </Card>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  );
}

function QueueStat({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <Icon className={`size-4 ${color}`} />
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <span className="text-sm font-semibold tabular-nums">{value}</span>
    </div>
  );
}
