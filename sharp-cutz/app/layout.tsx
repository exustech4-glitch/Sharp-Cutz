import type { Metadata } from "next";
import { Hanken_Grotesk, Space_Grotesk } from "next/font/google";
import BotpressChat from "./components/BotpressChat";
import ThemeProvider from "./components/ThemeProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sharp Cutz | Barbershop in Benin City",
  description:
    "Haircuts, kids' cuts and home service on Sapele Road, Benin City. See the best times to come and send a booking request.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${hankenGrotesk.variable}`} suppressHydrationWarning>
      <head>
        {/* Hides only the hero intro before GSAP runs; a CSS fallback in globals.css reveals it if JS never loads. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(window.matchMedia&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion-ok")`,
          }}
        />
        <link rel="preconnect" href="https://vdk-viber-runtime-prod.bot.botpress.host" />
        <link rel="stylesheet" href="https://vdk-viber-runtime-prod.bot.botpress.host/edge/webchat.css" />
      </head>
      <body>
        <ThemeProvider>
          {children}
          <BotpressChat />
        </ThemeProvider>
      </body>
    </html>
  );
}
