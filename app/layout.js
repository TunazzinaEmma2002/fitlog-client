import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Toast from "@/components/Toast";
import Splash from "@/components/Splash";
import ClickFx from "@/components/ClickFx";
import { StoreProvider } from "@/lib/store";

export const metadata = {
  title: "FitLog",
  description: "A dark, no-nonsense gym companion: workout library, weekly routine, plan tracker and AI coach.",
};

export const viewport = { themeColor: "#0d1015" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Oswald:wght@500;600;700&display=swap"
        />
      </head>
      <body>
        <Splash />
        <StoreProvider>
          <Nav />
          <main className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:pt-10">{children}</main>
          <Footer />
          <Toast />
          <ClickFx />
        </StoreProvider>
      </body>
    </html>
  );
}
