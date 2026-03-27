import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[921px] flex items-center overflow-hidden px-8 md:px-20 bg-surface">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full">
        {/* Text */}
        <div className="lg:col-span-6 z-10">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-primary leading-[1.1] tracking-tight mb-8">
            Collect Every <br />
            <span className="italic font-normal">Moment, Together</span>
          </h1>
          <p className="text-on-surface-variant text-lg md:text-xl max-w-lg mb-12 leading-relaxed">
            Beyond the professional lens lies a world of candid magic. Invite
            your guests to curate a shared digital heirloom from every angle of
            your celebration.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-primary-gradient text-on-primary px-8 py-4 rounded-lg font-medium tracking-wide shadow-lg hover:scale-[1.02] transition-transform duration-300">
              Get Started
            </button>
            <button className="bg-surface-container-lowest border border-outline-variant/15 text-secondary px-8 py-4 rounded-lg font-medium tracking-wide hover:bg-surface-container-low transition-colors duration-300">
              Join an Album
            </button>
          </div>
        </div>

        {/* Asymmetric Image Layout */}
        <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md">
            {/* Main image with vellum paper offset effect */}
            <div className="vellum-overlay relative aspect-[3/4] overflow-hidden rounded-lg shadow-2xl">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe19Gch1sQFvKOpzxA_6qCza8pMLK8q7Anf71UupdO-LHhVoD4-10azyG6wtdOJA3zJRqpRg27WLlBr9l2QnokpaBTV96lk5bHerer9m-LlUhSP0CG43oklrr-UE2wR7Ctlw8EcUQBWjB7SjezUlrqvqyRpatQiJu0gY3uW5cxEdcx37cmAo4E7D_-PHpDd92PTrdDm5Ls2vilwdfo9PyNGZ0HaqvHbHr3zkpOidH-_mA5d6_KhaBT-mwNzC2r9y_DaXCWCkaPa8w"
                alt="Elegant wedding dinner table setup"
                fill
                className="object-cover"
                priority
              />
            </div>
            {/* Overlapping candid photo */}
            <div className="absolute -bottom-12 -left-12 w-2/3 aspect-square relative overflow-hidden rounded-lg shadow-xl border-4 border-surface hidden md:block">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxDlwGypznLUxYQOQVjD0f2eeCcf65qTGrtPfA8s9Nj5tKWlLLaiZ1_Q_oxBG6X2c2cPDIlam4olvumiCrkw-bsW-Q4EsgX3QGPCpSyVUbva8vYV-efJOWrwFoh63RnAiTwCDmeByinAyMHj2qkGXRYd_S5MIJ_4-Q91RaCyDZhUiMIhgjSHTZ8e1PVcaC-jguXdp6IBXtMTeQQZFIJkP1V2JTnr1xqWy-L-GXrGEEsRvkrpYz1oBKMbDK0hmVTi_6ErJPHhOF0fo"
                alt="Candid photo of wedding guests laughing and taking photos"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
