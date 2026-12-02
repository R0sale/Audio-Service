using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;
using System.Security.Claims;

namespace AudioService.Api.Controllers
{
    [ApiController]
    [Route("health")]
    public class HealthController : ControllerBase
    {

        [HttpGet("me")]
        [Authorize]
        public IActionResult GetUsersInfo()
        {
            var user = new
            {
                UserId = User.FindFirstValue(ClaimTypes.NameIdentifier),
                Email = User.FindFirstValue(ClaimTypes.Email),
                Claims = User.Claims.Select(c => new { c.Type, c.Value })
            };

            return Ok(user);
        }
    }
}
