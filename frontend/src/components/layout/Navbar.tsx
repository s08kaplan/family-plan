import { Link } from "@tanstack/react-router";
import { useCurrentUser, useLogoutMutation } from "~/hooks/use-auth";

const NAV_LINKS = [
  { to: "/", label: "Dashboard" },
  { to: "/books-for-kids", label: "Kids Books" },
  { to: "/books-for-parents", label: "Parents Books" },
  { to: "/daily-exercises", label: "Exercises" },
  { to: "/daily-shopping", label: "Shopping" },
  { to: "/games", label: "Games" },
  { to: "/health", label: "Health" },
  { to: "/personal-improvements", label: "Improvements" },
] as const;

export function Navbar() {
  const { data: user } = useCurrentUser();
  const logout = useLogoutMutation();

  return (
    <header className="border-b bg-white">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <nav className="flex flex-wrap items-center gap-3 text-sm font-medium">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-blue-600 underline" }}
              className="text-gray-700 hover:text-black"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-sm">
          {user ? (
            <>
              <span className="text-gray-600">
                {user.firstName} ({user.role})
              </span>
              <button
                type="button"
                onClick={() => logout.mutate()}
                className="border rounded px-3 py-1 hover:bg-gray-100"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="bg-black text-white rounded px-3 py-1">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}