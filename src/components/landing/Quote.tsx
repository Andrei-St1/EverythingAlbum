import { Quote } from "lucide-react";

export default function QuoteSection() {
  return (
    <section className="py-32 px-8 text-center bg-surface">
      <div className="max-w-3xl mx-auto">
        <Quote
          size={56}
          strokeWidth={1}
          className="text-primary-container mx-auto mb-8"
        />
        <p className="font-serif text-3xl md:text-4xl text-on-surface-variant italic font-light leading-snug mb-8">
          &ldquo;Everything Album transformed our wedding. We saw moments
          through our friends&rsquo; eyes that we would have missed
          forever.&rdquo;
        </p>
        <div className="h-px w-24 bg-outline-variant/30 mx-auto mb-6" />
        <p className="font-sans text-sm tracking-widest uppercase text-secondary font-semibold">
          The Sterling-Holloway Wedding
        </p>
      </div>
    </section>
  );
}
