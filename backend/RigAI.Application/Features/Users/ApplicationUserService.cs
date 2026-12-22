using RigAI.Application.Interfaces;
using RigAI.Application.Interfaces.Services;
using RigAI.Domain.Entities;

namespace RigAI.Application.Features.Users;

public class ApplicationUserService(
    IApplicationUserRepository repository,
    IPasswordHasher passwordHasher) : IApplicationUserService
{
    public async Task CreateInitialAsync(string password)
    {
        if (await repository.ExistsAsync())
            return;

        var user = new ApplicationUser
        {
            Id = Guid.NewGuid(),
            PasswordHash = passwordHasher.Hash(password)
        };

        await repository.CreateAsync(user);
    }
}