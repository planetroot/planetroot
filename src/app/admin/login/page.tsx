"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, AlertCircle } from "lucide-react";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/admin";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password) {
      setError("Enter both username and password.");
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        return;
      }

      const safeNext = nextPath.startsWith("/admin") ? nextPath : "/admin";
      router.replace(safeNext);
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-[380px]">
      <div className="bg-[#FFFDFA] border border-[#E4DACC] rounded-[16px] p-7 sm:p-8 shadow-[0_10px_30px_rgba(26,22,20,0.05)]">
        {/* Brand Header */}
        <div className="mb-7 text-center">
          <Link href="/" className="inline-block mb-4">
            <Image
              src="/images/planroot-logo.png"
              alt="PlanRoot Travels"
              width={160}
              height={38}
              priority
              className="h-8 w-auto object-contain mx-auto"
            />
          </Link>
          <h1 className="text-[22px] font-light tracking-[-0.025em] text-[#1A1614]">
            Admin Sign In
          </h1>
          <p className="text-[12px] text-[#6B635B] mt-1">
            PlanRoot Travels Management
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="mb-5 flex items-center gap-2 rounded-[10px] border border-red-200 bg-red-50/90 px-3.5 py-2.5 text-[12px] text-red-800"
          >
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Minimal Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-username"
              className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4A443E] mb-1.5"
            >
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full h-11 px-3.5 rounded-[10px] border border-[#E4DACC] bg-[#FBF7F2] text-[14px] text-[#1A1614] placeholder:text-[#8C857D] focus:bg-[#FFFDFA] focus:border-[#610D13] outline-hidden transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4A443E] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 pl-3.5 pr-10 rounded-[10px] border border-[#E4DACC] bg-[#FBF7F2] text-[14px] text-[#1A1614] placeholder:text-[#8C857D] focus:bg-[#FFFDFA] focus:border-[#610D13] outline-hidden transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B635B] hover:text-[#1A1614] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 mt-2 rounded-[10px] bg-[#610D13] hover:bg-[#7E141C] disabled:opacity-60 text-[#FBF7F2] text-[13px] font-semibold tracking-wide transition-colors cursor-pointer"
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>

      <div className="mt-5 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[12px] text-[#6B635B] hover:text-[#1A1614] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to website</span>
        </Link>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#FBF7F2] text-[#1A1614] flex items-center justify-center px-4 py-10">
      <Suspense fallback={<div className="w-full max-w-[380px] h-[360px]" />}>
        <AdminLoginForm />
      </Suspense>
    </div>
  );
}
