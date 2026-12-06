import Image from "next/image";
import technologies from "../../../content/technologies.json";
import { TAG_CLASS } from "../tagClass";

export default function Description() {
    return (
        <div className="flex flex-col-reverse lg:flex-row justify-between items-center lg:items-start gap-12 w-full">
            <div className="lg:col-span-2 space-y-6">
                <p className="text-gray-200 text-lg leading-relaxed">
                    I have over 4 years of experience building applications, APIs and distributed architectures. My work covers CI/CD, infrastructure as code with Terraform, observability and security, as well as generative AI projects with Azure AI Foundry. I care about software that stays maintainable and scalable.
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