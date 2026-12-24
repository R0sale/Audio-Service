import { LoaderCircle, RefreshCw } from "lucide-react"


interface ReadyViewProps {
    coverImage: string | undefined
    inputId: string
}

export const ReadyView = ({ coverImage, inputId }: ReadyViewProps) => {
    return (
        <div className="group relative size-full rounded-lg bg-surface-raised ring-1 ring-white/10">
            {coverImage ? (
                <img
                    src={coverImage}
                    alt="Selected cover art preview"
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
            ) : (
                <div className="flex size-full items-center justify-center">
                    <LoaderCircle className="size-5 animate-spin text-muted" />
                </div>
            )}

            <label
                htmlFor={inputId}
                className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-2 bg-black/60 text-white opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100"
            >
                <span className="flex size-10 items-center justify-center rounded-full bg-white/15">
                    <RefreshCw className="size-4" />
                </span>
                <span className="text-xs font-semibold">Replace cover</span>
            </label>
        </div>
    )
}