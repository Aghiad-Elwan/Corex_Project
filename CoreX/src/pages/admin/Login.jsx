import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { apiFetch, auth } from "../../lib/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setBusy(true);

    try {
      const res = await apiFetch("/admin/login", {
        method: "POST",
        body: { email, password },
      });

      if (!res?.ok || !res?.token) throw new Error("Login failed");

      auth.set({ token: res.token, user: res.user });

      const goTo = location.state?.from || "/admin";
      navigate(goTo, { replace: true });
    } catch (e) {
      setErr(e?.message || "Login error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md glass-card rounded-3xl p-8 border border-white/10">
        <h1 className="font-display text-3xl font-bold mb-2">Admin Login</h1>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-300">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
              placeholder="admin@corex.com"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
              placeholder="••••••••"
            />
          </div>

          {err && (
            <div className="text-red-300 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
              {err}
            </div>
          )}

          <button
            disabled={busy}
            className="btn-gradient w-full px-6 py-3 rounded-xl font-bold disabled:opacity-60"
          >
            {busy ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
