import type { Metadata } from "next";
import type { LayoutProps } from "@/types";
import "@/styles/shared/globals.css";

export const metadata: Metadata = {
  title: "Trello Demo — Kanban Board",
  description: "دموی کانبان (شبیه Trello): مدیریت برد، لیست‌ها و کارت‌ها با Drag & Drop و کامنت.",
};

export default function RootLayout({ children }: Readonly<LayoutProps>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
