import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { AssistantButton } from "@/components/assistant/AssistantButton";
import { CartDrawer } from "@/components/cart/CartDrawer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      {/* ═══ FOOTER ═══ */}
      <footer className="py-5 text-sm text-muted border-t border-border mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full overflow-hidden border border-accent/60 bg-accent-light/40 shrink-0 flex items-center justify-center">
              <Image
                src="/images/LumiereLogo.jpeg"
                alt="Lumière"
                width={36}
                height={36}
                unoptimized
                className="w-full h-full object-cover scale-110"
              />
            </span>
            <span className="text-base font-semibold tracking-wide text-accent">
              Lumière
            </span>
          </div>
          <span className="hidden sm:inline text-border" aria-hidden="true">
            |
          </span>
          <p>
            Designed &amp; Developed by{" "}
            <span className="font-semibold text-accent">Mohamed Yahia</span>
          </p>
        </div>
      </footer>
      <CartDrawer />
      <WhatsAppButton />
      <ScrollToTopButton />
      <AssistantButton />
    </div>
  );
}