import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "~/components/table/DataTable";
import type { DailyExercise } from "~/types/domain";

function formatBodyParts(raw: string | null): string {
  if (!raw) return "-";
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.join(", ") : raw;
  } catch {
    return raw;
  }
}

export function ExercisesTable({
  exercises,
  onDelete,
}: {
  exercises: DailyExercise[];
  onDelete: (id: string) => void;
}) {
  const columns: ColumnDef<DailyExercise, unknown>[] = [
    { accessorKey: "name", header: "Exercise" },
    { accessorKey: "sets", header: "Sets" },
    {
      accessorKey: "requiredTools",
      header: "Tools",
      cell: ({ getValue }) => (getValue() as string | null) || "None",
    },
    {
      accessorKey: "effectedBodyParts",
      header: "Target Muscles",
      cell: ({ getValue }) => formatBodyParts(getValue() as string | null),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <button
          type="button"
          onClick={() => onDelete(row.original.id)}
          className="text-red-600 hover:underline text-xs"
        >
          Delete
        </button>
      ),
    },
  ];

  return <DataTable data={exercises} columns={columns} searchPlaceholder="Filter exercises..." />;
}