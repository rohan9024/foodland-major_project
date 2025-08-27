"use client";

import { ClientNavbar } from "@/components/client-navbar";
import { Toaster } from "sonner";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <ClientNavbar />
      <main className="flex-1 container py-6">{children}</main>
      <footer className="border-t py-4 bg-background">
        <div className="container flex items-center justify-between text-sm text-muted-foreground">
          <p>© 2023 Foodland. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground">
              Terms
            </a>
            <a href="#" className="hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground">
              Contact
            </a>
          </div>
        </div>
      </footer>
      <Toaster position="top-right" />
    </div>
  );
}
