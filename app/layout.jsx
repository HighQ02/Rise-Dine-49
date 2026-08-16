import { Bricolage_Grotesque, Inter, Comic_Neue, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const comic = Comic_Neue({
  subsets: ["latin"],
  variable: "--font-comic",
  weight: ["400", "700"],
  display: "swap",
});

export const metadata = {
  title: "Rise & Dine 49 — кофе, еда, настроение",
  description: "Яркая кофейня Rise & Dine 49. Меню, атмосфера и как нас найти.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${display.variable} ${inter.variable} ${comic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
