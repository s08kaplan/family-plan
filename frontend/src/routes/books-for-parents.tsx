// src/routes/books-for-parents.tsx
import { createFileRoute } from "@tanstack/react-router";
import { parentsBooksHooks } from "~/hooks/resources";
import { BookForm } from "~/components/books/BookForm";
import { BooksTable } from "~/components/books/BooksTable";
import { PageHeader } from "~/components/ui/PageHeader";

export const Route = createFileRoute("/books-for-parents")({
  component: ParentsBooksPage,
});

function ParentsBooksPage() {
  const { data = [], isLoading } = parentsBooksHooks.useList();
  const createBook = parentsBooksHooks.useCreate();
  const removeBook = parentsBooksHooks.useRemove();

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg border">
      <PageHeader title="Books for Parents" />
      <BookForm onSubmit={(d) => createBook.mutateAsync(d)} isPending={createBook.isPending} />
      {isLoading ? <p className="text-sm text-gray-500">Loading...</p> : <BooksTable books={data} onDelete={(id) => removeBook.mutate(id)} />}
    </div>
  );
}