// src/components/improvements/ImprovementsSection.tsx
import { useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "~/components/table/DataTable";
import { useCurrentUser } from "~/hooks/use-auth";
import { improvementsHooks } from "~/hooks/resources";
import type { PersonalImprovement } from "~/types/domain";

const splitCsv = (val: string) =>
  val.split(",").map((s) => s.trim()).filter(Boolean);

export function ImprovementsSection() {
  const { data: user } = useCurrentUser();
  const { data = [], isLoading } = improvementsHooks.useList();
  const createImprovement = improvementsHooks.useCreate();
  const removeImprovement = improvementsHooks.useRemove();

  const [booksInput, setBooksInput] = useState("");
  const [exercisesInput, setExercisesInput] = useState("");

  const columns: ColumnDef<PersonalImprovement, unknown>[] = [
    {
      accessorKey: "booksRead",
      header: "Books Read",
      cell: ({ row }) => (row.original.booksRead ?? []).join(", ") || "-",
    },
    {
      accessorKey: "exercisesDone",
      header: "Exercises Done",
      cell: ({ row }) => (row.original.exercisesDone ?? []).join(", ") || "-",
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <button
          type="button"
          onClick={() => removeImprovement.mutate(row.original.id)}
          className="text-red-600 hover:underline text-xs"
        >
          Delete
        </button>
      ),
    },
  ];

  if (isLoading) return <p className="text-sm text-gray-500">Loading progress...</p>;

  return (
    <div className="space-y-4">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!user) return;
          await createImprovement.mutateAsync({
            userId: user.id,
            booksRead: splitCsv(booksInput),
            exercisesDone: splitCsv(exercisesInput),
          });
          setBooksInput("");
          setExercisesInput("");
        }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-2"
      >
        <input
          value={booksInput}
          onChange={(e) => setBooksInput(e.target.value)}
          placeholder="Books read (comma separated)"
          className="border rounded px-3 py-1.5 text-sm"
        />
        <input
          value={exercisesInput}
          onChange={(e) => setExercisesInput(e.target.value)}
          placeholder="Exercises done (comma separated)"
          className="border rounded px-3 py-1.5 text-sm"
        />
        <button
          type="submit"
          disabled={!user || createImprovement.isPending}
          className="bg-black text-white rounded px-4 py-1.5 text-sm disabled:opacity-50"
        >
          Save Progress
        </button>
      </form>

      <DataTable data={data} columns={columns} searchPlaceholder="Filter progress..." />
    </div>
  );
}