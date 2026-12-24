import type { State } from "@/entities/component-state"
import { CircleCheck, Upload } from "lucide-react"
import type { Dispatch, SetStateAction } from "react"

interface ReadyViewProps {
    setState: Dispatch<SetStateAction<State>>
}

export const ReadyView = ({ setState }: ReadyViewProps) => {
    return (
        <div
                    role="status"
                    className="mx-auto flex min-h-80 max-w-4xl flex-col items-center justify-center gap-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-6 py-16 text-center"
                >
                    <span className="relative flex size-20 items-center justify-center">
                        <span className="absolute inset-0 rounded-full bg-emerald-500/20 motion-safe:animate-ping motion-safe:[animation-iteration-count:1]" />
                        <span className="relative flex size-20 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-400/30">
                            <CircleCheck className="size-9 text-emerald-400" />
                        </span>
                    </span>
                    <h2 className="text-2xl font-bold tracking-tight text-white">Track uploaded</h2>
                    <p className="max-w-sm text-sm text-muted">
                        Your track has been uploaded and is now available in your library.
                    </p>
                    <button
                        type="button"
                        onClick={() => setState({ status: 'idle' })}
                        className="mt-2 flex cursor-pointer items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                        <Upload className="size-4" />
                        Upload another track
                    </button>
                </div>
    )
}