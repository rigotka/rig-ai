using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using Amazon.S3;
using Microsoft.EntityFrameworkCore;
using RigAI.Application.Interfaces.Services;
using RigAI.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

var jwtSecret = builder.Configuration["Jwt:Secret"]
                ?? throw new InvalidOperationException("JWT secret is not configured.");

var connectionString = builder.Configuration.GetConnectionString("DefaultConnection")
                       ?? throw new InvalidOperationException("Database connection string is not configured.");

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(jwtSecret)
            ),

            ValidateIssuer = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"],

            ValidateAudience = true,
            ValidAudience = builder.Configuration["Jwt:Audience"],

            ValidateLifetime = true,
            ClockSkew = TimeSpan.FromSeconds(30)
        };
    });

builder.Services.AddAuthorization();
builder.Services.AddInfrastructure(connectionString, builder.Configuration);

builder.Services.AddControllers();
builder.Services.AddOpenApi();

builder.Services.AddCors(options =>
{
    options.AddPolicy("NextJs", policy =>
    {
        policy
            .WithOrigins("http://localhost:3000")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<RigAiDbContext>();

    await dbContext.Database.MigrateAsync();

    var password = app.Configuration["AdminBootstrap:Password"] ?? throw new InvalidOperationException("Admin password is not configured.");
    var userService = scope.ServiceProvider.GetRequiredService<IApplicationUserService>();

    await userService.CreateInitialAsync(password);
}

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors("NextJs");
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();


app.MapGet("/api/storage/test", async (IAmazonS3 s3, IConfiguration configuration) =>
{
    var bucket = configuration["S3:BucketName"];

    var response = await s3.ListObjectsV2Async(new Amazon.S3.Model.ListObjectsV2Request
    {
        BucketName = bucket,
        MaxKeys = 1
    });

    return Results.Ok(new
    {
        Connected = true,
        Bucket = bucket,
        ObjectsFound = response.KeyCount
    });
});

app.Run();