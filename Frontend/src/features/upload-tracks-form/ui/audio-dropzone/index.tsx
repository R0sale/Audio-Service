import type { LocalUploadingState } from "../../model/LocalUploadingState"
import type { UploadTrack } from "../../model/UploadTrack"
import { useState, type Dispatch, type SetStateAction } from "react"
import { IdleState } from "./idle-state"
import { LoadingState } from "./loading-state"
import { ReadyState } from "./ready-state"
import { ErrorState } from "./error-state"

interface AudioDropzoneProps {
    track: UploadTrack
    setTrack: Dispatch<SetStateAction<UploadTrack>>
    setAudioFile: Dispatch<SetStateAction<File | null>>
}

export const AudioDropzone = ({ track, setTrack, setAudioFile }: AudioDropzoneProps) => {
    const [audioState, setAudioState] = useState<LocalUploadingState>({kind: 'idle'})

    switch (audioState.kind) {
        case 'idle':
            return <IdleState setAudioFile={setAudioFile} setAudioState={setAudioState} setTrack={setTrack}/>
        case 'loading':
            return <LoadingState />
        case 'ready':
            return <ReadyState track={track} />
        case 'error':
            return <ErrorState />
    }
}