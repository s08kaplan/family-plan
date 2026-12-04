// src/routes/daily-exercises.tsx
import { createFileRoute } from "@tanstack/react-router";
import { exercisesHooks } from "~/hooks/resources";
import { ExerciseForm } from "~/components/exercises/ExerciseForm";
import { ExercisesTable } from "~/components/exercises/ExercisesTable";
import { PageHeader } from "~/components/ui/PageHeader";

export const Route = createFileRoute("/daily-exercises")({
  component: DailyExercisesPage,
});

function DailyExercisesPage() {
  const { data = [], isLoading } = exercisesHooks.useList();
  const createExercise = exercisesHooks.useCreate();
  const removeExercise = exercisesHooks.useRemove();

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg border">
      <PageHeader title="Daily Exercises" />
      <ExerciseForm onSubmit={(d) => createExercise.mutateAsync(d)} isPending={createExercise.isPending} />
      {isLoading ? <p className="text-sm text-gray-500">Loading...</p> : <ExercisesTable exercises={data} onDelete={(id) => removeExercise.mutate(id)} />}
    </div>
  );
}