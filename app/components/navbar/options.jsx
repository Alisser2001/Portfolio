import { NAV_ITEMS } from "./navItems";

export default function Options({ activeSection }) {
    return (
        <ul className="hidden lg:flex flex-row w-1/2 h-full justify-center items-center font-medium text-base">
            {NAV_ITEMS.map(({ id, label }) => (
                <li key={id} className="mr-6">
                    <a
                        href={`#${id}`}
                        aria-current={activeSection === id ? "true" : undefined}
                        className={`transition-colors duration-150 hover:text-accent cursor-pointer ${activeSection === id ? "text-accent" : "text-fg-2"}`}
                    >
                        {label}
                    </a>
                </li>
            ))}
        </ul>
    )
}
