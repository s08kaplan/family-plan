import { createFileRoute, Link } from "@tanstack/react-router";
import { useCurrentUser } from "~/hooks/use-auth";
import { PageHeader } from "~/components/ui/PageHeader";

export const Route = createFileRoute("/")({
  component: DashboardPage,
});

function DashboardPage() {
  const { data: user, isLoading } = useCurrentUser();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Family Plan Dashboard"
        description={
          isLoading
            ? "Checking session..."
            : user
              ? `Welcome back, ${user.firstName} ${user.lastName}`
              : "Sign in to manage family books, exercises, shopping, health, and progress."
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { to: "/books-for-kids", title: "Books for Kids", desc: "Reading list & summaries" },
          { to: "/books-for-parents", title: "Books for Parents", desc: "Parenting & personal reading" },
          { to: "/daily-exercises", title: "Daily Exercises", desc: "Workouts, sets & target muscles" },
          { to: "/daily-shopping", title: "Daily Shopping", desc: "Groceries & quantities" },
          { to: "/games", title: "Family Games", desc: "Age-appropriate games & skills" },
          { to: "/health", title: "Health Logs", desc: "Kids & parents hospital visits" },
          { to: "/personal-improvements", title: "Improvements", desc: "Books read & exercises completed" },
        ].map((card) => (
          <Link
            key={card.to}
            to={card.to}
            className="block bg-white border rounded-lg p-4 hover:border-black transition"
          >
            <h2 className="font-medium">{card.title}</h2>
            <p className="text-xs text-gray-500 mt-1">{card.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}