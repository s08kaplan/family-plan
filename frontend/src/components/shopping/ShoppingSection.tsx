import { useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "~/components/table/DataTable";
import { shoppingHooks } from "~/hooks/resources";
import type { DailyShoppingItem } from "~/types/domain";

export function ShoppingSection() {
  const { data = [], isLoading } = shoppingHooks.useList();
  const createItem = shoppingHooks.useCreate();
  const removeItem = shoppingHooks.useRemove();

  const [requiredProducts, setRequiredProducts] = useState("");
  const [requiredNumberOfProducts, setRequiredNumberOfProducts] = useState(1);

  const columns: ColumnDef<DailyShoppingItem, unknown>[] = [
    { accessorKey: "requiredProducts", header: "Product" },
    { accessorKey: "requiredNumberOfProducts", header: "Quantity" },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <button
          type="button"
          onClick={() => removeItem.mutate(row.original.id)}
          className="text-red-600 hover:underline text-xs"
        >
          Delete
        </button>
      ),
    },
  ];

  if (isLoading) return <p className="text-sm text-gray-500">Loading shopping list...</p>;

  return (
    <div className="space-y-4">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          await createItem.mutateAsync({ requiredProducts, requiredNumberOfProducts });
          setRequiredProducts("");
          setRequiredNumberOfProducts(1);
        }}
        className="flex flex-wrap gap-2"
      >
        <input
          value={requiredProducts}
          onChange={(e) => setRequiredProducts(e.target.value)}
          placeholder="Product name"
          required
          className="border rounded px-3 py-1.5 text-sm"
        />
        <input
          type="number"
          min={0}
          value={requiredNumberOfProducts}
          onChange={(e) => setRequiredNumberOfProducts(Number(e.target.value))}
          placeholder="Qty"
          required
          className="border rounded px-3 py-1.5 text-sm w-28"
        />
        <button
          type="submit"
          disabled={createItem.isPending}
          className="bg-black text-white rounded px-4 py-1.5 text-sm"
        >
          Add Item
        </button>
      </form>

      <DataTable data={data} columns={columns} searchPlaceholder="Search shopping..." />
    </div>
  );
}