export default function OffsetButton({ as: Component = "a", radius = "rounded-lg", className, ...props }) {
    return (
        <span className="relative inline-flex has-[:disabled]:opacity-60">
            <span className={`absolute inset-0 bg-blue-400 ${radius}`}></span>
            <Component
                className={`relative flex justify-center items-center h-12 border-2 border-blue-400 bg-background font-bold text-white hover:text-blue-400 cursor-pointer transition duration-300 motion-safe:hover:-translate-x-1 motion-safe:hover:-translate-y-1 active:bg-gray-700 motion-safe:active:translate-x-0 motion-safe:active:translate-y-0 disabled:cursor-not-allowed disabled:hover:text-white motion-safe:disabled:hover:translate-x-0 motion-safe:disabled:hover:translate-y-0 ${radius} ${className}`}
                {...props}
            />
        </span>
    )
}
