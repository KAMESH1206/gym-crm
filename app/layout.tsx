import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/app/context/ThemeContext";
import { GymProvider } from "@/app/dashboard/context/GymContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FitGym",
  description: "Advanced Gym Management System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`
          ${inter.variable} 
          antialiased
          bg-gray-100
          text-gray-900
          transition-colors duration-300
        `}
      >
        <ThemeProvider>
          <GymProvider>
            {children}
          </GymProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
