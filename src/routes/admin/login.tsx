import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Eye, EyeOff, Lock, AlertCircle } from "lucide-react";
import { login, useAdminSession } from "@/lib/auth";
import { LeafMark } from "@/components/site/Logo";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin Login | HAIMORAREMEDIES" },
      { name: "description", content: "Demo-only sign-in for the HAIMORAREMEDIES website content panel." },
      { property: "og:title", content: "Admin Login | HAIMORAREMEDIES" },
      { property: "og:description", content: "Demo-only sign-in for the HAIMORAREMEDIES website content panel." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const session = useAdminSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { if (session) void navigate({ to: "/admin/dashboard" }); }, [session, navigate]);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return setError("Please enter your email and password.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Please enter a valid email address.");
    if (!login(email, password)) return setError("Incorrect email or password.");
    void navigate({ to: "/admin/dashboard" });
  };
  return (
    <div className="bg-leaf-pattern grid min-h-screen place-items-center bg-primary px-4">
      <form onSubmit={submit} noValidate className="page-enter w-full max-w-md rounded-[2rem] bg-card p-8 shadow-lift md:p-10">
        <LeafMark className="mx-auto h-14 w-14" />
        <h1 className="mt-5 text-center text-3xl text-primary">Admin Login</h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">Demo-only access for HAIMORAREMEDIES</p>
        {error && <p className="mt-5 flex items-center gap-2 rounded-xl bg-destructive/10 p-3 text-sm text-destructive"><AlertCircle className="h-4 w-4" />{error}</p>}
        <label className="mt-6 block"><span className="mb-1.5 block text-sm font-medium">Email</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:border-leaf" /></label>
        <label className="mt-4 block"><span className="mb-1.5 block text-sm font-medium">Password</span>
          <span className="relative block">
            <input type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-input bg-background px-4 py-3 pr-12 outline-hidden focus:border-leaf" />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button>
          </span></label>
        <button type="submit" className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 font-semibold text-primary-foreground hover:shadow-lift"><Lock className="h-4 w-4" />Sign in</button>
        <a href="/" className="mt-5 block text-center text-sm text-leaf hover:underline">← Back to website</a>
      </form>
    </div>
  );
}
