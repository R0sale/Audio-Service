import z from "zod";

export const UploadScheme = z.object({
    title: z.string().min(1, {message: "Title is required"}),
    artist: z.string().min(1, {message: "Artist is required"}),
    durationInSeconds: z.number().min(1, {message: "Duration must be greater than 0"}),
    hasCover: z.boolean(),
    album: z.string().nullable(),
});