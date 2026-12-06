export default function SectionHeading({ title, align = "left" }) {
    return (
        <div className={`flex flex-wrap items-center gap-x-8 gap-y-3 mb-12 w-full ${align === "right" ? "flex-row-reverse" : ""}`}>
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-100">
                {title}
            </h2>
            <div className="flex-1 min-w-[4rem] h-px bg-blue-400"></div>
        </div>
    )
}
