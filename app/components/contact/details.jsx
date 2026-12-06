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
            <h3 className="text-2xl sm:text-4xl font-bold text-blue-400 mb-8">
                Get In Touch…
            </h3>
            <p className="text-gray-200 text-lg leading-relaxed mb-8">
                I am currently looking for new opportunities, and my inbox is always open to interesting conversations. If you have any proposals, questions, or simply want to say hello, I would be delighted to hear from you and will happily get back to you as soon as possible!
            </p>
            <p className="max-w-full break-all text-lg sm:text-2xl font-bold text-gray-100 mb-8">
                {EMAIL}
            </p>
            <CopyEmailButton>
                <OffsetButton href={`mailto:${EMAIL}`} className="w-44 text-lg">
                    <MailIcon className="mr-2" />
                    Email me
                </OffsetButton>
            </CopyEmailButton>
            <ul className="flex flex-wrap justify-center gap-4 mt-4">
                {PROFILES.map(({ href, label, Icon }) => (
                    <li key={label}>
                        <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[44px] px-2 text-gray-200 hover:text-blue-400 transition-colors">
                            <Icon size={24} />
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}
