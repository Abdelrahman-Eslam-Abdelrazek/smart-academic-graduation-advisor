// Entry point of the Web API. Keep this file short: register services through extension methods
// (e.g. builder.Services.AddApplication(), AddInfrastructure(config)) as the modules are built.

const string FrontendCorsPolicy = "Frontend";

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();

// The React dev server (Vite) runs on another port during development.
builder.Services.AddCors(options =>
    options.AddPolicy(FrontendCorsPolicy, policy => policy
        .WithOrigins(builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? new[] { "http://localhost:5173" })
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials()));

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi(); // OpenAPI document: /openapi/v1.json — the contract the frontend follows.
}

app.UseHttpsRedirection();
app.UseCors(FrontendCorsPolicy);

app.MapControllers();

// Liveness check used by the frontend, Docker and CI.
app.MapGet("/api/v1/health", () => Results.Ok(new { status = "ok", service = "web-api" }))
   .WithName("Health");

app.Run();
