import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { IntroLoader } from "@/components/intro-loader";

export const metadata: Metadata = {
  title: "TravelSync — Plan, Compare & Book Your Next Journey",
  description:
    "Discover destinations, compare travel packages, plan custom trips with live cost estimates, and book with trusted agents.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">
        <Providers>
          <IntroLoader />
          {children}
        </Providers>
      </body>
    </html>
  );
}
