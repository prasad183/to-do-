import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "../components/layout/Sidebar";
import { CategoryProvider } from "../contexts/CategoryContext";
import { TasksProvider } from "../contexts/TasksContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Task Manager - To-Do List",
  description: "A professional task management application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-zinc-950 via-slate-950 to-zinc-950 min-h-screen`}
      >
        <div className="fixed inset-0 opacity-30 pointer-events-none">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(59, 130, 246, 0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        <CategoryProvider>
          <TasksProvider>
            <div className="flex min-h-screen relative z-10">
              <Sidebar />
              <main className="flex-1 lg:ml-72 min-h-screen overflow-x-hidden">
                {children}
              </main>
            </div>
          </TasksProvider>
        </CategoryProvider>
      </body>
    </html>
  );
}
