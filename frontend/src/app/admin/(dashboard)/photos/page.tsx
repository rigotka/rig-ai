"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Image as ImageIcon,
  MapPin,
  School,
  CalendarDays,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SourceStatus = "Uploaded" | "Processing" | "Ready" | "Purchased";

type Photo = {
  id: number;
  name: string;
  status: SourceStatus;
};

type PhotoSession = {
  id: number;
  city: string;
  school: string;
  className: string;
  uploadedAt: string;
  photos: Photo[];
};

const statusConfig: Record<SourceStatus, { label: string; className: string }> =
  {
    Uploaded: {
      label: "Загружена",
      className: "bg-slate-100 text-slate-700 hover:bg-slate-100",
    },
    Processing: {
      label: "На обработке",
      className: "bg-blue-100 text-blue-700 hover:bg-blue-100",
    },
    Ready: {
      label: "Готова к выдаче",
      className: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100",
    },
    Purchased: {
      label: "Куплена",
      className: "bg-violet-100 text-violet-700 hover:bg-violet-100",
    },
  };

const statusFilters = [
  { value: "all", label: "Все фотографии" },
  { value: "Uploaded", label: "Загруженные" },
  { value: "Processing", label: "На обработке" },
  { value: "Ready", label: "Готовые к выдаче" },
  { value: "Purchased", label: "Купленные" },
];

const mockSessions: PhotoSession[] = [
  {
    id: 1,
    city: "Москва",
    school: "Школа №12",
    className: "4А",
    uploadedAt: "20.12.2026",
    photos: [
      { id: 1, name: "IMG_1024.jpg", status: "Uploaded" },
      { id: 2, name: "IMG_1025.jpg", status: "Processing" },
      { id: 3, name: "IMG_1026.jpg", status: "Ready" },
      { id: 4, name: "IMG_1027.jpg", status: "Purchased" },
      { id: 5, name: "IMG_1028.jpg", status: "Ready" },
      { id: 6, name: "IMG_1029.jpg", status: "Uploaded" },
      { id: 7, name: "IMG_1030.jpg", status: "Processing" },
      { id: 8, name: "IMG_1031.jpg", status: "Ready" },
      { id: 9, name: "IMG_1032.jpg", status: "Purchased" },
      { id: 10, name: "IMG_1033.jpg", status: "Ready" },
      { id: 11, name: "IMG_1034.jpg", status: "Ready" },
      { id: 12, name: "IMG_1035.jpg", status: "Processing" },
    ],
  },
  {
    id: 2,
    city: "Казань",
    school: "Лицей №5",
    className: "2Б",
    uploadedAt: "19.12.2026",
    photos: [
      { id: 13, name: "IMG_2001.jpg", status: "Ready" },
      { id: 14, name: "IMG_2002.jpg", status: "Ready" },
      { id: 15, name: "IMG_2003.jpg", status: "Purchased" },
      { id: 16, name: "IMG_2004.jpg", status: "Processing" },
      { id: 17, name: "IMG_2005.jpg", status: "Uploaded" },
      { id: 18, name: "IMG_2006.jpg", status: "Ready" },
    ],
  },
  {
    id: 3,
    city: "Самара",
    school: "Школа №8",
    className: "3В",
    uploadedAt: "18.12.2026",
    photos: [
      { id: 19, name: "IMG_3001.jpg", status: "Processing" },
      { id: 20, name: "IMG_3002.jpg", status: "Processing" },
      { id: 21, name: "IMG_3003.jpg", status: "Ready" },
      { id: 22, name: "IMG_3004.jpg", status: "Uploaded" },
    ],
  },
];

export default function SourcesAdmin() {
  const [sessions] = useState(mockSessions);
  const [selectedSessionId, setSelectedSessionId] = useState<number | null>(
    null,
  );

  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("all");
  const [selectedSchool, setSelectedSchool] = useState("all");
  const [photoStatus, setPhotoStatus] = useState("all");

  const selectedSession = sessions.find(
    (session) => session.id === selectedSessionId,
  );

  const cities = useMemo(() => {
    return [...new Set(sessions.map((session) => session.city))].sort();
  }, [sessions]);

  const schools = useMemo(() => {
    const filtered = sessions.filter(
      (session) => selectedCity === "all" || session.city === selectedCity,
    );

    return [...new Set(filtered.map((session) => session.school))].sort();
  }, [sessions, selectedCity]);

  const filteredSessions = useMemo(() => {
    return sessions.filter((session) => {
      const matchesSearch = [session.city, session.school, session.className]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCity =
        selectedCity === "all" || session.city === selectedCity;

      const matchesSchool =
        selectedSchool === "all" || session.school === selectedSchool;

      return matchesSearch && matchesCity && matchesSchool;
    });
  }, [sessions, search, selectedCity, selectedSchool]);

  const filteredPhotos = useMemo(() => {
    if (!selectedSession) return [];

    return selectedSession.photos.filter(
      (photo) => photoStatus === "all" || photo.status === photoStatus,
    );
  }, [selectedSession, photoStatus]);

  const getCounts = (photos: Photo[]) => ({
    total: photos.length,
    uploaded: photos.filter((p) => p.status === "Uploaded").length,
    processing: photos.filter((p) => p.status === "Processing").length,
    ready: photos.filter((p) => p.status === "Ready").length,
    purchased: photos.filter((p) => p.status === "Purchased").length,
  });

  const totalCounts = getCounts(sessions.flatMap((s) => s.photos));

  const openSession = (id: number) => {
    setSelectedSessionId(id);
    setPhotoStatus("all");
  };

  const closeSession = () => {
    setSelectedSessionId(null);
    setPhotoStatus("all");
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedCity("all");
    setSelectedSchool("all");
  };

  const hasActiveFilters =
    search !== "" || selectedCity !== "all" || selectedSchool !== "all";

  return (
    <div className="space-y-4 p-4 sm:p-6">
      {!selectedSession ? (
        <>
          {/* Общая статистика */}
          <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-5">
            <StatCard title="Всего фотографий" value={totalCounts.total} />
            <StatCard title="Загружены" value={totalCounts.uploaded} />
            <StatCard title="На обработке" value={totalCounts.processing} />
            <StatCard title="Готовы" value={totalCounts.ready} />
            <StatCard title="Куплены" value={totalCounts.purchased} />
          </div>

          {/* Список фотосессий */}
          <Card className="shadow-none">
            <CardHeader className="space-y-3 pb-3">
              <div>
                <CardTitle className="text-base">Фотосессии</CardTitle>
                <CardDescription className="mt-1">
                  Выберите класс, чтобы просмотреть его фотографии.
                </CardDescription>
              </div>

              {/* Поиск и фильтры */}
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative min-w-0 flex-1">
                  <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                  <Input
                    placeholder="Поиск по городу, школе или классу..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="h-9 pl-9"
                  />
                </div>

                {/* <Select
                  value={selectedCity}
                  onValueChange={(value) => {
                    setSelectedCity(value);
                    setSelectedSchool("all");
                  }}
                >
                  <SelectTrigger className="h-9 w-full sm:w-[160px]">
                    <SelectValue>
                      {selectedCity === "all" ? "Все города" : selectedCity}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все города</SelectItem>
                    {cities.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select> */}

                <Select
                  value={selectedSchool}
                  // onValueChange={setSelectedSchool}
                >
                  <SelectTrigger className="h-9 w-full sm:w-[180px]">
                    <SelectValue>
                      {selectedSchool === "all" ? "Все школы" : selectedSchool}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все школы</SelectItem>
                    {schools.map((school) => (
                      <SelectItem key={school} value={school}>
                        {school}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button
                  variant="ghost"
                  size="sm"
                  className={`h-9 shrink-0 ${
                    hasActiveFilters ? "visible" : "invisible"
                  }`}
                  onClick={resetFilters}
                  disabled={!hasActiveFilters}
                  tabIndex={hasActiveFilters ? 0 : -1}
                >
                  Сбросить
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-2.5">
              {filteredSessions.length > 0 ? (
                filteredSessions.map((session) => {
                  const counts = getCounts(session.photos);

                  return (
                    <button
                      key={session.id}
                      type="button"
                      onClick={() => openSession(session.id)}
                      className="w-full rounded-lg border p-3 text-left transition-colors hover:bg-muted/40"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0 space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-semibold">
                              {session.city} · {session.school}
                            </h3>
                            <Badge variant="secondary">
                              {session.className}
                            </Badge>
                          </div>

                          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                              <MapPin className="size-3.5" />
                              {session.city}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <School className="size-3.5" />
                              {session.school}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <CalendarDays className="size-3.5" />
                              {session.uploadedAt}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <div className="text-left sm:text-right">
                            <p className="text-lg font-semibold tabular-nums">
                              {counts.total}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              фотографий
                            </p>
                          </div>

                          <ChevronRight className="size-4 text-muted-foreground" />
                        </div>
                      </div>

                      {/* Статистика статусов */}
                      <div className="mt-3 space-y-1.5">
                        <div className="flex h-1.5 overflow-hidden rounded-full bg-muted">
                          {counts.uploaded > 0 && (
                            <div
                              className="bg-slate-400"
                              style={{
                                width: `${(counts.uploaded / counts.total) * 100}%`,
                              }}
                            />
                          )}
                          {counts.processing > 0 && (
                            <div
                              className="bg-blue-500"
                              style={{
                                width: `${(counts.processing / counts.total) * 100}%`,
                              }}
                            />
                          )}
                          {counts.ready > 0 && (
                            <div
                              className="bg-emerald-500"
                              style={{
                                width: `${(counts.ready / counts.total) * 100}%`,
                              }}
                            />
                          )}
                          {counts.purchased > 0 && (
                            <div
                              className="bg-violet-500"
                              style={{
                                width: `${(counts.purchased / counts.total) * 100}%`,
                              }}
                            />
                          )}
                        </div>

                        <div className="flex flex-wrap gap-x-4 gap-y-1">
                          <StatusCount
                            label="Загружено"
                            count={counts.uploaded}
                            color="bg-slate-400"
                          />
                          <StatusCount
                            label="Обработка"
                            count={counts.processing}
                            color="bg-blue-500"
                          />
                          <StatusCount
                            label="Готово"
                            count={counts.ready}
                            color="bg-emerald-500"
                          />
                          <StatusCount
                            label="Куплено"
                            count={counts.purchased}
                            color="bg-violet-500"
                          />
                        </div>
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
                  <Search className="size-8 opacity-40" />
                  <p>Фотосессии не найдены</p>
                  {hasActiveFilters && (
                    <Button variant="link" size="sm" onClick={resetFilters}>
                      Сбросить фильтры
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      ) : (
        <>
          {/* Просмотр фотосессии */}
          <div className="space-y-3">
            <Button
              variant="ghost"
              size="sm"
              className="-ml-3"
              onClick={closeSession}
            >
              <ArrowLeft className="mr-2 size-4" />
              Все фотосессии
            </Button>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-semibold tracking-tight">
                  {selectedSession.school}
                </h1>
                <Badge variant="secondary">{selectedSession.className}</Badge>
              </div>

              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-3.5" />
                  {selectedSession.city}
                </span>
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" />
                  {selectedSession.uploadedAt}
                </span>
                <span className="flex items-center gap-1.5">
                  <ImageIcon className="size-3.5" />
                  {selectedSession.photos.length} фотографий
                </span>
              </div>
            </div>
          </div>

          {/* Фильтры и галерея */}
          <Card className="shadow-none">
            <CardHeader className="space-y-3 pb-3">
              <div>
                <CardTitle className="text-base">Фотографии</CardTitle>
                <CardDescription>
                  Просмотр исходников и их текущих статусов.
                </CardDescription>
              </div>

              <div className="flex flex-wrap gap-2">
                {statusFilters.map((filter) => {
                  const count =
                    filter.value === "all"
                      ? selectedSession.photos.length
                      : selectedSession.photos.filter(
                          (p) => p.status === filter.value,
                        ).length;

                  return (
                    <Button
                      key={filter.value}
                      variant={
                        photoStatus === filter.value ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => setPhotoStatus(filter.value)}
                    >
                      {filter.label}
                      <span className="ml-1 opacity-70">{count}</span>
                    </Button>
                  );
                })}
              </div>
            </CardHeader>

            <CardContent>
              {filteredPhotos.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {filteredPhotos.map((photo) => (
                    <div
                      key={photo.id}
                      className="group overflow-hidden rounded-lg border"
                    >
                      <div className="relative flex aspect-square items-center justify-center bg-muted">
                        <ImageIcon className="size-10 text-muted-foreground/40" />

                        <Badge
                          variant="secondary"
                          className={`absolute bottom-2 left-2 ${statusConfig[photo.status].className}`}
                        >
                          {statusConfig[photo.status].label}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-2 p-2.5">
                        <ImageIcon className="size-3.5 shrink-0 text-muted-foreground" />
                        <span className="truncate text-xs font-medium">
                          {photo.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-40 flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
                  <ImageIcon className="size-8 opacity-40" />
                  Нет фотографий с таким статусом
                </div>
              )}

              <div className="mt-4 border-t pt-3">
                <p className="text-xs text-muted-foreground">
                  Показано {filteredPhotos.length} из{" "}
                  {selectedSession.photos.length} фотографий
                </p>
              </div>
            </CardContent>
          </Card>
        </>
      )}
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

function StatusCount({
  label,
  count,
  color,
}: {
  label: string;
  count: number;
  color: string;
}) {
  return (
    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <span className={`size-2 rounded-full ${color}`} />
      {label}: {count}
    </span>
  );
}
