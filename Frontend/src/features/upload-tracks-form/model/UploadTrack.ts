export interface UploadTrack {
    title: string;
    artist: string;
    album: string | null;
    durationInSeconds: number;
    hasCover: boolean;
}