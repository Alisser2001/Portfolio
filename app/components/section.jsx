export default function Section({ id, spacing = "mt-32", className = "", children }) {
    return (
        <section id={id} className={`flex flex-col w-full justify-center items-center scroll-mt-24 ${spacing} ${className}`}>
            {children}
        </section>
    )
}
