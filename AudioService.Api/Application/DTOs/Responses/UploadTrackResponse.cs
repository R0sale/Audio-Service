namespace Application.DTOs.Responses;

public class UploadTrackResponse
{
    public string? UploadCoverUrl { get; set; }
    public string UploadAudioUrl { get; set; }
    public string? CoverUrlBlobName { get; set; }
    public string AudioUrlBlobName { get; set; }
    public string TrackId { get; set;}
}