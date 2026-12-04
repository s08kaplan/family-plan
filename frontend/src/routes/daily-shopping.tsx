// src/routes/daily-shopping.tsx
import { createFileRoute } from "@tanstack/react-router";
import { ShoppingSection } from "~/components/shopping/ShoppingSection";
import { PageHeader } from "~/components/ui/PageHeader";

export const Route = createFileRoute("/daily-shopping")({
  component: DailyShoppingPage,
});

function DailyShoppingPage() {
  return (
    <div className="space-y-6 bg-white p-6 rounded-lg border">
      <PageHeader title="Daily Shopping" />
      <ShoppingSection />
    </div>
  );
}