import Link from "next/link";

const navigation = [
  { title: "Запись", href: "/booking" },
  { title: "Получить", href: "/get-photos" },
  { title: "О нас", href: "/about" },
];

export function Header() {
  return (
    <header className="w-full">
      <div className="container mx-auto flex h-24 items-center justify-between px-8 lg:px-12">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          RigAI
        </Link>

        <nav className="flex items-center gap-12">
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

        <Link
          href="/get-photos"
          className="text-base font-medium transition-colors hover:text-muted-foreground"
        ></Link>
      </div>
    </header>
  );
}
