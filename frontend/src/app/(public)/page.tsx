import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      secure?
      <div>главяная страница</div>
      <div>примеры фоток</div>
      <div>главяная старница</div>
      <div>главяная старница</div>
      <Link
        href="https://kissbranding.co.uk/work/autogenai/"
        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        пример
      </Link>
      <Link
        href="https://premotio.com/#library"
        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        хедер
      </Link>
    </div>
  );
}
