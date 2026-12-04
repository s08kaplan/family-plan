import { useState } from "react";
import type { CreateExerciseInput, EffectedBodyPart } from "~/types/domain";

const BODY_PARTS: EffectedBodyPart[] = [
  "wrist", "biceps", "triceps", "upperback", "lowerback", "waist",
  "calf", "thigh", "quads", "upperchest", "lowerchest", "shoulders", "abs",
];

interface ExerciseFormProps {
  onSubmit: (data: CreateExerciseInput) => Promise<unknown>;
  isPending: boolean;
}

export function ExerciseForm({ onSubmit, isPending }: ExerciseFormProps) {
  const [name, setName] = useState("");
  const [sets, setSets] = useState(3);
  const [requiredTools, setRequiredTools] = useState("");
  const [selectedParts, setSelectedParts] = useState<EffectedBodyPart[]>(["abs"]);

  function togglePart(part: EffectedBodyPart) {
    setSelectedParts((prev) =>
      prev.includes(part) ? prev.filter((p) => p !== part) : [...prev, part]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedParts.length === 0) return;
    await onSubmit({
      name,
      sets,
      requiredTools: requiredTools || undefined,
      effectedBodyParts: selectedParts,
    });
    setName("");
    setSets(3);
    setRequiredTools("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 border rounded-lg p-4 bg-gray-50/50">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Exercise name"
          required
          className="border rounded px-3 py-1.5 text-sm bg-white"
        />
        <input
          type="number"
          min={1}
          value={sets}
          onChange={(e) => setSets(Number(e.target.value))}
          placeholder="Sets"
          required
          className="border rounded px-3 py-1.5 text-sm bg-white"
        />
        <input
          value={requiredTools}
          onChange={(e) => setRequiredTools(e.target.value)}
          placeholder="Required tools (optional)"
          className="border rounded px-3 py-1.5 text-sm bg-white"
        />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {BODY_PARTS.map((part) => {
          const active = selectedParts.includes(part);
          return (
            <button
              key={part}
              type="button"
              onClick={() => togglePart(part)}
              className={`px-2.5 py-1 rounded text-xs border ${
                active ? "bg-black text-white border-black" : "bg-white text-gray-700"
              }`}
            >
              {part}
            </button>
          );
        })}
      </div>

      <button
        type="submit"
        disabled={isPending || selectedParts.length === 0}
        className="bg-black text-white rounded px-4 py-1.5 text-sm disabled:opacity-50"
      >
        {isPending ? "Saving..." : "Add Exercise"}
      </button>
    </form>
  );
}