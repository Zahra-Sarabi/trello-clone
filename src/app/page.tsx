import type { Metadata } from "next";
import { Board } from "@/components/main";

export const metadata: Metadata = {
  title: "Board",
  description: "Kanban board — manage lists and cards.",
};

export default function Home() {
  return (
    <main>
      <Board />
    </main>
  );
}
