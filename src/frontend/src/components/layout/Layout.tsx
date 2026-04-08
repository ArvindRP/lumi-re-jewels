import { PageTransition } from "@/components/ui/PageTransition";
import { Toaster } from "@/components/ui/sonner";
import type { ReactNode } from "react";
import { CartDrawer } from "./CartDrawer";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

interface LayoutProps {
  children: ReactNode;
  hideFooter?: boolean;
}

export function Layout({ children, hideFooter = false }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <CartDrawer />
      <PageTransition>
        <main className="flex-1 pt-16 md:pt-20">{children}</main>
      </PageTransition>
      {!hideFooter && <Footer />}
      <Toaster position="bottom-right" richColors />
    </div>
  );
}
