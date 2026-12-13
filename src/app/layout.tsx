import { Instrument_Sans } from "next/font/google";

import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";

import { Navbar } from "@/components/navbar/navbar";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "BetterAuth",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
        instrumentSans.variable,
      )}
      // next-themes adds the "dark" class to <html> before React loads, so
      // the server's HTML and the browser's differ here on purpose.
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
          {/* Inside the provider, so toasts follow the chosen theme */}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
