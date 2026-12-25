import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Header from "./PublicComponents/Header/Header";
import { Provider } from "@/components/ui/provider";
import { EmotionRegistry } from "@/components/ui/emotion-registry";
import { Footer } from "./Footer/Footer";
import { WhatsAppButton } from "./ContactWithWhatsUp/WhatsAppButton";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Karam-Ghanaem",
  description:
    "portfolio of Karam Ghanaem featuring Next.js, TypeScript, Chakra UI v3, Prisma, React Query, and Dockerized applications.",
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <EmotionRegistry>
          <Provider>
            <Header/>
              {children}
            <WhatsAppButton />
            <Footer/>
          </Provider>
        </EmotionRegistry>

      </body>
    </html>
  );
}
