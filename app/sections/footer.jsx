export default function Footer() {
    return (
        <footer className="w-full py-8 mt-20 border-t border-line">
            <p className="text-fg-2 text-sm">
                Designed and Built by<span className="text-fg font-medium ml-1">&nbsp;Alidev</span>
            </p>
            <p className="text-fg-3 text-xs mt-2">© {new Date().getFullYear()} Estiven Muñoz</p>
        </footer>
    )
}
