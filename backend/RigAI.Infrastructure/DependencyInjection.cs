using Amazon.Runtime;
using Amazon.S3;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using RigAI.Application.Features.Auth;
using RigAI.Application.Features.PhotoSessions;
using RigAI.Application.Features.Subjects;
using RigAI.Application.Features.Users;
using  RigAI.Application.Interfaces;
using RigAI.Application.Interfaces.Services;
using RigAI.Infrastructure.Identity;
using  RigAI.Infrastructure.Repositories;
using RigAI.Infrastructure.Storage;

namespace RigAI.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        string connectionString,
        IConfiguration configuration)
    {
        services.AddDbContext<RigAiDbContext>(options => options.UseNpgsql(connectionString));
        
        services.Configure<S3Options>(configuration.GetSection("S3"));

        services.AddSingleton<IAmazonS3>(serviceProvider =>
        {
            var options = serviceProvider.GetRequiredService<IOptions<S3Options>>().Value;

            var credentials = new BasicAWSCredentials(options.AccessKey,options.SecretKey);

            var config = new AmazonS3Config
            {
                ServiceURL = options.ServiceUrl,
                AuthenticationRegion = options.Region
            };

            return new AmazonS3Client(credentials, config);
        });
        
        services.AddScoped<IFileStorage, S3FileStorage>();
        
        services.AddScoped<IPasswordHasher, PasswordHasher>();
        services.AddScoped<IJwtTokenService, JwtTokenService>();
        services.AddScoped<IAuthService, AuthService>();
        
        services.AddScoped<IApplicationUserRepository, ApplicationUserRepository>();
        services.AddScoped<IPhotoSessionRepository, PhotoSessionRepository>();
        services.AddScoped<ISubjectRepository, SubjectRepository>();
        
        services.AddScoped<IApplicationUserService, ApplicationUserService>();
        services.AddScoped<IPhotoSessionService, PhotoSessionService>();
        services.AddScoped<ISubjectService, SubjectService>();
        return services;
    }
}