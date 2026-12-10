namespace Infrastructure.Providers;

public sealed class KeycloakProviderOptions
{
    public string BaseUrl { get; set; }
    public string Realm { get; set; }
    public string AdminUsername { get; set; }
    public string AdminPassword { get; set; }
    public string TestUserUsername { get; set; }
    public string TokenEndpointUrl { get; set; }
}