"use client";

import { useState } from "react";

const instructions = {
  school: {
    title: "Для школы и класса",
    steps: [
      {
        title: "Заявка от школы",
        description:
          "Ответственный представитель школы или класса оставляет заявку на сайте.",
      },
      {
        title: "Согласование съёмки",
        description:
          "Мы связываемся с ответственным и договариваемся о дате, времени и деталях.",
      },
      {
        title: "Фотосъёмка в школе",
        description: "Наш фотограф приезжает в школу и фотографирует учеников.",
      },
      {
        title: "Обработка и коды",
        description:
          "Мы обрабатываем фотографии и передаём ответственному коды доступа для учеников.",
      },
      {
        title: "Раздача кодов",
        description:
          "Ответственный раздаёт коды родителям: каждая семья получает код своего ребёнка.",
      },
      {
        title: "Выбор, оплата и получение",
        description:
          "Родители вводят код на сайте, выбирают фотографии и форматы, оплачивают заказ и получают готовые материалы.",
      },
    ],
  },
  individual: {
    title: "Индивидуальный заказ",
    steps: [
      {
        title: "Выбор образов",
        description: "Вы выбираете на сайте образы, которые вам нравятся.",
      },
      {
        title: "Загрузка фотографий",
        description:
          "Фотографируете ребёнка по нашим требованиям и загружаете снимки.",
      },
      {
        title: "Контакты и код заказа",
        description:
          "Указываете, как с вами связаться, и получаете код, по которому можно следить за заказом.",
      },
      {
        title: "Обработка",
        description:
          "Мы обрабатываем фотографии. Статус заказа можно в любой момент проверить по коду.",
      },
      {
        title: "Уведомление о готовности",
        description:
          "Когда всё готово, мы повторно отправляем код по указанному вами контакту.",
      },
      {
        title: "Просмотр и оплата",
        description:
          "Открываете заказ по коду, смотрите фотографии, выбираете форматы, оплачиваете и получаете готовые материалы.",
      },
    ],
  },
};

type Format = keyof typeof instructions;

export default function HowItWorksSetcion() {
  const [active, setActive] = useState<Format>("school");

  return (
    <section className="min-h-screen bg-gray-200 px-4 py-20 lg:px-12">
      <div className="container mx-auto">
        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
          Как это работает
        </h2>

        <p className="mb-8 max-w-2xl text-lg text-muted-foreground">
          Выберите удобный формат и узнайте, как получить готовые фотографии.
        </p>

        <div className="relative z-10 flex items-end gap-1">
          {(Object.keys(instructions) as Format[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={active === key}
              onClick={() => setActive(key)}
              className={`-mb-px flex-1 cursor-pointer rounded-t-xl border border-gray-300 px-4 py-3 font-medium transition-colors sm:flex-none sm:px-8 ${
                active === key
                  ? "border-b-white bg-white text-gray-900"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {instructions[key].title}
            </button>
          ))}
        </div>

        <div className="rounded-b-xl border border-gray-300 bg-white p-6 sm:rounded-tr-xl lg:p-10">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {instructions[active].steps.map((step, index) => (
              <div key={step.title}>
                <span className="text-3xl font-bold">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>

                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
