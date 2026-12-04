// src/routes/games.tsx
import { createFileRoute } from "@tanstack/react-router";
import { GamesSection } from "~/components/games/GamesSection";
import { PageHeader } from "~/components/ui/PageHeader";

export const Route = createFileRoute("/games")({
  component: GamesPage,
});

function GamesPage() {
  return (
    <div className="space-y-6 bg-white p-6 rounded-lg border">
      <PageHeader title="Family Games" />
      <GamesSection />
    </div>
  );
}