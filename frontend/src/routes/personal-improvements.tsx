// src/routes/personal-improvements.tsx
import { createFileRoute } from "@tanstack/react-router";
import { ImprovementsSection } from "~/components/improvements/ImprovementsSection";
import { PageHeader } from "~/components/ui/PageHeader";

export const Route = createFileRoute("/personal-improvements")({
  component: PersonalImprovementsPage,
});

function PersonalImprovementsPage() {
  return (
    <div className="space-y-6 bg-white p-6 rounded-lg border">
      <PageHeader title="Personal Improvements" />
      <ImprovementsSection />
    </div>
  );
}