import Image from "next/image";
import Section from "../components/section";
import Title from "../components/hero/title";
import Description from "../components/hero/description";

// La foto va encima del texto en móvil (pequeña, sin alargar el hero) y a la derecha desde lg.
// En el DOM el texto va primero, para que el orden de lectura empiece por el nombre.
export default function Hero() {
    return (
        <Section id="hero" spacing="md:pt-20 pt-28 lg:pt-36" className="min-h-[80dvh] lg:min-h-0">
            <div className="grid w-full lg:max-w-4xl lg:self-start gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12">
                <div className="order-2 lg:order-1">
                    <Title />
                    <Description />
                </div>
                <div className="order-1 lg:order-2 lg:justify-self-end shrink-0 w-24 sm:w-28 lg:w-60 aspect-square overflow-hidden rounded-xl border border-line-strong animate-enter" style={{ animationDelay: "240ms" }}>
                    <Image
                        src="/perfil.jpg"
                        alt="Portrait of Estiven Muñoz, with curly dark hair and a black shirt, against a blue background"
                        width={496}
                        height={503}
                        sizes="(min-width: 1024px) 240px, (min-width: 640px) 112px, 96px"
                        priority
                        className="w-full h-full object-cover saturate-[.7] brightness-90"
                    />
                </div>
            </div>
        </Section>
    )
}
