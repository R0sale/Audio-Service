using System.Security.Claims;
using Application.Contracts;
using Application.DTOs;
using Application.DTOs.Requests;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AudioService.Api.Controllers
{
    [ApiController]
    [Route("api/tracks")]
    public class TracksController : ControllerBase
    {
        private readonly ITracksService _tracksService;

        public TracksController(ITracksService tracksService)
        {
            _tracksService = tracksService;
        }

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetTrackById(Guid id)
        {
            var result = await _tracksService.GetTrackByIdAsync(id, HttpContext.RequestAborted);

            if (!result.IsSuccessful)
                return NotFound(result.ErrorMessage);

            return Ok(result.Value);
        }

        [HttpGet]
        public async Task<IActionResult> GetPopularTracksAsync(CancellationToken ct, [FromQuery] int take = 10)
        {
            var result = await _tracksService.GetPopularTracksAsync(take, ct);

            return Ok(result);
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> UploadTrackAsync(CreateTrackDto track, CancellationToken ct)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            var result = await _tracksService.UploadTrackAsync(track, userId, ct);

            if (!result.IsSuccessful)
                return StatusCode((int)result.ErrorMessage.StatusCode, result.ErrorMessage);

            return StatusCode(201, result.Value);
        }

        [HttpPatch("{id:guid}/status")]
        public async Task<IActionResult> ChangeStatusToReady(Guid id, [FromBody] ChangeTrackStatusToReadyRequest request, CancellationToken ct)
        {
            var result = await _tracksService.ChangeStatusToReadyAsync(id, request.AudioBlobName, request.CoverBlobName, ct);

            if (!result.IsSuccessful)
                return StatusCode((int)result.ErrorMessage.StatusCode, result.ErrorMessage);

            return Ok();
        }
    }
}
