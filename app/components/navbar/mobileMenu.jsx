"use client";
import { useEffect, useRef } from "react";
import OffsetButton from "../offsetButton";
import { CloseIcon, MenuIcon } from "../icons";
import { NAV_ITEMS } from "./navItems";

export default function MobileMenu({ activeSection, isOpen, onOpenChange }) {
    const containerRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (event) => {
            if (event.key !== "Escape") return;
            onOpenChange(false);
            containerRef.current.querySelector("button").focus();
        };
        const handlePointerDown = (event) => {
            if (!containerRef.current.contains(event.target)) onOpenChange(false);
        };
        // Al pasar a escritorio el menú deja de existir: se cierra.
        const desktop = window.matchMedia("(min-width: 1024px)");
        const handleResize = () => desktop.matches && onOpenChange(false);
        document.addEventListener("keydown", handleKeyDown);
        desktop.addEventListener("change", handleResize);
        document.addEventListener("pointerdown", handlePointerDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            desktop.removeEventListener("change", handleResize);
            document.removeEventListener("pointerdown", handlePointerDown);
        };
    }, [isOpen, onOpenChange]);

    return (
        <div ref={containerRef} className="lg:hidden h-full flex items-center pr-5">
            <OffsetButton
                as="button"
                type="button"
                className="w-12"
                aria-label="Menu"
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                onClick={() => onOpenChange(!isOpen)}
            >
                {isOpen ? <CloseIcon /> : <MenuIcon />}
            </OffsetButton>
            <div id="mobile-menu" hidden={!isOpen} className="absolute top-full left-0 w-full bg-background border-b border-blue-400">
                <ul className="flex flex-col font-semibold text-lg">
                    {NAV_ITEMS.map(({ id, number, label }) => (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                onClick={() => onOpenChange(false)}
                                aria-current={activeSection === id ? "true" : undefined}
                                className={`flex items-center h-12 px-5 hover:text-blue-400 focus-visible:-outline-offset-2 ${activeSection === id ? "text-blue-400" : "text-gray-100"}`}
                            >
                                <span className="text-blue-400">{number}</span>{label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
