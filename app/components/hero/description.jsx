import OffsetButton from "../offsetButton";
import { GithubIcon, LinkedinIcon, MailIcon } from "../icons";
import { EMAIL } from "../contact/email";

const SOCIAL_LINKS = [
    { href: "https://github.com/Alisser2001", label: "GitHub", Icon: GithubIcon },
    { href: "https://www.linkedin.com/in/alisser2001/", label: "LinkedIn", Icon: LinkedinIcon },
    { href: `mailto:${EMAIL}`, label: "Email me", Icon: MailIcon },
];

export default function Description() {
    return (
        <div className="w-full h-auto flex flex-row flex-wrap justify-start items-center gap-3 animate-enter mt-8" style={{ animationDelay: "180ms" }}>
            <OffsetButton href="https://alidev-certificates.vercel.app/" target="_blank" className="w-44 text-base">
                Certificates
            </OffsetButton>
            <div className="flex space-x-3">
                {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                    <a key={href} href={href} aria-label={label} className="inline-flex text-fg-2 hover:text-accent transition-colors">
                        <Icon size={32} />
                    </a>
                ))}
            </div>
        </div>
    )
}
