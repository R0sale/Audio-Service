

export const uploadToBlobStorage = async (audioFile: File, uploadUrl: string) => {
    const result = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
            'x-ms-blob-type': 'BlockBlob',
            'Content-Type': audioFile.type,
        },
        body: audioFile
    })

    if (!result.ok) {
        throw new Error('Failed to upload audio file')
    }
}