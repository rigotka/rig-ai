using Microsoft.EntityFrameworkCore;
using RigAI.Application.Interfaces;
using RigAI.Domain.Entities;

namespace RigAI.Infrastructure.Repositories;

public class PhotoSessionRepository(RigAiDbContext dbContext) : IPhotoSessionRepository
{
    public async Task<IReadOnlyList<PhotoSession>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await dbContext.PhotoSessions
            .AsNoTracking()
            .OrderByDescending(x => x.CreatedAt)
            .ToListAsync(cancellationToken);
    }
    
    public async Task<PhotoSession> CreateAsync(PhotoSession photoSession, CancellationToken cancellationToken = default)
    {
        await dbContext.PhotoSessions.AddAsync(photoSession, cancellationToken);
        await dbContext.SaveChangesAsync(cancellationToken);

        return photoSession;
    }
}