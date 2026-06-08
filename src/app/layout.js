import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "TestScribe AI | Auto Test Case Generator",
  description: "Generate production-ready Playwright and Cypress test cases from user stories instantly.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#09090b] text-zinc-100 min-h-screen antialiased`}>
        {/* Background ambient glow effects */}
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px]" />
        </div>
        
        <div className="relative z-10 flex flex-col min-h-screen">
          <header className="border-b border-white/5 glass sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                  TestScribe AI
                </span>
              </div>
              <nav className="flex items-center gap-4 text-sm font-medium text-zinc-400">
                <a href="#" className="hover:text-zinc-100 transition-colors">Documentation</a>
                <a href="#" className="hover:text-zinc-100 transition-colors">Pricing</a>
                <a href="#" className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full transition-all">Sign In</a>
              </nav>
            </div>
          </header>
          
          <main className="flex-1 w-full">
            {children}
          </main>
          
          <footer className="border-t border-white/5 py-8 mt-12 text-center text-sm text-zinc-500">
            <p>© {new Date().getFullYear()} TestScribe AI. Created for Enterprise QA.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
