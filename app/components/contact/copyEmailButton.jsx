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
export default function CopyEmailButton({ children, buttonClassName = "w-36" }) {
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
            <div className="flex flex-wrap items-center gap-3 lg:gap-4">
                {children}
                <button
                    type="button"
                    onClick={copyEmail}
                    className={`inline-flex justify-center items-center ${buttonClassName} h-12 text-base font-medium text-fg bg-raised border border-line-strong rounded-lg hover:border-accent hover:text-accent active:bg-surface transition-colors cursor-pointer`}
                >
                    <CopyIcon className="mr-2" />
                    Copy email
                </button>
            </div>
            <p role="status" className={`mt-3 empty:mt-0 text-sm lg:absolute lg:left-0 lg:top-full lg:mt-2 ${status === "error" ? "text-fg" : "text-accent"}`}>
                {MESSAGES[status]}
            </p>
        </>
    )
}
