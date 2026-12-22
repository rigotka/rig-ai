import { Image } from "./types";

export async function searchByCode(code: string): Promise<Image[]> {
  console.log("Поиск по коду:", code);

  await new Promise((resolve) => setTimeout(resolve, 2000));

  return Array.from({ length: 8 }, (_, index) => ({
    id: index + 1,
    url: `https://picsum.photos/seed/${Math.random()}/800/1000`,
    price: 599,
  }));
}
