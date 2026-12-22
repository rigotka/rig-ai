using Microsoft.EntityFrameworkCore;
using RigAI.Application.Interfaces;
using RigAI.Domain.Entities;

namespace RigAI.Infrastructure.Repositories;

public class ApplicationUserRepository(RigAiDbContext context) : IApplicationUserRepository
{
    public async Task<ApplicationUser?> GetAsync()
    {
        return await context.ApplicationUsers.FirstOrDefaultAsync();
    }

    public async Task<bool> ExistsAsync()
    {
        return await context.ApplicationUsers.AnyAsync();
    }

    public async Task CreateAsync(ApplicationUser user)
    {
        await context.ApplicationUsers.AddAsync(user);
        await context.SaveChangesAsync();
    }
}