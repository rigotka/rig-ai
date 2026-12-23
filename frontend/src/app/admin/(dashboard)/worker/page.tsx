"use client";

import { useState } from "react";
import {
  Plus,
  Cpu,
  Sparkles,
  Clock,
  MoreHorizontal,
  Play,
  Pause,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon,
  GraduationCap,
  Layers3,
  Loader2,
  Activity,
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type WorkerStatus = "Running" | "Stopped" | "Error";

type WorkerTask = {
  session: string;
  school: string;
  className: string;
  subject: string;
  completed: number;
  total: number;
  progress: number;
};

type Worker = {
  id: number;
  name: string;
  provider: string;
  model: string;
  status: WorkerStatus;
  maxConcurrency: number;
  active: number;
  processed: number;
  failed: number;
  apiKey: string;
  lastActivity: string;
  currentTask: WorkerTask | null;
};

const statusConfig: Record<
  WorkerStatus,
  { label: string; className: string; dot: string }
> = {
  Running: {
    label: "Работает",
    className: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100",
    dot: "bg-emerald-500",
  },
  Stopped: {
    label: "Остановлен",
    className: "bg-muted text-muted-foreground hover:bg-muted",
    dot: "bg-muted-foreground",
  },
  Error: {
    label: "Ошибка",
    className: "bg-red-100 text-red-700 hover:bg-red-100",
    dot: "bg-red-500",
  },
};

const initialWorkers: Worker[] = [
  {
    id: 1,
    name: "Gemini Worker 01",
    provider: "Google Gemini",
    model: "Nano Banana Pro",
    status: "Running",
    maxConcurrency: 5,
    active: 4,
    processed: 1248,
    failed: 12,
    apiKey: "AIzaSyD...8xK2",
    lastActivity: "Только что",
    currentTask: {
      session: "Школьная фотосессия",
      school: "Гимназия №1",
      className: "4А класс",
      subject: "Школьная классика",
      completed: 32,
      total: 80,
      progress: 40,
    },
  },
  {
    id: 2,
    name: "Gemini Worker 02",
    provider: "Google Gemini",
    model: "Nano Banana",
    status: "Running",
    maxConcurrency: 3,
    active: 2,
    processed: 876,
    failed: 4,
    apiKey: "AIzaSyD...9pL4",
    lastActivity: "Только что",
    currentTask: {
      session: "Школьная фотосессия",
      school: "Гимназия №1",
      className: "4А класс",
      subject: "Зимняя сказка",
      completed: 18,
      total: 60,
      progress: 30,
    },
  },
  {
    id: 3,
    name: "Gemini Worker 03",
    provider: "Google Gemini",
    model: "Nano Banana Pro",
    status: "Running",
    maxConcurrency: 3,
    active: 1,
    processed: 324,
    failed: 2,
    apiKey: "AIzaSyD...2mN7",
    lastActivity: "Только что",
    currentTask: {
      session: "Школьная фотосессия",
      school: "Гимназия №1",
      className: "4Б класс",
      subject: "Школьная классика",
      completed: 12,
      total: 50,
      progress: 24,
    },
  },
  {
    id: 4,
    name: "OpenAI Worker 01",
    provider: "OpenAI",
    model: "Image Generation",
    status: "Stopped",
    maxConcurrency: 2,
    active: 0,
    processed: 56,
    failed: 8,
    apiKey: "sk-proj...4hT9",
    lastActivity: "25 минут назад",
    currentTask: null,
  },
];

const initialQueue = {
  waiting: 128,
  completed: 2504,
  failed: 26,
};

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: number | string;
  icon: React.ElementType;
  color?: string;
}) {
  return (
    <Card className="shadow-none">
      <CardContent className="flex items-center gap-2.5 p-3">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted">
          <Icon className={`size-4 ${color || "text-muted-foreground"}`} />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] leading-tight text-muted-foreground">
            {title}
          </p>
          <p
            className={`mt-0.5 text-lg font-semibold leading-tight tabular-nums ${color || ""}`}
          >
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function WorkersPage() {
  const [workers, setWorkers] = useState(initialWorkers);
  const [queue] = useState(initialQueue);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingWorker, setEditingWorker] = useState<Worker | null>(null);
  const [showApiKey, setShowApiKey] = useState(false);

  const [name, setName] = useState("");
  const [provider, setProvider] = useState("gemini");
  const [model, setModel] = useState("nano-banana-pro");
  const [apiKey, setApiKey] = useState("");
  const [concurrency, setConcurrency] = useState([3]);
  const [autoStart, setAutoStart] = useState(true);

  const runningCount = workers.filter((w) => w.status === "Running").length;
  const errorCount = workers.filter((w) => w.status === "Error").length;
  const activeRequests = workers.reduce((sum, w) => sum + w.active, 0);
  const maxRequests = workers
    .filter((w) => w.status === "Running")
    .reduce((sum, w) => sum + w.maxConcurrency, 0);

  const resetForm = () => {
    setName("");
    setProvider("gemini");
    setModel("nano-banana-pro");
    setApiKey("");
    setConcurrency([3]);
    setAutoStart(true);
    setEditingWorker(null);
    setShowApiKey(false);
  };

  const openCreateDialog = () => {
    resetForm();
    setDialogOpen(true);
  };

  const openEditDialog = (worker: Worker) => {
    setEditingWorker(worker);
    setName(worker.name);
    setProvider(worker.provider === "OpenAI" ? "openai" : "gemini");
    setModel(
      worker.model === "Nano Banana"
        ? "nano-banana"
        : worker.model === "Image Generation"
          ? "image-generation"
          : "nano-banana-pro",
    );
    setApiKey("");
    setConcurrency([worker.maxConcurrency]);
    setDialogOpen(true);
  };

  const saveWorker = () => {
    const providerName = provider === "gemini" ? "Google Gemini" : "OpenAI";

    const modelName =
      model === "nano-banana-pro"
        ? "Nano Banana Pro"
        : model === "nano-banana"
          ? "Nano Banana"
          : "Image Generation";

    if (editingWorker) {
      setWorkers((prev) =>
        prev.map((worker) =>
          worker.id === editingWorker.id
            ? {
                ...worker,
                name,
                provider: providerName,
                model: modelName,
                maxConcurrency: concurrency[0],
                apiKey: apiKey ? `${apiKey.slice(0, 8)}...` : worker.apiKey,
              }
            : worker,
        ),
      );
    } else {
      setWorkers((prev) => [
        ...prev,
        {
          id: Math.max(0, ...prev.map((w) => w.id)) + 1,
          name,
          provider: providerName,
          model: modelName,
          status: autoStart ? "Running" : "Stopped",
          maxConcurrency: concurrency[0],
          active: 0,
          processed: 0,
          failed: 0,
          apiKey: `${apiKey.slice(0, 8)}...`,
          lastActivity: "Только что",
          currentTask: null,
        },
      ]);
    }

    setDialogOpen(false);
    resetForm();
  };

  const toggleWorker = (id: number) => {
    setWorkers((prev) =>
      prev.map((worker) =>
        worker.id === id
          ? {
              ...worker,
              status: worker.status === "Running" ? "Stopped" : "Running",
              active: 0,
              currentTask:
                worker.status === "Running" ? null : worker.currentTask,
              lastActivity: "Только что",
            }
          : worker,
      ),
    );
  };

  const deleteWorker = (id: number) => {
    setWorkers((prev) => prev.filter((worker) => worker.id !== id));
  };

  const canSave = Boolean(name.trim() && (editingWorker || apiKey.trim()));

  return (
    <div className="space-y-3 p-4 sm:p-5">
      {/* Общая статистика */}
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-5">
        <StatCard
          title="Воркеры"
          value={`${runningCount} / ${workers.length}`}
          icon={Cpu}
          color="text-emerald-600"
        />
        <StatCard
          title="Активные запросы"
          value={`${activeRequests} / ${maxRequests}`}
          icon={Activity}
        />
        <StatCard title="В очереди" value={queue.waiting} icon={Clock} />
        <StatCard
          title="Готово"
          value={queue.completed.toLocaleString("ru-RU")}
          icon={CheckCircle2}
          color="text-emerald-600"
        />
        <StatCard
          title="Ошибки"
          value={queue.failed}
          icon={AlertCircle}
          color="text-red-600"
        />
      </div>

      {/* Общая очередь */}
      <Card className="shadow-none">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 p-3.5 pb-2">
          <div>
            <CardTitle className="text-sm">Обработка фотосессий</CardTitle>
            <CardDescription className="mt-0.5 text-xs">
              Общая очередь задач для всех активных воркеров
            </CardDescription>
          </div>
          <Badge variant="secondary" className="gap-1.5">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Общий пул
          </Badge>
        </CardHeader>
        <CardContent className="p-3.5 pt-1">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <div className="flex items-center gap-2">
              <GraduationCap className="size-4 text-muted-foreground" />
              <span className="text-muted-foreground">Школа:</span>
              <span className="font-medium">Гимназия №1</span>
            </div>
            <div className="flex items-center gap-2">
              <Layers3 className="size-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                Фотосессий в работе:
              </span>
              <span className="font-medium">3</span>
            </div>
            <div className="flex items-center gap-2">
              <ImageIcon className="size-4 text-muted-foreground" />
              <span className="text-muted-foreground">Задач ожидает:</span>
              <span className="font-medium tabular-nums">{queue.waiting}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Воркеры */}
      <Card className="shadow-none">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 p-3.5 pb-3">
          <div>
            <CardTitle className="text-base">Воркеры</CardTitle>
            <CardDescription className="mt-0.5 text-xs">
              Исполнители, распределяющие задачи из общей очереди
            </CardDescription>
          </div>

          <Button size="sm" className="h-8" onClick={openCreateDialog}>
            <Plus className="mr-1.5 size-3.5" />
            Создать
          </Button>
        </CardHeader>

        <CardContent className="space-y-2 p-3.5 pt-0">
          {workers.map((worker) => {
            const status = statusConfig[worker.status];
            const task = worker.currentTask;
            const progress = task?.progress ?? 0;

            return (
              <div
                key={worker.id}
                className="rounded-lg border p-3 transition-colors hover:bg-muted/20"
              >
                {/* Заголовок воркера */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted">
                      <Cpu className="size-4 text-muted-foreground" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h3 className="text-sm font-semibold">{worker.name}</h3>
                        <Badge
                          variant="secondary"
                          className={`h-5 px-1.5 text-[10px] ${status.className}`}
                        >
                          <span
                            className={`mr-1 size-1.5 rounded-full ${status.dot}`}
                          />
                          {status.label}
                        </Badge>
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                        {worker.provider} · {worker.model}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="text-[11px] text-muted-foreground tabular-nums">
                      {worker.active}/{worker.maxConcurrency} запросов
                    </span>

                    <DropdownMenu>
                      <DropdownMenuTrigger>
                        <Button variant="ghost" size="icon" className="size-7">
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => openEditDialog(worker)}
                        >
                          <Pencil className="mr-2 size-4" />
                          Настройки
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => deleteWorker(worker.id)}
                        >
                          <Trash2 className="mr-2 size-4" />
                          Удалить
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {/* Текущая задача */}
                <div className="mt-3 rounded-md bg-muted/40 p-2.5">
                  {task && worker.status === "Running" ? (
                    <>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                            <Loader2 className="size-3 animate-spin" />
                            Текущая фотосессия
                          </div>
                          <p className="mt-1 truncate text-xs font-semibold">
                            {task.session}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                            {task.school} · {task.className}
                          </p>
                        </div>

                        <Badge
                          variant="outline"
                          className="h-5 shrink-0 text-[10px]"
                        >
                          {task.subject}
                        </Badge>
                      </div>

                      <div className="mt-2.5">
                        <div className="mb-1.5 flex items-center justify-between text-[11px]">
                          <span className="text-muted-foreground">
                            Выполнено задач
                          </span>
                          <span className="font-medium tabular-nums">
                            {task.completed} / {task.total}
                          </span>
                        </div>
                        <Progress value={progress} className="h-1.5" />
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center gap-2 py-1">
                      <Clock className="size-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs font-medium">
                          {worker.status === "Error"
                            ? "Требуется внимание"
                            : worker.status === "Stopped"
                              ? "Воркер остановлен"
                              : "Ожидает задачу"}
                        </p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {worker.status === "Running"
                            ? "Возьмёт следующую задачу из общей очереди"
                            : worker.lastActivity}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Нижняя строка */}
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                    <span>
                      <span className="font-medium text-foreground tabular-nums">
                        {worker.processed.toLocaleString("ru-RU")}
                      </span>{" "}
                      готово
                    </span>
                    <span>
                      <span className="font-medium text-foreground tabular-nums">
                        {worker.failed}
                      </span>{" "}
                      ошибок
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" />
                      {worker.lastActivity}
                    </span>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 px-2.5 text-xs"
                    onClick={() => toggleWorker(worker.id)}
                  >
                    {worker.status === "Running" ? (
                      <>
                        <Pause className="mr-1 size-3" />
                        Остановить
                      </>
                    ) : (
                      <>
                        <Play className="mr-1 size-3" />
                        Запустить
                      </>
                    )}
                  </Button>
                </div>
              </div>
            );
          })}

          {workers.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
              <Cpu className="size-8 opacity-40" />
              <p>Воркеры ещё не созданы</p>
              <Button size="sm" variant="outline" onClick={openCreateDialog}>
                <Plus className="mr-1.5 size-3.5" />
                Создать первого воркера
              </Button>
            </div>
          )}

          {errorCount > 0 && (
            <div className="flex items-center gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300">
              <AlertCircle className="size-4 shrink-0" />
              {errorCount} воркер требует внимания. Проверьте подключение и
              настройки API.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Создание и редактирование */}
      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) resetForm();
        }}
      >
        <DialogContent className="sm:max-w-[440px]">
          <DialogHeader className="space-y-1">
            <DialogTitle className="text-base">
              {editingWorker ? "Настройки воркера" : "Создание воркера"}
            </DialogTitle>
            <DialogDescription className="text-xs">
              Подключение AI-провайдера и параметры обработки
            </DialogDescription>
          </DialogHeader>

          <div className="max-h-[65vh] space-y-3 overflow-y-auto py-1 pr-1">
            <div className="space-y-1.5">
              <Label className="text-xs">Название</Label>
              <Input
                placeholder="Например, Gemini Worker 01"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-8 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <Label className="text-xs">AI-провайдер</Label>
                <Select
                  value={provider}
                  onValueChange={(value) => {
                    // setProvider(value);
                    setModel(
                      value === "gemini"
                        ? "nano-banana-pro"
                        : "image-generation",
                    );
                  }}
                >
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gemini">Google Gemini</SelectItem>
                    <SelectItem value="openai">OpenAI</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs">Модель</Label>
                <Select
                  value={model}
                  // onValueChange={setModel}
                >
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {provider === "gemini" ? (
                      <>
                        <SelectItem value="nano-banana-pro">
                          Nano Banana Pro
                        </SelectItem>
                        <SelectItem value="nano-banana">Nano Banana</SelectItem>
                      </>
                    ) : (
                      <SelectItem value="image-generation">
                        Image Generation
                      </SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs">API-токен</Label>
              <div className="relative">
                <Input
                  className="h-8 pr-9 text-xs"
                  type={showApiKey ? "text" : "password"}
                  placeholder={
                    editingWorker
                      ? "Оставьте пустым, чтобы не менять"
                      : "Введите API-токен"
                  }
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0.5 top-0.5 size-7"
                  onClick={() => setShowApiKey(!showApiKey)}
                >
                  {showApiKey ? (
                    <EyeOff className="size-3.5" />
                  ) : (
                    <Eye className="size-3.5" />
                  )}
                </Button>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Токен используется серверным процессом воркера.
              </p>
            </div>

            <div className="space-y-2 rounded-md border p-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-xs">Параллельные запросы</Label>
                  <p className="text-[11px] text-muted-foreground">
                    Максимум одновременных генераций
                  </p>
                </div>
                <span className="text-base font-semibold tabular-nums">
                  {concurrency[0]}
                </span>
              </div>
              <Slider
                min={1}
                max={10}
                step={1}
                value={concurrency}
                // onValueChange={setConcurrency}
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>1 запрос</span>
                <span>10 запросов</span>
              </div>
            </div>

            {!editingWorker && (
              <div className="flex items-center justify-between rounded-md border px-3 py-2">
                <div>
                  <Label className="text-xs">Запустить после создания</Label>
                  <p className="text-[11px] text-muted-foreground">
                    Сразу подключить к общей очереди
                  </p>
                </div>
                <Switch checked={autoStart} onCheckedChange={setAutoStart} />
              </div>
            )}
          </div>

          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setDialogOpen(false)}
            >
              Отмена
            </Button>
            <Button size="sm" disabled={!canSave} onClick={saveWorker}>
              {editingWorker ? "Сохранить" : "Создать воркер"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
