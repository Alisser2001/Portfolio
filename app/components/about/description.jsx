import Image from "next/image";
import technologies from "../../../content/technologies.json";

export default function Description() {
    return (
        <div className="flex flex-col lg:flex-row lg:justify-between gap-8 lg:gap-16 w-full">
            <div className="order-2 lg:order-1 max-w-2xl">
                <p className="text-fg-2 text-lg leading-relaxed">
                    I have over 4 years of experience building applications, APIs and distributed architectures. My work covers CI/CD, infrastructure as code with Terraform, observability and security, as well as generative AI projects with Azure AI Foundry. I care about software that stays maintainable and scalable.
                </p>
                <dl className="flex flex-col gap-4 mt-8">
                    {technologies.map(({ group, items }) => (
                        <div key={group} className="flex flex-col sm:flex-row gap-1 sm:gap-6">
                            <dt className="sm:w-28 shrink-0 text-sm text-fg-3">{group}</dt>
                            <dd>
                                <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm text-fg-2">
                                    {items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
            <div className="order-1 lg:order-2 shrink-0 w-24 h-24 lg:w-40 lg:h-40 overflow-hidden rounded-xl border border-line-strong">
                <Image
                    src="/perfil.jpg"
                    alt="Estiven Muñoz"
                    width={320}
                    height={320}
                    sizes="160px"
                    className="w-full h-full object-cover saturate-[.7] brightness-90"
                />
            </div>
        </div>
    )
}
