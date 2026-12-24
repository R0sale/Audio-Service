import type { LocalUploadingState } from "../../model/LocalUploadingState"
import { useState, type Dispatch, type SetStateAction } from "react"
import { CoverStateView } from "./cover-state-view"



interface CoverDropzoneProps {
    setCoverFile: Dispatch<SetStateAction<File | null>>
}

export const CoverDropzone = ({ setCoverFile }: CoverDropzoneProps) => {
    const INPUT_ID = "cover-file"

    const [coverState, setCoverState] = useState<LocalUploadingState>({kind: 'idle'})
    const [coverImage, setCoverImage] = useState<string | undefined>()

    const handleCoverFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCoverState({kind: 'loading'})
        const file = event.target.files?.[0]

        if (!file || !file.type.startsWith('image/')) {
            setCoverState({kind: 'error', message: 'File wan\'t specified or is not the image'})
            return
        }

        const reader = new FileReader()
        reader.addEventListener("load", () => {
            setCoverImage(reader.result as string | undefined)
        })

        reader.readAsDataURL(file)
        setCoverFile(file)
        setCoverState({kind: 'ready'})
    }
    
    return (
        <div className="flex w-full flex-col gap-2 self-start">
            <input
                id={INPUT_ID}
                onChange={handleCoverFileChange}
                name="coverFile"
                type="file"
                accept="image/*"
                className="sr-only"
            />

            <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                <CoverStateView coverState={coverState} coverImage={coverImage} inputId={INPUT_ID}/>
            </div>

            <p className="text-center text-xs text-muted">Cover art <span className="text-zinc-500">(optional)</span></p>
        </div>
    )
}


