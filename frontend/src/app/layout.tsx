import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "../components/Nav";
import { AuthProvider } from "../components/AuthProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "API Test Bench",
  description: "Frontend to test APIs with auth, XSS, and SQLi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          <div className="w-full border-b">
            <div className="max-w-6xl mx-auto p-3 flex items-center justify-between text-sm">
              <div className="font-semibold">API Test Bench</div>
              <Nav />
            </div>
          </div>
          <div>{children}</div>
        </AuthProvider>
      </body>
    </html>
  );
}
