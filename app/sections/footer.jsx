export default function Footer() {
    return (
        <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-line mt-20">
            <div className="max-w-6xl mx-auto">
                <div className="text-center">
                    <p className="text-fg-2 text-sm flex items-center justify-center">
                        Designed and Built by<span className="text-fg font-medium ml-1">&nbsp;Alidev</span>
                    </p>
                    <p className="text-fg-3 text-xs mt-2">© {new Date().getFullYear()} Estiven Muñoz</p>
                </div>
            </div>
        </footer>
    )
}
