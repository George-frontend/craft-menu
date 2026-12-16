import { PublicNavbar } from "../components/layout/PublicNavbar";
import { Hero } from "../components/sections/Hero";
import { Features } from "../components/sections/Features";
import { Cta } from "../components/sections/Cta";
import { Footer } from "../components/layout/Footer";

export const Landing = () => {

    return (
        <>
            <PublicNavbar />
            <main>
                <Hero />
                <Features />
                <Cta />
            </main>
            <Footer />
        </>
    )
}