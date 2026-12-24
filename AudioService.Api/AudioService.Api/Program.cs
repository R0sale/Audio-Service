using AudioService.Api.Middlewares;
using AudioService.Api.Extensions;
using Application.Contracts;
using Infrastructure.Seeding;

var builder = WebApplication.CreateBuilder(args);

builder.Services.ConfigureServices(builder.Configuration);
builder.Services.ConfigureStorage(builder.Configuration);
builder.Services.ConfigureAuthentication(builder.Configuration);
builder.Services.AddScoped<ExceptionHandlingMiddleware>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
    {
        policy.WithOrigins(builder.Configuration["AllowedOrigin"]);
        policy.WithMethods("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH");
        policy.WithHeaders("Content-Type", "Authorization");
    });
});

builder.Services.AddControllers();

var app = builder.Build();

await app.Services.GetRequiredService<IMediaStorage>().EnsureContainersAsync(app.Lifetime.ApplicationStopping);

if (app.Environment.IsDevelopment())
{
    using var scope = app.Services.CreateScope();
    var seeder = scope.ServiceProvider.GetRequiredService<DataSeeder>();
    await seeder.SeedAsync(app.Lifetime.ApplicationStopping);
}

app.UseMiddleware<ExceptionHandlingMiddleware>();

app.UseCors("Frontend");

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
