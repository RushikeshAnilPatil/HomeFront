import type { Metadata, Viewport } from "next";
import { Geo, Open_Sans } from "next/font/google";
import "./globals.css";
import { VeerProvider } from "@/context/VeerContext";
import { AppShell } from "@/components/AppShell";
import { PwaRegister } from "@/components/PwaRegister";

const geo = Geo({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-geo",
  display: "swap",
});

const openSans = Open_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VeerSetu — A bridge for those who bridged us",
  description:
    "Free rank-aware second-career, enterprise, and Seva platform for retired Indian defence personnel (NCOs, JCOs, Officers).",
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
    <html lang="en" className={`${geo.variable} ${openSans.variable}`}>
      <body className="antialiased">
        <VeerProvider>
          <PwaRegister />
          <AppShell>{children}</AppShell>
        </VeerProvider>
      </body>
    </html>
  );
}
