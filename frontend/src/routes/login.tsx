import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useLoginMutation, useRegisterMutation } from "~/hooks/use-auth";
import { PageHeader } from "~/components/ui/PageHeader";

export const Route = createFileRoute("/login")({
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const login = useLoginMutation();
  const register = useRegisterMutation();

  const [isRegister, setIsRegister] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const activeMutation = isRegister ? register : login;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isRegister) {
      await register.mutateAsync({ firstName, lastName, email, password });
    } else {
      await login.mutateAsync({ email, password });
    }
    await navigate({ to: "/" });
  }

  return (
    <div className="max-w-md mx-auto space-y-6 bg-white p-6 rounded-lg border">
      <PageHeader
        title={isRegister ? "Create Account" : "Sign In"}
        description="Session is secured via an httpOnly JWT cookie."
      />

      <form onSubmit={handleSubmit} className="space-y-3">
        {isRegister ? (
          <>
            <input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First name"
              required
              className="border rounded px-3 py-2 text-sm w-full"
            />
            <input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last name"
              required
              className="border rounded px-3 py-2 text-sm w-full"
            />
          </>
        ) : null}

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
          className="border rounded px-3 py-2 text-sm w-full"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          className="border rounded px-3 py-2 text-sm w-full"
        />

        {activeMutation.error ? (
          <p className="text-xs text-red-600">{activeMutation.error.message}</p>
        ) : null}

        <button
          type="submit"
          disabled={activeMutation.isPending}
          className="w-full bg-black text-white rounded py-2 text-sm font-medium"
        >
          {activeMutation.isPending ? "Please wait..." : isRegister ? "Register" : "Login"}
        </button>
      </form>

      <button
        type="button"
        onClick={() => setIsRegister((v) => !v)}
        className="text-xs text-blue-600 hover:underline"
      >
        {isRegister ? "Already have an account? Sign in" : "Need an account? Register"}
      </button>
    </div>
  );
}