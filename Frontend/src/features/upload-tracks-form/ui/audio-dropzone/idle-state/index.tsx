import type { LocalUploadingState } from "@/features/upload-tracks-form/model/LocalUploadingState"
import type { UploadTrack } from "@/features/upload-tracks-form/model/UploadTrack"
import { Music } from "lucide-react"
import type { Dispatch, SetStateAction } from "react"

interface IdleState {
    setAudioState: Dispatch<SetStateAction<LocalUploadingState>>
    setTrack: Dispatch<SetStateAction<UploadTrack>>
    setAudioFile: Dispatch<SetStateAction<File | null>>
}

export const IdleState = ({ setAudioState, setTrack, setAudioFile }: IdleState) => {
    const handleAudioFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setAudioState({kind: 'loading'})
        const file = event.target.files?.[0]

        if (!file || !file.type.startsWith('audio/')) {
            return
        }
        
        const objectUrl = URL.createObjectURL(file)
        const media = document.createElement('audio')

        media.preload = 'metadata'
        media.onloadedmetadata = () => {
            URL.revokeObjectURL(objectUrl)
            const durationInSeconds = Math.floor(media.duration)

            setTrack(prevTrack => ({
                ...prevTrack,
                title: file.name,
                durationInSeconds: durationInSeconds
            }))
        }

        media.onerror = () => {
            URL.revokeObjectURL(objectUrl)
            setAudioState({ kind: 'error', message: 'Couldn\'t retrieve metadata from the media' })
        }

        media.src = objectUrl
        setAudioFile(file)
        setAudioState({kind: 'ready'})
    }

    return (
        <label
            htmlFor="audio-file"
            className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-white/15 bg-surface px-6 py-12 text-center transition-colors hover:border-accent/60 hover:bg-surface-hover"
        >
            <span className="flex size-14 items-center justify-center rounded-full bg-accent/15">
                <Music className="size-6 text-accent-hover" />
            </span>
            <span className="text-sm font-semibold text-white">
                Drag and drop an audio file or <span className="text-accent-hover underline">browse</span>
            </span>
            <span className="text-xs text-muted">MP3, WAV or FLAC, up to 50 MB</span>
            <input id="audio-file" onChange={handleAudioFileChange} name="audioFile" type="file" accept="audio/*" className="sr-only" />
        </label>
    )
}