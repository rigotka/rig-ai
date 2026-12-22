"use client";

import { usePathname } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { menuGroups } from "../admin-sidebar/admin-sidebar";

export function AdminHeader() {
  const pathname = usePathname();

  const pageTitle =
    menuGroups
      .flatMap((group) => group.items)
      .find((item) => item.url === pathname)?.title ?? "Настройки";

  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 px-4 bg-white">
      <SidebarTrigger />
      <span className="font-semibold">{pageTitle}</span>
    </header>
  );
}
