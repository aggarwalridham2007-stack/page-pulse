import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Page Pulse | URL Auditor",
  description: "Audit any URL for basic SEO and structure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen flex flex-col bg-[#0a0a0a] text-white selection:bg-purple-500/30`}>
        {/* Animated background gradient effect */}
        <div className="fixed inset-0 z-[-1] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-[#0a0a0a] to-[#0a0a0a]"></div>
        
        <main className="flex-grow relative overflow-hidden">
          {children}
        </main>
        
        <footer className="py-8 text-center border-t border-white/5 bg-black/20 backdrop-blur-md">
          <p className="text-sm text-gray-500">
            <a 
              href="https://digitalheroesco.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 hover:underline transition-colors font-medium tracking-wide"
            >
              Built for Digital Heroes Training Task
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
