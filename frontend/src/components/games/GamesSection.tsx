import { useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "~/components/table/DataTable";
import { gamesHooks } from "~/hooks/resources";
import type { GameItem } from "~/types/domain";

export function GamesSection() {
  const { data = [], isLoading } = gamesHooks.useList();
  const createGame = gamesHooks.useCreate();
  const removeGame = gamesHooks.useRemove();

  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [description, setDescription] = useState("");
  const [appropriateAge, setAppropriateAge] = useState(5);

  const columns: ColumnDef<GameItem, unknown>[] = [
    { accessorKey: "name", header: "Game" },
    { accessorKey: "target", header: "Skill Target" },
    { accessorKey: "appropriateAge", header: "Min Age" },
    { accessorKey: "description", header: "Description" },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <button
          type="button"
          onClick={() => removeGame.mutate(row.original.id)}
          className="text-red-600 hover:underline text-xs"
        >
          Delete
        </button>
      ),
    },
  ];

  if (isLoading) return <p className="text-sm text-gray-500">Loading games...</p>;

  return (
    <div className="space-y-4">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          await createGame.mutateAsync({ name, target, description, appropriateAge });
          setName("");
          setTarget("");
          setDescription("");
          setAppropriateAge(5);
        }}
        className="grid grid-cols-1 sm:grid-cols-5 gap-2"
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Game name"
          required
          className="border rounded px-3 py-1.5 text-sm"
        />
        <input
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="Target skill"
          required
          className="border rounded px-3 py-1.5 text-sm"
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          required
          className="border rounded px-3 py-1.5 text-sm"
        />
        <input
          type="number"
          min={1}
          value={appropriateAge}
          onChange={(e) => setAppropriateAge(Number(e.target.value))}
          placeholder="Age"
          required
          className="border rounded px-3 py-1.5 text-sm"
        />
        <button
          type="submit"
          disabled={createGame.isPending}
          className="bg-black text-white rounded px-4 py-1.5 text-sm"
        >
          Add Game
        </button>
      </form>

      <DataTable data={data} columns={columns} searchPlaceholder="Search games..." />
    </div>
  );
}