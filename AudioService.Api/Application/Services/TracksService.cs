using Application.Contracts;
using Application.DTOs;
using Domain.Errors;
using Domain.Models;
using Domain.Shared;
using Domain.Enums;
using System.Net;
using Application.Mappers;
using Application.DTOs.Responses;

namespace Application.Services
{
    public class TracksService : ITracksService
    {
        private readonly ITracksRepository _repository;
        private readonly IMediaStorage _storage;

        public TracksService(ITracksRepository repository, IMediaStorage storage)
        {
            _repository = repository;
            _storage = storage;
        }

        public async Task<Result<TrackDto>> GetTrackByIdAsync(Guid trackId, CancellationToken ct)
        {
            var track = await _repository.GetTrackByIdAsync(trackId, ct);

            if (track == null)
                return Result<TrackDto>.Failure(new ObjectNotFoundError($"Couldn't find track with trackId {trackId}"));

            var result = track.ToTrackDto(_storage);

            return Result<TrackDto>.Success(result);
        }

        public async Task<IEnumerable<TrackDto>> GetPopularTracksAsync(int numberofTracks, CancellationToken ct)
        {
            var tracks = await _repository.GetPopularTracksAsync(numberofTracks, ct);

            return tracks.ToTracksDto(_storage);
        }

        public async Task<Result<UploadTrackResponse>> UploadTrackAsync(CreateTrackDto track, string userId, CancellationToken ct)
        {
            try
            {
                var audioBlobName = $"{Guid.NewGuid()}.mp3";
                var coverBlobName = track.HasCover ? $"{Guid.NewGuid()}.jpg" : null;

                var audioUrl = _storage.CreateWriteToken(MediaKind.Audio, audioBlobName);
                var coverUrl = coverBlobName != null ? _storage.CreateWriteToken(MediaKind.Cover, coverBlobName) : null;

                var trackId = Guid.NewGuid();

                var newTrack = new Track
                {
                    Id = trackId,
                    Title = track.Title,
                    Artist = track.Artist,
                    Album = track.Album,
                    DurationInSeconds = track.DurationInSeconds,
                    AudioBlobName = audioBlobName,
                    CoverBlobName = coverBlobName,
                    CreatedByUserId = userId,
                    Status = TrackStatus.Pending
                };

                await _repository.AddTrackAsync(newTrack, ct);

                var response = new UploadTrackResponse
                {
                    UploadCoverUrl = coverUrl,
                    UploadAudioUrl = audioUrl,
                    CoverUrlBlobName = coverBlobName,
                    AudioUrlBlobName = audioBlobName,
                    TrackId = trackId.ToString(),
                };

                return Result<UploadTrackResponse>.Success(response);
            }
            catch (Exception ex)
            {
                return Result<UploadTrackResponse>.Failure(new InternalServerError($"An error occurred while uploading the track: {ex.Message}"));
            }
        }

        public async Task<Result> ChangeStatusToReadyAsync(Guid trackId, string audioBlobName, string? coverBlobName, CancellationToken ct)
        {
            var audioBlobExists = await _storage.ExistsAsync(MediaKind.Audio, audioBlobName, ct);

            if (!audioBlobExists)
                return Result.Failure(new ObjectNotFoundError("Couldn't find the track in blob storage"));

            if (!string.IsNullOrWhiteSpace(coverBlobName))
            {
                var coverBlobExists = await _storage.ExistsAsync(MediaKind.Audio, audioBlobName, ct);

                if (!coverBlobExists)
                    return Result.Failure(new ObjectNotFoundError("Couldn't find the cover in blob storage"));
            }

            var result = await _repository.ChangeTrackStatusAsync(trackId, TrackStatus.Ready, ct);

            if (!result)
                return Result.Failure(new InternalServerError("Couldn't update the track status."));

            return Result.Success();
        }
    }
}
