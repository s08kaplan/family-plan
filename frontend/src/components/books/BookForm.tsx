import { useState } from "react";
import type { CreateBookInput } from "~/types/domain";

interface BookFormProps {
  onSubmit: (data: CreateBookInput) => Promise<unknown>;
  isPending: boolean;
}

export function BookForm({ onSubmit, isPending }: BookFormProps) {
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [summary, setSummary] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSubmit({ name, author, summary });
    setName("");
    setAuthor("");
    setSummary("");
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-2">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Book title"
        required
        className="border rounded px-3 py-1.5 text-sm"
      />
      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Author"
        required
        className="border rounded px-3 py-1.5 text-sm"
      />
      <input
        value={summary}
        onChange={(e) => setSummary(e.target.value)}
        placeholder="Summary"
        required
        className="border rounded px-3 py-1.5 text-sm"
      />
      <button
        type="submit"
        disabled={isPending}
        className="bg-black text-white rounded px-4 py-1.5 text-sm disabled:opacity-50"
      >
        {isPending ? "Saving..." : "Add Book"}
      </button>
    </form>
  );
}