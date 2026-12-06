import OffsetButton from "../offsetButton";
import CopyEmailButton from "./copyEmailButton";
import { GithubIcon, LinkedinIcon, MailIcon } from "../icons";
import { EMAIL } from "./email";

const PROFILES = [
    { href: "https://www.linkedin.com/in/alisser2001/", label: "LinkedIn", Icon: LinkedinIcon },
    { href: "https://github.com/Alisser2001", label: "GitHub", Icon: GithubIcon },
];

// Franja en una sola fila desde xl (centrada en vertical; LinkedIn y GitHub solo con icono, con aria-label y title).
// Por debajo de xl: saludo arriba y contactos debajo, con las etiquetas visibles.
export default function Details() {
    return (
        <div className="flex w-full flex-col gap-6 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
            <div className="xl:max-w-[23rem] xl:shrink-0">
                <h2 className="text-2xl font-medium tracking-tight text-fg mb-2">Say Hello</h2>
                <p className="text-fg-2 text-sm leading-relaxed">
                    I&apos;m open to new opportunities. If you have a project, a question or just want to say hello, send me an email.
                </p>
            </div>
            <div className="relative flex flex-col items-start gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-3 lg:gap-y-2 xl:flex-nowrap xl:shrink-0">
                <p className="max-w-full break-all font-mono text-sm text-fg lg:mr-2 xl:shrink-0 xl:whitespace-nowrap">{EMAIL}</p>
                <div className="xl:shrink-0 xl:whitespace-nowrap">
                    <CopyEmailButton buttonClassName="w-auto px-4">
                        <OffsetButton href={`mailto:${EMAIL}`} className="w-auto px-4 text-base">
                            <MailIcon className="mr-2" />
                            Email me
                        </OffsetButton>
                    </CopyEmailButton>
                </div>
                <ul className="flex flex-wrap gap-4 -ml-2 lg:ml-0 lg:gap-1 xl:gap-0">
                    {PROFILES.map(({ href, label, Icon }) => (
                        <li key={label}>
                            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-2 text-fg-2 hover:text-accent transition-colors">
                                <Icon size={24} />
                                <span className="xl:hidden">{label}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
