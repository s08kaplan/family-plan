// src/routes/health.tsx
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { kidsHealthHooks, parentsHealthHooks } from "~/hooks/resources";
import { HealthSection } from "~/components/health/HealthSection";
import { PageHeader } from "~/components/ui/PageHeader";

export const Route = createFileRoute("/health")({
  component: HealthPage,
});

function HealthPage() {
  const [tab, setTab] = useState<"kids" | "parents">("kids");
  const kidsList = kidsHealthHooks.useList();
  const createKid = kidsHealthHooks.useCreate();
  const removeKid = kidsHealthHooks.useRemove();

  const parentsList = parentsHealthHooks.useList();
  const createParent = parentsHealthHooks.useCreate();
  const removeParent = parentsHealthHooks.useRemove();

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg border">
      <PageHeader title="Family Health Records" />

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab("kids")}
          className={`px-3 py-1.5 rounded text-sm border ${tab === "kids" ? "bg-black text-white" : ""}`}
        >
          Kids Health
        </button>
        <button
          type="button"
          onClick={() => setTab("parents")}
          className={`px-3 py-1.5 rounded text-sm border ${tab === "parents" ? "bg-black text-white" : ""}`}
        >
          Parents Health
        </button>
      </div>

      {tab === "kids" ? (
        <HealthSection
          records={kidsList.data ?? []}
          onCreate={(d) => createKid.mutateAsync(d)}
          onDelete={(id) => removeKid.mutate(id)}
          isPending={createKid.isPending}
        />
      ) : (
        <HealthSection
          records={parentsList.data ?? []}
          onCreate={(d) => createParent.mutateAsync(d)}
          onDelete={(id) => removeParent.mutate(id)}
          isPending={createParent.isPending}
        />
      )}
    </div>
  );
}