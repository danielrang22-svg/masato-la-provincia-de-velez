import { Banner } from "@/components/Banner";
import { CartDrawer } from "@/components/CartDrawer";
import { CartToast } from "@/components/CartToast";
import { Catalog } from "@/components/Catalog";
import { Flavors } from "@/components/Flavors";
import { FloatingCartBar } from "@/components/FloatingCartBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Mantecadas } from "@/components/Mantecadas";
import { Nutrition } from "@/components/Nutrition";
import { StoreProvider } from "@/components/StoreProvider";
import {
  STRUCTURED_DATA,
  serializeJsonLd,
} from "@/lib/structured-data";

export default function HomePage() {
  return (
    <StoreProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(STRUCTURED_DATA) }}
      />
      <div className="flex min-h-dvh flex-col pb-24">
        <Header />
        <main className="flex-1">
          <Hero />
          <Flavors />
          <Banner />
          <Catalog />
          <Mantecadas />
          <Nutrition />
        </main>
        <Footer />
        <FloatingCartBar />
        <CartToast />
        <CartDrawer />
      </div>
    </StoreProvider>
  );
}
