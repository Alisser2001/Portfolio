"use client";
import { useEffect, useState } from "react";
import useScrollDirection from "../../hooks/useScrollDirection";
import Logo from "../components/navbar/logo";
import Options from "../components/navbar/options";
import ResumeButton from "../components/navbar/resumeButton";
import MobileMenu from "../components/navbar/mobileMenu";
import { NAV_ITEMS } from "../components/navbar/navItems";

export default function NavBar() {
    const [activeSection, setActiveSection] = useState(NAV_ITEMS[0].id);
    const [isMenuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // La última sección puede no llegar arriba: al final de la página cuenta como activa.
            const { scrollHeight } = document.documentElement
            if (window.innerHeight + window.scrollY >= scrollHeight - 2) {
                setActiveSection(NAV_ITEMS[NAV_ITEMS.length - 1].id)
                return
            }
            const current = NAV_ITEMS.find(({ id }) => {
                const element = document.getElementById(id)
                if (element) {
                    const rect = element.getBoundingClientRect()
                    return rect.top <= 100 && rect.bottom >= 100
                }
                return false
            })
            if (current) setActiveSection(current.id)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, []);

    const showNav = useScrollDirection();
    return (
        <nav className={`flex flex-row w-full h-20 justify-center items-center transition-transform duration-300 fixed bg-background z-50 [&:has(:focus-visible)]:translate-y-0 motion-reduce:translate-y-0 shadow-[0_10px_20px_-2px_#101010] ${showNav || isMenuOpen ? 'transform translate-y-0' : 'transform -translate-y-24'}`}>
            <Logo />
            <Options activeSection={activeSection} />
            <ResumeButton />
            <MobileMenu activeSection={activeSection} isOpen={isMenuOpen} onOpenChange={setMenuOpen} />
        </nav>
    )
}
