import OffsetButton from "../offsetButton";
import CopyEmailButton from "./copyEmailButton";
import { GithubIcon, LinkedinIcon, MailIcon } from "../icons";
import { EMAIL } from "./email";

const PROFILES = [
    { href: "https://www.linkedin.com/in/alisser2001/", label: "LinkedIn", Icon: LinkedinIcon },
    { href: "https://github.com/Alisser2001", label: "GitHub", Icon: GithubIcon },
];

export default function Details() {
    return (
        <div className="flex flex-col items-center w-full max-w-2xl text-center">
            <h3 className="text-2xl font-medium text-fg mb-6">
                Get In Touch…
            </h3>
            <p className="text-fg-2 text-lg leading-relaxed mb-8">
                I&apos;m open to new opportunities. If you have a project, a question or just want to say hello, send me an email.
            </p>
            <p className="max-w-full break-all font-mono text-lg sm:text-xl text-fg mb-8">
                {EMAIL}
            </p>
            <CopyEmailButton>
                <OffsetButton href={`mailto:${EMAIL}`} className="w-44 text-base">
                    <MailIcon className="mr-2" />
                    Email me
                </OffsetButton>
            </CopyEmailButton>
            <ul className="flex flex-wrap justify-center gap-4 mt-4">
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
    )
}
