using RigAI.Domain.Entities;

namespace RigAI.Application.Interfaces;

public interface IPhotoSessionRepository
{
    Task<IReadOnlyList<PhotoSession>> GetAllAsync(CancellationToken cancellationToken = default);
    
    Task<PhotoSession> CreateAsync(PhotoSession photoSession, CancellationToken cancellationToken = default);
}