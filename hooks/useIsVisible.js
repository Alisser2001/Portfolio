import { useEffect, useState } from "react";

export function useIsVisible(ref) {
    const [shouldReveal, setShouldReveal] = useState(false);

    useEffect(() => {
        let isFirstCheck = true;
        const observer = new IntersectionObserver(([entry]) => {
            // Lo que ya se ve al cargar no se anima: ocultarlo causaría un parpadeo.
            if (entry.isIntersecting) {
                if (!isFirstCheck) setShouldReveal(true);
                observer.disconnect();
            }
            isFirstCheck = false;
        });

        observer.observe(ref.current);
        return () => {
            observer.disconnect();
        };
    }, [ref]);

    return shouldReveal;
}