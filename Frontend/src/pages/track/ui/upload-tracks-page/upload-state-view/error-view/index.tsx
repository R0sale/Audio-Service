import type { State } from "@/entities/component-state"
import { CircleAlert, RotateCcw } from "lucide-react"
import type { Dispatch, SetStateAction } from "react"

interface ErrorViewProps {
    message: string
    setState: Dispatch<SetStateAction<State>>
}

export const ErrorView = ({ message, setState }: ErrorViewProps) => {
    return (
    <div
        role="alert"
        className="mx-auto flex min-h-80 max-w-4xl flex-col items-center justify-center gap-4 rounded-xl border border-red-500/40 bg-red-500/5 px-6 py-16 text-center"
    >
        <span className="flex size-20 items-center justify-center rounded-full bg-red-500/15 ring-1 ring-red-400/30">
            <CircleAlert className="size-9 text-red-400" />
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-white">Upload failed</h2>
        <p className="max-w-sm text-sm text-red-300/80">{message}</p>
        <button
            type="button"
            onClick={() => setState({ status: 'idle' })}
            className="mt-2 flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:bg-surface-hover hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
            <RotateCcw className="size-4" />
            Try again
        </button>
    </div>
    )
}