import type { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";
import AuthFooter from "@/components/auth/AuthFooter";

export const metadata: Metadata = {
  title: "Create Account | Everything Album",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Decorative background blurs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] rounded-full bg-primary-container/10 blur-[120px]" />
        <div className="absolute top-[60%] -right-[10%] w-[50%] h-[50%] rounded-full bg-secondary-container/10 blur-[150px]" />
      </div>

      <main className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="relative w-full max-w-md">
          {/* Vellum offset layer */}
          <div className="absolute -top-4 -right-4 w-full h-full bg-surface-container-low/50 rounded-xl -z-10" />

          {/* Card */}
          <div className="bg-surface-container-lowest shadow-[0_12px_40px_rgba(78,68,74,0.06)] rounded-xl p-8 md:p-12 border border-outline-variant/10">
            {/* Brand */}
            <div className="text-center mb-10">
              <h1 className="font-serif text-3xl md:text-4xl font-light italic text-primary tracking-tight">
                Everything Album
              </h1>
              <p className="mt-4 text-on-surface-variant text-sm tracking-wide uppercase">
                Join the Curation
              </p>
            </div>

            <RegisterForm />
          </div>

          {/* Asymmetric editorial quote — large screens only */}
          <div className="absolute -bottom-20 -left-12 hidden lg:block w-48 opacity-60">
            <p className="font-serif italic text-secondary text-sm leading-relaxed">
              &ldquo;Every image is a story waiting to be told, every memory a
              legacy preserved.&rdquo;
            </p>
          </div>
        </div>
      </main>

      <AuthFooter />
    </div>
  );
}
