"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signIn } from "@/lib/actions/auth";
import PasswordInput from "./PasswordInput";
import GoogleButton from "./GoogleButton";

export default function LoginForm() {
  const [state, action, isPending] = useActionState(signIn, null);

  return (
    <form action={action} className="space-y-6">
      {state?.error && (
        <div className="rounded-lg bg-error-container/50 border border-error/20 px-4 py-3 text-sm text-error">
          {state.error}
        </div>
      )}

      {/* Email */}
      <div className="space-y-1.5">
        <label
          htmlFor="email"
          className="block text-xs font-semibold text-on-surface-variant uppercase tracking-[0.1em] ml-1"
        >
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="atelier@example.com"
          required
          className="w-full bg-surface-container-high border-none rounded-lg px-4 py-3.5 text-on-surface placeholder:text-outline/50 focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all duration-300 outline-none"
        />
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center px-1">
          <label
            htmlFor="password"
            className="block text-xs font-semibold text-on-surface-variant uppercase tracking-[0.1em]"
          >
            Password
          </label>
          <a
            href="#"
            className="text-[11px] font-medium text-secondary hover:text-primary transition-colors duration-300 underline underline-offset-4"
          >
            Forgot Password?
          </a>
        </div>
        <PasswordInput id="password" name="password" />
      </div>

      {/* Actions */}
      <div className="pt-4 space-y-4">
        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-primary-gradient text-on-primary font-medium py-4 rounded-lg shadow-md hover:scale-[1.02] transition-transform duration-300 ease-in-out disabled:opacity-70 disabled:scale-100"
        >
          {isPending ? "Signing in…" : "Log In"}
        </button>

        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-outline-variant/20" />
          <span className="flex-shrink mx-4 text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">
            or
          </span>
          <div className="flex-grow border-t border-outline-variant/20" />
        </div>

        <GoogleButton label="Sign in with Google" />
      </div>

      <div className="mt-10 text-center">
        <p className="text-xs text-on-surface-variant font-medium tracking-tight">
          New to Everything Album?{" "}
          <Link
            href="/register"
            className="text-primary font-bold hover:underline underline-offset-4 ml-1 transition-all duration-300"
          >
            Create an account
          </Link>
        </p>
      </div>
    </form>
  );
}
