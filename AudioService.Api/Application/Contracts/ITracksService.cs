using Application.DTOs;
using Application.DTOs.Responses;
using Domain.Shared;

namespace Application.Contracts
{
    public interface ITracksService
    {
        Task<Result<TrackDto>> GetTrackByIdAsync(Guid trackId, CancellationToken ct);
        Task<IEnumerable<TrackDto>> GetPopularTracksAsync(int numberofTracks, CancellationToken ct);
        Task<Result<UploadTrackResponse>> UploadTrackAsync(CreateTrackDto track, string userId, CancellationToken ct);
        Task<Result> ChangeStatusToReadyAsync(Guid trackId, string audioBlobName, string? coverBlobName, CancellationToken ct);
    }
}
