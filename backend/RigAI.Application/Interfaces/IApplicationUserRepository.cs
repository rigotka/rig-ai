using RigAI.Domain.Entities;

namespace RigAI.Application.Interfaces;

public interface IApplicationUserRepository
{
    Task<ApplicationUser?> GetAsync();
    
    Task<bool> ExistsAsync();

    Task CreateAsync(ApplicationUser user);
}