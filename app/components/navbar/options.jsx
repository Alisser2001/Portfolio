import { NAV_ITEMS } from "./navItems";

export default function Options({ activeSection }) {
    return (
        <ul className="hidden lg:flex flex-row text-white w-1/2 h-full justify-center items-center font-semibold text-lg">
            {NAV_ITEMS.map(({ id, label, animation }) => (
                <li key={id} className={`mr-5 ${animation}`}>
                    <a
                        href={`#${id}`}
                        className={`transition duration-200 hover:text-blue-400 cursor-pointer ${activeSection === id ? "text-blue-400" : "text-gray-300"}`}
                    >
                        {label}
                    </a>
                </li>
            ))}
        </ul>
    )
}
