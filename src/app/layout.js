import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "SCIC Store",
  description: "Your one-stop shop for quality products",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <Toaster 
          position="bottom-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#27272a',
              color: '#fafafa',
              border: '1px solid #3f3f46',
              fontSize: '14px',
              fontWeight: '400',
              padding: '12px 16px',
              borderRadius: '8px',
            },
            success: {
              style: {
                background: '#27272a',
                color: '#fafafa',
                border: '1px solid #3f3f46',
              },
              iconTheme: {
                primary: '#22c55e',
                secondary: '#27272a',
              },
            },
            error: {
              style: {
                background: '#27272a',
                color: '#fafafa',
                border: '1px solid #3f3f46',
              },
              iconTheme: {
                primary: '#ef4444',
                secondary: '#27272a',
              },
            },
          }}
        />
      </body>
    </html>
  );
}