"use client";

import AdminTable, {
  AdminTableColumn,
} from "@/components/admin-table/admin-table";
import { getAll } from "@/lib/api/admin/photo-sessions";
import { PhotoSession } from "@/lib/types";
import { useEffect, useState } from "react";

export default function PhotoSessionsAdmin() {
  const [sessions, setSessions] = useState<PhotoSession[]>([]);

  const columns: AdminTableColumn<PhotoSession>[] = [
    { key: "fullName", title: "ФИО" },
    { key: "phone", title: "Телефон" },
    { key: "city", title: "Город" },
    { key: "school", title: "Школа" },
    { key: "class", title: "Класс" },
  ];

  useEffect(() => {
    getAll().then(setSessions);
  }, []);

  return (
    <div>
      <AdminTable caption={"хз надо ли"} columns={columns} rows={sessions} />
    </div>
  );
}
