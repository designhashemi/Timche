import type { Metadata } from "next";
import localFont from "next/font/local";
import { AppState } from "@/components/app-state";
import { Shell } from "@/components/shell";
import "./globals.css";

const iranSans = localFont({
  src: [
    { path: "../../public/fonts/iransans-fa-regular.ttf", weight: "400" },
    { path: "../../public/fonts/iransans-fa-medium.ttf", weight: "500 600" },
    { path: "../../public/fonts/iransans-fa-bold.ttf", weight: "700 900" },
  ],
  variable: "--font-iran-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "تیمچه | مارکت‌پلیس کالا و خدمات", template: "%s | تیمچه" },
  description: "خرید کالا و رزرو خدمات از فروشگاه‌های مختلف در تیمچه.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl" className={iranSans.variable} suppressHydrationWarning><body>
    <AppState><Shell>{children}</Shell></AppState>
  </body></html>;
}
