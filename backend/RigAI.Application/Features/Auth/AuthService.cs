using RigAI.Application.Features.Auth.Commands;
using RigAI.Application.Interfaces;
using RigAI.Application.Interfaces.Services;

namespace RigAI.Application.Features.Auth;

public class AuthService(
    IApplicationUserRepository userRepository,
    IPasswordHasher passwordHasher,
    IJwtTokenService jwtTokenService) : IAuthService
{
    public async Task<string?> LoginAsync(LoginCommand command)
    {
        var user = await userRepository.GetAsync();

        if (user is null || !passwordHasher.Verify(command.Password, user.PasswordHash))
            return null;

        return jwtTokenService.GenerateToken(user.Id);
    }
}