using System.Text;
using System.Text.Json;
using Application.Contracts;
using Application.DTOs;
using Microsoft.Extensions.Options;

namespace Infrastructure.Providers;

public class KeycloakProvider : IKeycloakProvider
{
    private readonly IOptions<KeycloakProviderOptions> _options;
    private readonly HttpClient _httpClient;

    public KeycloakProvider(IOptions<KeycloakProviderOptions> options, HttpClient httpClient)
    {
        _options = options;
        _httpClient = httpClient;
    }

    public async Task<string> CreateNewUserAsync(CreateUserDto createUserDto, CancellationToken ct)
    {
        var token = await GetAdminTokenAsync(ct);

        var stringContent = new StringContent(JsonSerializer.Serialize(createUserDto, new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase }), Encoding.UTF8, "application/json");

        var userRequest = new HttpRequestMessage(HttpMethod.Post, $"{_options.Value.BaseUrl}/realms/{_options.Value.Realm}/users")
        {
            Content = stringContent
        };

        userRequest.Headers.Authorization = new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", token);
        var response = await _httpClient.SendAsync(userRequest, ct);
        response.EnsureSuccessStatusCode();

        var result = response.Headers.GetValues("Location").FirstOrDefault();

        if (string.IsNullOrEmpty(result))
        {
            throw new ArgumentException("Failed to retrieve the user ID from Keycloak response.");
        }

        for (int i = result.Length - 1; i >= 0; i--)
        {
            if (result[i] == '/')
            {
                result = result.Substring(i + 1);
                break;
            }
        }

        return result;
    }

    public async Task<string?> GetUserIdByUsernameAsync(string username, CancellationToken ct)
    {
        var token = await GetAdminTokenAsync(ct);

        var userRequest = new HttpRequestMessage(HttpMethod.Get, $"{_options.Value.BaseUrl}/realms/{_options.Value.Realm}/users?username={username}");

        userRequest.Headers.Authorization = new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", token);
        var response = await _httpClient.SendAsync(userRequest, ct);
        response.EnsureSuccessStatusCode();

        var responseContent = await response.Content.ReadAsStringAsync(ct);
        var user = JsonSerializer.Deserialize<List<UserDto>>(responseContent, new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase });

        if (user == null || user.Count == 0)
        {
            return null;
        }
        else if (user.Count > 1)
        {
            throw new ArgumentException($"Keycloak returned {user.Count} users for username '{username}', expected exactly 1.");
        }
        else
        {
            return user[0].Id;
        }
    }

    private async Task<string> GetAdminTokenAsync(CancellationToken ct = default)
    {
        var tokenRequest = new HttpRequestMessage(HttpMethod.Post, $"http://localhost:8082/realms/master/protocol/openid-connect/token")
        {
            Content = new FormUrlEncodedContent(new[]
            {
                new KeyValuePair<string, string>("client_id", "admin-cli"),
                new KeyValuePair<string, string>("username", _options.Value.AdminUsername),
                new KeyValuePair<string, string>("password", _options.Value.AdminPassword),
                new KeyValuePair<string, string>("grant_type", "password")
            })
        };

        var response = await _httpClient.SendAsync(tokenRequest, ct);
        response.EnsureSuccessStatusCode();

        var responseContent = await response.Content.ReadAsStringAsync();
        return ExtractTokenFromResponse(responseContent);
    }

    private string ExtractTokenFromResponse(string response)
    {
        var startIndex = response.IndexOf("access_token\":\"") + 15;
        var endIndex = response.IndexOf("\"", startIndex);
        return response.Substring(startIndex, endIndex - startIndex);
    }
}