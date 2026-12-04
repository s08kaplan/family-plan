import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "~/components/table/DataTable";
import type { BookItem } from "~/types/domain";

interface BooksTableProps {
  books: BookItem[];
  onDelete: (id: string) => void;
}

export function BooksTable({ books, onDelete }: BooksTableProps) {
  const columns: ColumnDef<BookItem, unknown>[] = [
    { accessorKey: "name", header: "Title" },
    { accessorKey: "author", header: "Author" },
    { accessorKey: "summary", header: "Summary" },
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

  return <DataTable data={books} columns={columns} searchPlaceholder="Search books..." />;
}