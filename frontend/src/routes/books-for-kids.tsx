// src/routes/books-for-kids.tsx
import { createFileRoute } from "@tanstack/react-router";
import { kidsBooksHooks } from "~/hooks/resources";
import { BookForm } from "~/components/books/BookForm";
import { BooksTable } from "~/components/books/BooksTable";
import { PageHeader } from "~/components/ui/PageHeader";

export const Route = createFileRoute("/books-for-kids")({
  component: KidsBooksPage,
});

function KidsBooksPage() {
  const { data = [], isLoading } = kidsBooksHooks.useList();
  const createBook = kidsBooksHooks.useCreate();
  const removeBook = kidsBooksHooks.useRemove();

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg border">
      <PageHeader title="Books for Kids" />
      <BookForm onSubmit={(d) => createBook.mutateAsync(d)} isPending={createBook.isPending} />
      {isLoading ? <p className="text-sm text-gray-500">Loading...</p> : <BooksTable books={data} onDelete={(id) => removeBook.mutate(id)} />}
    </div>
  );
}