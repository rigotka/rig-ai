namespace RigAI.Application.Interfaces.Services;

public interface IApplicationUserService
{
    Task CreateInitialAsync(string password);
}