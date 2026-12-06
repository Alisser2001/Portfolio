"use client";
import { useState } from "react";
import { CopyIcon } from "../icons";
import { EMAIL } from "./email";

const MESSAGES = {
    idle: "",
    copied: "Email copied to clipboard.",
    error: "Couldn’t copy. Select the address above and copy it manually.",
};

// Recibe el botón principal como hijo para compartir fila y dejar el aviso debajo de ambos.
export default function CopyEmailButton({ children }) {
    const [status, setStatus] = useState("idle");

    const copyEmail = async () => {
        // Vaciar primero hace que un segundo intento se vuelva a anunciar.
        setStatus("idle");
        try {
            await navigator.clipboard.writeText(EMAIL);
            setStatus("copied");
        } catch {
            setStatus("error");
        }
    }

    return (
        <>
            <div className="flex flex-wrap justify-center items-center gap-4">
                {children}
                <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex justify-center items-center w-44 h-12 text-lg font-bold text-blue-400 border-2 border-blue-400 rounded-lg hover:bg-blue-400/20 active:bg-gray-700 transition-colors cursor-pointer"
                >
                    <CopyIcon className="mr-2" />
                    Copy email
                </button>
            </div>
            <p role="status" className={`min-h-[3rem] sm:min-h-[1.5rem] mt-3 ${status === "error" ? "text-gray-100" : "text-blue-400"}`}>
                {MESSAGES[status]}
            </p>
        </>
    )
}
