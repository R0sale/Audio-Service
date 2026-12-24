using Application.Contracts;
using Domain.Models;
using Infrastucture.Persistence;
using Microsoft.EntityFrameworkCore;
using Domain.Enums;

namespace Infrastructure.Repositories
{
    public class TracksRepository : ITracksRepository
    {
        private readonly AudioDbContext _context;

        public TracksRepository(AudioDbContext context)
        {
            _context = context;
        }

        public async Task<Track?> GetTrackByIdAsync(Guid trackId, CancellationToken ct)
        {
            var track = await _context.Tracks.AsNoTracking().SingleOrDefaultAsync(x => x.Id == trackId && x.Status == TrackStatus.Ready, ct);

            return track;
        }

        public async Task<IEnumerable<Track>> GetPopularTracksAsync(int numberofTracks, CancellationToken ct)
        {
            var tracks = await _context.Tracks.AsNoTracking().Where(x => x.Status == TrackStatus.Ready).OrderBy(x => x.Title).Take(numberofTracks).ToListAsync(ct);

            return tracks;
        }

        public async Task AddTrackAsync(Track track, CancellationToken ct)
        {
            _context.Tracks.Add(track);
            
            await _context.SaveChangesAsync(ct);
        }

        public async Task<bool> ChangeTrackStatusAsync(Guid trackId, TrackStatus status, CancellationToken ct)
        {
            try
            {
                var track = await _context.Tracks.SingleAsync(x => x.Id == trackId, ct);

                track.Status = status;
                await _context.SaveChangesAsync(ct);

                return true;
            }
            catch (Exception)
            {
                return false;
            }
        }
    }
}
