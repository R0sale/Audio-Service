
namespace Application.DTOs.Requests;

public class ChangeTrackStatusToReadyRequest
{
    public string AudioBlobName { get; set; }
    public string? CoverBlobName { get; set; }
}