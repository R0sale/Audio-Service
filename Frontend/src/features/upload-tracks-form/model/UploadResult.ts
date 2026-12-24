export interface UploadResult {
    uploadCoverUrl: string | null;
    coverUrlBlobName: string | null;
    audioUrlBlobName: string;
    uploadAudioUrl: string;
    trackId: string;
}