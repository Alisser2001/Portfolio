import { GithubIcon, LinkedinIcon } from "../components/icons";

const PROFILES = [
    { href: "https://www.linkedin.com/in/alisser2001/", label: "LinkedIn", Icon: LinkedinIcon },
    { href: "https://github.com/Alisser2001", label: "GitHub", Icon: GithubIcon },
];

export default function Footer() {
    return (
        <footer className="flex w-full items-center justify-between gap-4 py-6 mt-12 border-t border-line">
            <div>
                <p className="text-fg-2 text-sm">
                    Designed and Built by<span className="text-fg font-medium ml-1">&nbsp;Alidev</span>
                </p>
                <p className="text-fg-3 text-xs mt-2">© {new Date().getFullYear()} Estiven Muñoz</p>
            </div>
            <ul className="flex shrink-0 items-center">
                {PROFILES.map(({ href, label, Icon }) => (
                    <li key={label}>
                        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="inline-flex h-11 w-11 items-center justify-center text-fg-2 hover:text-accent transition-colors">
                            <Icon size={24} />
                        </a>
                    </li>
                ))}
            </ul>
        </footer>
    )
}
