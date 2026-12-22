import Link from "next/link";

const navigation = [
  { title: "Запись", href: "booking" },
  { title: "Получить", href: "get-photos" },
  { title: "О нас", href: "about" },
];

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-15 items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold">
          RigAI
        </Link>
        <nav className="flex items-center gap-8">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.title}
            </Link>
          ))}
        </nav>
        ацуацу
      </div>
    </header>
  );
}
