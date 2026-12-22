using RigAI.Application.Features.PhotoSessions.Commands;
using RigAI.Domain.Entities;

namespace RigAI.Application.Interfaces.Services;

public interface IPhotoSessionService
{
    Task<IReadOnlyList<PhotoSession>> GetAllAsync(CancellationToken cancellationToken = default);

    Task<PhotoSession> CreateAsync(CreatePhotoSessionCommand request, CancellationToken cancellationToken = default);
}