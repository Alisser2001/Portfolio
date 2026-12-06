import Image from "next/image";
import Section from "../components/section";
import Title from "../components/hero/title";
import Description from "../components/hero/description";
import Technologies from "../components/hero/technologies";

// Una sola columna hasta tablet: foto, nombre, lema, párrafo, botones y tecnologías.
// Desde lg, dos columnas: a la izquierda la presentación; a la derecha las tecnologías,
// con su borde superior a la altura del nombre (foto de 112px + 24px de separación).
export default function Hero() {
    return (
        <Section id="hero" spacing="pt-28 md:pt-20 lg:pt-32">
            <div className="grid w-full gap-10 lg:grid-cols-2 lg:gap-x-12 lg:items-start">
                <div>
                    <div className="w-24 sm:w-28 aspect-square mb-6 overflow-hidden rounded-xl border border-line-strong animate-enter">
                        <Image
                            src="/perfil.jpg"
                            alt="Portrait of Estiven Muñoz, with curly dark hair and a black shirt, against a blue background"
                            width={496}
                            height={503}
                            sizes="(min-width: 640px) 112px, 96px"
                            priority
                            className="w-full h-full object-cover saturate-[.7] brightness-90"
                        />
                    </div>
                    <Title />
                    <Description />
                </div>
                <div className="lg:mt-[8.5rem]">
                    <Technologies />
                </div>
            </div>
        </Section>
    )
}
