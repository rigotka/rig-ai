"use client";

import Link from "next/link";
import {
  Upload,
  Images,
  Cpu,
  LightbulbIcon,
  ClipboardCheck,
  ClipboardList,
  Camera,
  Settings,
  LogOut,
  Server,
  Hammer,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "../ui/sidebar";
import { useRouter } from "next/navigation";

export const menuGroups = [
  {
    title: "Загрузка",
    items: [
      { title: "Загрузка фотографий", url: "/admin/upload", icon: Upload },
      {
        title: "Загрузка готовых фото",
        url: "/admin/upload-ready",
        icon: Images,
      },
    ],
  },
  {
    title: "Генерация",
    items: [
      { title: "Тематики", url: "/admin/subjects", icon: LightbulbIcon },
      { title: "Воркеры", url: "/admin/worker", icon: Hammer },
      { title: "Генерация", url: "/admin/generations", icon: Cpu },
      {
        title: "Ревью",
        url: "/admin/review",
        icon: ClipboardCheck,
      },
    ],
  },
  {
    title: "Таблицы",
    items: [
      { title: "Заявки", url: "/admin/request", icon: ClipboardList },
      // { title: "Фотосессии", url: "/admin/sessions", icon: Camera },
      { title: "Фотографии", url: "/admin/photos", icon: Images },
    ],
  },
];

export function AdminSidebar() {
  const router = useRouter();

  async function handleLogout() {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Не удалось выйти");
      }

      router.replace("/admin/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    }
  }
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader />

      <SidebarContent>
        {menuGroups.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>

            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    render={<Link href={item.url} />}
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}

        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip="Настройки"
                render={<Link href="/admin/settings" />}
              >
                <Settings />
                <span>Настройки</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Выйти" onClick={handleLogout}>
              <LogOut />
              <span>Выйти</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
