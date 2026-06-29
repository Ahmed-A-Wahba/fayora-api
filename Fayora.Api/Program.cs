using Fayora.Api.Common.Endpoints;
using Fayora.Api.Features.Payments.Shared;
using Fayora.Api.Infrastructure.Database;
using Fayora.Api.Infrastructure.Seeding;
using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

// 1. Database Connection (SQL Server)
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection") 
    ?? throw new InvalidOperationException("DefaultConnection not found.");

builder.Services.AddDbContext<FayoraDbContext>(options =>
    options.UseSqlServer(connectionString));

// 2. MediatR Registration
builder.Services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(typeof(Program).Assembly));

// 3. PayMob Client & HttpClient
builder.Services.AddHttpClient<PayMobClient>();

// 4. Dynamic Endpoints registration
builder.Services.AddEndpoints();

// 5. OpenApi & CORS configuration
builder.Services.AddOpenApi();

builder.Services.AddCors(options =>
{
    options.AddPolicy("CorsPolicy", policy =>
    {
        policy.WithOrigins("http://localhost:4200") // Angular App
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference(options =>
    {
        options.WithTitle("Fayora REST API Documentation")
               .WithTheme(ScalarTheme.BluePlanet)
               .WithDefaultHttpClient(ScalarTarget.CSharp, ScalarClient.HttpClient);
    });
}

app.UseHttpsRedirection();
app.UseCors("CorsPolicy");

// Map all Minimal API endpoints automatically from slices
app.MapEndpoints();

// 6. Database auto-migrations and seeding on startup
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    try
    {
        var context = services.GetRequiredService<FayoraDbContext>();
        // Ensure Database is created and migrations are applied
        await context.Database.MigrateAsync();
        
        // Seed Trips data
        await DataSeeder.SeedDataAsync(context);
    }
    catch (Exception ex)
    {
        var logger = services.GetRequiredService<ILogger<Program>>();
        logger.LogError(ex, "An error occurred while migrating or seeding the database.");
    }
}

app.Run();
