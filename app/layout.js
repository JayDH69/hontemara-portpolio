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
      <body className="min-h-screen bg-stone-50 text-stone-950 transition-colors dark:bg-stone-950 dark:text-stone-50">
        <ThemeProvider>
          <Navbar />
          <PageReveal>
            <div className="min-h-[70vh]">{children}</div>
          </PageReveal>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
