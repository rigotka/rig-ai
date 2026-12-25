"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const questions = [
  {
    question: "Как получить фотографии после школьной фотосессии?",
    answer:
      "После подготовки фотографий организатор передаст родителям индивидуальные коды. По этому коду можно открыть заказ и посмотреть фотографии ребёнка.",
  },
  {
    question: "Можно ли заказать фотографии, если съёмки в школе не было?",
    answer:
      "Да. Вы можете самостоятельно загрузить фотографии ребёнка, выбрать понравившиеся образы и оформить индивидуальный заказ.",
  },
  {
    question: "Какие фотографии нужно загружать?",
    answer:
      "Мы предоставим рекомендации по съёмке: освещение, положение лица, фон и другие требования, которые помогут получить качественный результат.",
  },
  {
    question: "Кто может видеть фотографии моего ребёнка?",
    answer:
      "Доступ к фотографиям предоставляется через индивидуальный код заказа. Не передавайте его посторонним.",
  },
  {
    question: "Можно ли заказать только электронные фотографии?",
    answer:
      "Да, вы сможете выбрать подходящий формат из доступных вариантов при оформлении заказа.",
  },
  {
    question: "Можно ли заказать печатные фотографии и фотокнигу?",
    answer:
      "Да, среди возможных форматов заказа предусмотрены электронные фотографии и печатная продукция.",
  },
  {
    question: "Сколько времени занимает обработка?",
    answer:
      "Срок зависит от количества фотографий и сложности обработки. Статус индивидуального заказа можно проверить по коду.",
  },
  {
    question: "Что делать, если я потерял код заказа?",
    answer:
      "Свяжитесь с нами через контакты на сайте, и мы поможем восстановить доступ к заказу.",
  },
];

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 py-20">
      <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:px-12">
        <div>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Остались вопросы?
          </h2>
          <p className="mt-5 leading-8 text-gray-500">
            Мы собрали ответы на вопросы родителей и организаторов фотосъёмки.
          </p>
          !!! тут контакты
        </div>

        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {questions.map((item, index) => (
            <div key={item.question} className="py-5">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-5 text-left"
                aria-expanded={openFaq === index}
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <span className="text-base font-semibold sm:text-lg">
                  {item.question}
                </span>

                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-gray-400 transition-transform duration-200 ${
                    openFaq === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openFaq === index && (
                <p className="mt-4 max-w-2xl leading-7 text-gray-500">
                  {item.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
