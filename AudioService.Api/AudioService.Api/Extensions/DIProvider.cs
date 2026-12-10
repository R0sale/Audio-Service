using Application.Contracts;
using Application.Services;
using Infrastructure.Repositories;
using Infrastucture.Persistence;
using Microsoft.EntityFrameworkCore;
using Azure.Storage.Blobs;
using Infrastructure.Storage;
using Infrastructure.Seeding;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Infrastructure.Providers;

namespace AudioService.Api.Extensions
{
    public static class DIProvider
    {
        public static IServiceCollection ConfigureServices(this IServiceCollection services, IConfiguration config)
        {
            services.AddScoped<IPlaylistsRepository, PlaylistsRepository>();
            services.AddScoped<IPlaylistsService, PlaylistsService>();
            services.AddScoped<ITracksRepository, TracksRepository>();
            services.AddScoped<ITracksService, TracksService>();
            services.AddSingleton<IMediaStorage, MediaStorage>();

            services.AddHttpClient();
            services.AddScoped<DataSeeder>();
            services.AddScoped<IKeycloakProvider, KeycloakProvider>();
            services.AddOptions<KeycloakProviderOptions>()
                .Bind(config.GetSection("KeycloakOptions"));

            services.AddDbContext<AudioDbContext>(options => options.UseNpgsql(config.GetConnectionString("PostgresConnectionString")).UseSnakeCaseNamingConvention());

            return services;
        }

        public static IServiceCollection ConfigureStorage(this IServiceCollection services, IConfiguration config)
        {
            services.AddOptions<MediaStorageOptions>()
                .Bind(config.GetSection("Storage"));

            services.AddSingleton(x => new BlobServiceClient(config.GetConnectionString("AzuriteConnectionString")));

            return services;
        }

        public static IServiceCollection ConfigureAuthentication(this IServiceCollection services, IConfiguration config)
        {
            services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
                .AddJwtBearer(options =>
                {
                    options.Audience = config["Keycloak:Audience"];
                    options.Authority = config["Keycloak:Authority"];

                    options.RequireHttpsMetadata = false;
                });
            services.AddAuthorization();

            return services;
        }
    }
}
