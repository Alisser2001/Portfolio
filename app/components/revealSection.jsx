"use client";
import { useRef } from "react";
import { useIsVisible } from "../../hooks/useIsVisible";

export default function RevealSection({ id, spacing = "mt-32", className = "", children }) {
    const ref = useRef();
    const shouldReveal = useIsVisible(ref);
    return (
        <section ref={ref} id={id} className={`flex flex-col w-full text-white justify-center items-center scroll-mt-24 ${spacing} ${className} ${shouldReveal ? "animate-fade-bottom-y-4" : ""}`}>
            {children}
        </section>
    )
}
