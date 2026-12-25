"use client";

import Image from "next/image";
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Организовать фотосъёмку",
    subtitle: "Для школы и детского сада",
    description:
      "Оставьте заявку, и мы организуем профессиональную фотосъёмку учеников прямо в вашем учебном заведении.",
    image: "/services/school.jpeg",
    imageAlt: "Фотограф проводит школьную фотосессию",
    href: "/contact",
    action: "Оставить заявку",
  },
  {
    number: "02",
    title: "Получить фотографии",
    subtitle: "Для родителей",
    description:
      "Введите индивидуальный код, найдите фотографии своего ребёнка, выберите понравившиеся снимки и получите готовый заказ.",
    image: "/services/gallery.jpeg",
    imageAlt: "Родитель просматривает готовые фотографии ребёнка",
    href: "/get-photos",
    action: "Найти фотографии",
  },
  {
    number: "03",
    title: "Создать фотографии",
    subtitle: "Индивидуальный заказ",
    description:
      "Выберите понравившиеся образы, загрузите фотографии ребёнка и получите красивые тематические портреты.",
    image: "/services/individual.jpeg",
    imageAlt: "Тематический портрет ребёнка",
    href: "/upload",
    action: "Создать фотографии",
  },
];

export default function ServicesSection() {
  return (
    <section id="scenarios" className="px-4 py-20 lg:px-12">
      <div className="container mx-auto">
        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
          Что вы хотите сделать?
        </h2>

        <p className="mb-8 max-w-2xl text-lg text-muted-foreground">
          Выберите подходящий формат и узнайте, какие возможности мы предлагаем.
        </p>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="flex flex-col overflow-hidden rounded-xl border border-gray-300 bg-white"
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-gray-100">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 lg:p-7">
                <h3 className="mt-2 text-xl font-semibold sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-3 flex-1 leading-7 text-muted-foreground">
                  {service.description}
                </p>

                <Link
                  href={service.href}
                  className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gray-900 px-6 font-medium text-white transition-colors hover:bg-teal-500"
                >
                  {service.action}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
