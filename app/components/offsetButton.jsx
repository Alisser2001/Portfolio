export default function OffsetButton({ as: Component = "a", radius = "rounded-lg", className, ...props }) {
    return (
        <span className="relative inline-flex has-[:disabled]:opacity-60">
            <span className={`absolute inset-0 bg-accent ${radius}`}></span>
            <Component
                className={`relative flex justify-center items-center h-12 border-2 border-accent bg-background font-medium text-fg hover:text-accent cursor-pointer transition-[transform,color,background-color] duration-150 motion-safe:hover:-translate-x-1 motion-safe:hover:-translate-y-1 active:bg-raised motion-safe:active:translate-x-0 motion-safe:active:translate-y-0 disabled:cursor-not-allowed disabled:hover:text-fg motion-safe:disabled:hover:translate-x-0 motion-safe:disabled:hover:translate-y-0 ${radius} ${className}`}
                {...props}
            />
        </span>
    )
}
