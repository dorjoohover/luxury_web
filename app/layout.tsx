import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cookies } from "next/headers";
import { API, Api } from "@/utils/api";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { deleteCookie } from "./actions/logout";
import { Toaster } from "sonner";
import Script from "next/script";

const pfd = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Infinite Luxury",
  description: "descipriotn",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const store = await cookies();
  const token = store.get("token")?.value;

  const me = async () => {
    try {
      const res = await fetch(`${API[Api.user]}/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      });
      const data = await res.json();
      if (data.succeed) {
        return data;
      } else {
        deleteCookie();
      }
    } catch (error) {
      deleteCookie();
    }
  };
  let user = null;
  if (token) user = await me();
  if (!token) user = null;
  return (
    <html lang="en">
      <body
        className={`${pfd.variable} ${inter.variable} antialiased bg-background`}
      >
        <Navbar user={user} />
        <Toaster position="top-center" richColors />
        {children}
        {/* <Script
          id="sendpulse-chatbot-widget"
          src="YOUR_SENDPULSE_WIDGET_SCRIPT_SRC"
          strategy="afterInteractive" // Loads the script after the page is interactive
        /> */}
        <Footer />
      </body>
    </html>
  );
}
