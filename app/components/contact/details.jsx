import OffsetButton from "../offsetButton";
import CopyEmailButton from "./copyEmailButton";
import { GithubIcon, LinkedinIcon, MailIcon } from "../icons";
import { EMAIL } from "./email";

const PROFILES = [
    { href: "https://www.linkedin.com/in/alisser2001/", label: "LinkedIn", Icon: LinkedinIcon },
    { href: "https://github.com/Alisser2001", label: "GitHub", Icon: GithubIcon },
];

// Franja: apilada en móvil; desde lg, una fila con el saludo a la izquierda y los contactos a la derecha.
// Desde lg: dos columnas iguales (las del hero), saludo a la izquierda y contactos alineados a la izquierda de la derecha.
// El aviso de "Copy email" va debajo (absoluto) para no empujar el contenido.
export default function Details() {
    return (
        <div className="flex flex-col gap-6 w-full lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-12">
            <div>
                <h2 className="text-2xl font-medium tracking-tight text-fg mb-2">Say Hello</h2>
                <p className="text-fg-2 leading-relaxed">
                    I&apos;m open to new opportunities. If you have a project, a question or just want to say hello, send me an email.
                </p>
            </div>
            <div className="relative flex flex-col items-start gap-4 lg:gap-3">
                <p className="max-w-full break-all font-mono text-sm lg:text-base text-fg">{EMAIL}</p>
                <div className="flex flex-col items-start gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-3 lg:gap-y-1">
                    <div>
                        <CopyEmailButton>
                            <OffsetButton href={`mailto:${EMAIL}`} className="w-36 text-base">
                                <MailIcon className="mr-2" />
                                Email me
                            </OffsetButton>
                        </CopyEmailButton>
                    </div>
                    <ul className="flex flex-wrap gap-4 lg:gap-2 -ml-2">
                        {PROFILES.map(({ href, label, Icon }) => (
                            <li key={label}>
                                <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[44px] px-2 text-fg-2 hover:text-accent transition-colors">
                                    <Icon size={24} />
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}
