import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import QuoteSection from "@/components/landing/Quote";
import Footer from "@/components/landing/Footer";
import MobileNav from "@/components/landing/MobileNav";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <Hero />
        <Features />
        <QuoteSection />
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}
