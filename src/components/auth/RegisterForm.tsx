"use client";

import { useActionState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { signUp } from "@/lib/actions/auth";
import PasswordInput from "./PasswordInput";
import GoogleButton from "./GoogleButton";

export default function RegisterForm() {
  const [state, action, isPending] = useActionState(signUp, null);

  return (
    <form action={action} className="space-y-6">
      {state?.error && (
        <div className="rounded-lg bg-error-container/50 border border-error/20 px-4 py-3 text-sm text-error">
          {state.error}
        </div>
      )}

      {/* Full Name */}
      <div className="space-y-1.5">
        <label
          htmlFor="full_name"
          className="block text-xs font-semibold text-on-surface-variant tracking-wider uppercase ml-1"
        >
          Full Name
        </label>
        <input
          id="full_name"
          name="full_name"
          type="text"
          placeholder="Elias Thorne"
          required
          className="w-full px-4 py-3 bg-surface-container-high border-none rounded-lg focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-300 placeholder:text-outline/50 text-on-surface outline-none"
        />
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <label
          htmlFor="email"
          className="block text-xs font-semibold text-on-surface-variant tracking-wider uppercase ml-1"
        >
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="elias@atelier.com"
          required
          className="w-full px-4 py-3 bg-surface-container-high border-none rounded-lg focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-300 placeholder:text-outline/50 text-on-surface outline-none"
        />
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <label
          htmlFor="reg-password"
          className="block text-xs font-semibold text-on-surface-variant tracking-wider uppercase ml-1"
        >
          Password
        </label>
        <PasswordInput id="reg-password" name="password" />
      </div>

      {/* Submit */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isPending}
          className="w-full py-4 px-6 bg-primary-gradient text-on-primary font-semibold rounded-lg shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex justify-center items-center gap-2 group disabled:opacity-70 disabled:scale-100"
        >
          {isPending ? "Creating account…" : "Create Account"}
          {!isPending && (
            <ArrowRight
              size={18}
              strokeWidth={2}
              className="group-hover:translate-x-1 transition-transform"
            />
          )}
        </button>
      </div>

      {/* Divider */}
      <div className="relative flex items-center">
        <div className="flex-grow border-t border-outline-variant/20" />
        <span className="flex-shrink mx-4 text-xs font-medium text-outline uppercase tracking-widest">
          Or
        </span>
        <div className="flex-grow border-t border-outline-variant/20" />
      </div>

      <GoogleButton label="Sign in with Google" />

      <div className="text-center">
        <p className="text-on-surface-variant text-sm">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-primary font-semibold hover:underline underline-offset-4 ml-1 transition-all"
          >
            Log In
          </Link>
        </p>
      </div>
    </form>
  );
}
