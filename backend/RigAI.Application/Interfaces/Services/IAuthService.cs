using RigAI.Application.Features.Auth.Commands;

namespace RigAI.Application.Interfaces.Services;

public interface IAuthService
{
    Task<string?> LoginAsync(LoginCommand command);
}