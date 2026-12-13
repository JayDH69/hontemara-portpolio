import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ThemeProvider from "../components/ThemeProvider";
import PageReveal from "../components/PageReveal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Jhepy Hontemara | Designer & Developer",
  description: "Portfolio of Jhepy Hontemara, an independent designer and creative developer.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-stone-50 text-stone-950 transition-colors duration-700 dark:bg-[#050711] dark:text-stone-50">
        <ThemeProvider>
          <div className="relative isolate min-h-screen overflow-x-hidden">
            <div className="pointer-events-none fixed inset-0 -z-20 hidden opacity-70 dark:block dark:bg-[radial-gradient(circle_at_15%_20%,rgba(124,58,237,0.22),transparent_24%),radial-gradient(circle_at_82%_28%,rgba(34,211,238,0.14),transparent_22%),radial-gradient(circle_at_55%_85%,rgba(168,85,247,0.12),transparent_28%),linear-gradient(135deg,#050711,#090d1d_58%,#080616)]" />
            <div className="pointer-events-none fixed inset-0 -z-10 hidden bg-[radial-gradient(circle,rgba(255,255,255,0.75)_1px,transparent_1.5px)] [background-size:38px_38px] opacity-25 dark:block" />
            <div className="pointer-events-none fixed left-[8%] top-28 -z-10 hidden h-72 w-72 rounded-full bg-violet-500/10 blur-3xl motion-safe:animate-pulse dark:block" />
            <div className="pointer-events-none fixed bottom-20 right-[5%] -z-10 hidden h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl motion-safe:animate-pulse dark:block" />
            <Navbar />
            <PageReveal>
              <div className="min-h-[70vh]">{children}</div>
            </PageReveal>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
