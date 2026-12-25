import Link from "next/link";

const navigation = [
  { title: "Как это работает", href: "/about1" },
  { title: "Услуги", href: "/about2" },
  { title: "Частые вопросы", href: "/about4" },
];

export function Header() {
  return (
    <header className="w-full">
      <div className="container mx-auto grid h-20 grid-cols-[1fr_auto_1fr] items-center px-5 sm:h-24 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="w-fit shrink-0 text-3xl font-black tracking-tight"
        >
          кадр<span className="text-teal-500">ик</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex xl:gap-12">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-base font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div />
      </div>

      <nav className="flex items-center justify-center gap-6 overflow-x-auto border-b px-5 pb-3 lg:hidden sm:px-8">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shrink-0 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {item.title}
          </Link>
        ))}
      </nav>
    </header>
  );
}
