import type { Metadata, Viewport } from "next";
import "./globals.css";
import { VeerProvider } from "@/context/VeerContext";
import { AppShell } from "@/components/AppShell";
import { PwaRegister } from "@/components/PwaRegister";

export const metadata: Metadata = {
  title: "HomeFront — A bridge for those who bridged us",
  description:
    "Free rank-aware second-career, enterprise, finance, mental health, and community platform for retired Indian defence personnel (NCOs, JCOs, Officers).",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#0B4DA2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <VeerProvider>
          <PwaRegister />
          <AppShell>{children}</AppShell>
        </VeerProvider>
      </body>
    </html>
  );
}
