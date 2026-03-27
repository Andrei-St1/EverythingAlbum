import Image from "next/image";
import { Users, QrCode, LayoutDashboard, CheckCircle } from "lucide-react";

export default function Features() {
  return (
    <section className="py-24 px-8 md:px-20 bg-surface-container-low">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl md:text-5xl text-primary font-light mb-4">
              Crafted for Connection
            </h2>
            <p className="text-on-surface-variant text-lg">
              A suite of elegant tools designed to make shared memories feel
              effortless and look timeless.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Collaborative Uploads — spans 2 cols */}
          <div className="md:col-span-2 bg-surface-container-lowest p-10 rounded-xl shadow-[0_12px_40px_rgba(78,68,74,0.06)] flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                <Users size={22} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl text-on-surface mb-4">
                Collaborative Uploads
              </h3>
              <p className="text-on-surface-variant leading-relaxed max-w-md">
                Every guest becomes a storyteller. Instant, high-resolution
                uploads directly from their mobile device to your shared
                gallery.
              </p>
            </div>
            <div className="mt-12 relative overflow-hidden rounded-lg aspect-video">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuChwXT7eSiaeULI85o-HJWspA_U3IrPDFYilMa_5rZuGM1ZpXNwmxEcvvJQF1gZyGOJlFcmTXVOhJpi-tcgPfy9QYUDte3c_OVS9x-2RQ-d-N4DGoNlZAZx4NAQ6V9-ZqjvlMEzqagfW4sRP1dj9FFwXX848Shyk0OhDkIKRL-IrMsu_2oZT_87RhfayTI8Zmbwy_YZDvw3CcXKWZEtw1iRdZkX3NYnhdFhunfR7VRMpD4bqiIkEekkvWBbPbpFqxvoSKHx9WW0nI0"
                alt="Mobile phones displaying a shared photo stream of wedding photos"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Card 2: QR Code Sharing */}
          <div className="bg-primary text-on-primary p-10 rounded-xl flex flex-col justify-between shadow-xl">
            <div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <QrCode size={22} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl mb-4">QR Code Sharing</h3>
              <p className="text-on-primary/80 leading-relaxed">
                Print your unique code on table cards or displays. One scan,
                zero friction — your guests are instantly part of the album.
              </p>
            </div>
            <div className="mt-8 bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10">
              <div className="aspect-square bg-white rounded-md flex items-center justify-center">
                <div className="w-32 h-32 bg-primary/5 rounded border-2 border-primary/20 flex items-center justify-center">
                  <QrCode size={48} strokeWidth={1} className="text-primary" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Admin Controls — full width */}
          <div className="md:col-span-3 bg-surface-container-lowest p-10 rounded-xl shadow-[0_12px_40px_rgba(78,68,74,0.06)] grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 relative overflow-hidden rounded-lg aspect-video bg-surface-container-low border border-outline-variant/15">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9eisc5jero8JcVdspmAmnYX8WT90jcsmSH1jJuWbRBDcEl6jHk9zO-Wyoe9OxfTlimfIO4g287BhZJ-BARvbF5jO4Hfn7FLYgSDti3iRqwpUhoorQdjNNpCi4ziOIRsiMe0Tktc8ZNbaslTrjo8RXOlgGnczUckGNQwO4MvOQG1OBrZ4iH7C79TJgH1S2Pos_U5K7VESb2qLtw9KGua8NmObBNvjg3DcaU4b7MkFzr88V3ZziusG0yDc89dojEjgMWm-TpeuaqH8"
                alt="Sleek admin dashboard showing photo analytics and moderation tools"
                fill
                className="object-cover opacity-90"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-6 text-secondary">
                <LayoutDashboard size={22} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl text-on-surface mb-4">
                Intelligent Admin Controls
              </h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">
                Curate with ease. Approve photos, manage guest permissions, and
                organize folders with an interface as beautiful as your gallery.
              </p>
              <ul className="space-y-3">
                {[
                  "Instant Moderation",
                  "High-Res Batch Downloads",
                  "Custom Privacy Toggles",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-on-surface-variant"
                  >
                    <CheckCircle
                      size={18}
                      strokeWidth={1.5}
                      className="text-primary shrink-0"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
