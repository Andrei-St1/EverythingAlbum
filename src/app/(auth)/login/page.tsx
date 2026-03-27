import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";
import AuthFooter from "@/components/auth/AuthFooter";

export const metadata: Metadata = {
  title: "Log In | Everything Album",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="relative w-full max-w-[440px]">
          {/* Vellum offset paper layer */}
          <div className="absolute -top-6 -right-6 w-full h-full bg-surface-container-low rounded-xl -z-10 rotate-1" />

          {/* Card */}
          <div className="bg-surface-container-lowest shadow-[0_12px_40px_rgba(78,68,74,0.06)] rounded-xl p-10 md:p-12 border border-outline-variant/15">
            {/* Brand */}
            <div className="text-center mb-10">
              <h1 className="font-serif text-3xl font-light italic text-primary tracking-wide mb-2">
                Everything Album
              </h1>
              <p className="text-on-surface-variant text-sm tracking-tight">
                Curating your digital legacy with elegance.
              </p>
            </div>

            <LoginForm />
          </div>
        </div>
      </main>

      <AuthFooter />
    </div>
  );
}
