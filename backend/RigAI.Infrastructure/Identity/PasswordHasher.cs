using Microsoft.AspNetCore.Identity;
using RigAI.Application.Interfaces;
using RigAI.Domain.Entities;

namespace RigAI.Infrastructure.Identity;

public class PasswordHasher : IPasswordHasher
{
    private readonly PasswordHasher<ApplicationUser> _hasher = new();

    public string Hash(string password)
    {
        return _hasher.HashPassword(new ApplicationUser(), password);
    }

    public bool Verify(string password, string passwordHash)
    {
        var result = _hasher.VerifyHashedPassword(
            new ApplicationUser(),
            passwordHash,
            password
        );

        return result != PasswordVerificationResult.Failed;
    }
}