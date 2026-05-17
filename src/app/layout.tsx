import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const ibmMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "AIMLVFXInfra",
    template: "%s | AIMLVFXInfra",
  },
  description:
    "Premium AI cloud infrastructure and GPU computing platform for AI, ML, Kubernetes, and VFX workloads.",
  metadataBase: new URL("https://AIMLVFXInfra.cloud"),
  openGraph: {
    title: "AIMLVFXInfra",
    description:
      "Enterprise-grade GPU cloud, AI compute, Kubernetes orchestration, and VFX rendering.",
    url: "https://AIMLVFXInfra.cloud",
    siteName: "AIMLVFXInfra",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AIMLVFXInfra",
    description:
      "Enterprise-grade GPU cloud, AI compute, Kubernetes orchestration, and VFX rendering.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${ibmMono.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
