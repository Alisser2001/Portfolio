import Image from "next/image";
import technologies from "../../../content/technologies.json";
import { TAG_CLASS } from "../tagClass";

export default function Description() {
    return (
        <div className="flex flex-col-reverse lg:flex-row justify-between items-center lg:items-start gap-12 w-full">
            <div className="lg:col-span-2 space-y-6">
                <p className="text-gray-200 text-lg leading-relaxed">
                    I care about code that stays easy to change: clear architecture, low technical debt and systems you can
                    monitor. I&apos;ve applied hexagonal architecture and domain-driven design, set up CI/CD pipelines in the
                    cloud, and integrated services such as OpenAI and AWS Rekognition into real products.
                </p>
                <ul className="flex flex-wrap gap-2 mt-6">
                    {technologies.map((skill) => (
                        <li
                            key={skill}
                            className={`${TAG_CLASS} px-4 py-1.5 text-sm md:text-base`}>
                            {skill}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="flex justify-center lg:justify-end">
                <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-lg overflow-hidden border-2 border-blue-400/30">
                    <Image
                        src="/perfil.jpg"
                        alt="Estiven Muñoz"
                        width={320}
                        height={320}
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </div>
    )
}