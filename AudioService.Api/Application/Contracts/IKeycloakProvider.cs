using Application.DTOs;

namespace Application.Contracts
{
    public interface IKeycloakProvider
    {
        Task<string> CreateNewUserAsync(CreateUserDto createUserDto, CancellationToken ct);
        Task<string?> GetUserIdByUsernameAsync(string username, CancellationToken ct);
    }
}