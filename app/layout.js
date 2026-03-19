import { cn } from "@/lib/utils";
import connectMongo from "@/service/mongo";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Best Learners",
  description:
    "A platform for learners to share their knowledge and learn from each other.",
};

export default async function RootLayout({ children }) {
  const conn = await connectMongo();

  return (
    <html lang="en">
      <body
        className={cn(geistSans.variable, geistMono.variable, poppins.variable)}
      >
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
