import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandIntro from "@/components/BrandIntro";
import ProductGrid from "@/components/ProductGrid";
import JewelleryTypes from "@/components/JewelleryTypes";
import BespokeService from "@/components/BespokeService";
import Craftsmanship from "@/components/Craftsmanship";
import Legacy from "@/components/Legacy";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";

export default function Home() {
    return (
        <main className="min-h-screen bg-ivory selection:bg-gold-light selection:text-maroon">
            <Navbar />
            <Hero />
            <BrandIntro />
            <ProductGrid />
            <JewelleryTypes />
            <BespokeService />
            <Craftsmanship />
            <Legacy />
            <Footer />
            <CartSidebar />
        </main>
    );
}
