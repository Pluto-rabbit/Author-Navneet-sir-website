import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Navneet Kampani - Your ProPer Guide",
  description: "Philosophy and insights on balancing professional and personal life by Navneet Kampani",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-gradient-to-b from-white to-blue-50 dark:from-gray-900 dark:to-gray-800 font-sans`}
      >
        {/* Simple Navigation */}
        <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div>
                <Link href="#home">
                  <Image 
                    src="/logo-1.webp" 
                    alt="Navneet Kampani Logo" 
                    width={150} 
                    height={40} 
                    className="h-10 w-auto"
                  />
                </Link>
              </div>
              
              <nav className="flex space-x-6">
                <Link href="#home" className="text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">
                  Home
                </Link>
                <Link href="#philosophy" className="text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">
                  book
                </Link>
                <Link href="#about" className="text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">
                  About
                </Link>
                <Link href="#blog" className="text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">
                  Blog
                </Link>
                <Link href="#contact" className="text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">
                  Contact
                </Link>
              </nav>
            </div>
          </div>
        </header>
        
        {children}
      </body>
    </html>
  );
}