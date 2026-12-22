using RigAI.Application.Features.PhotoSessions.Commands;
using RigAI.Application.Interfaces;
using RigAI.Application.Interfaces.Services;
using RigAI.Domain.Entities;
using RigAI.Domain.Enums;

namespace RigAI.Application.Features.PhotoSessions;

public class PhotoSessionService(IPhotoSessionRepository repository) : IPhotoSessionService
{
    public Task<IReadOnlyList<PhotoSession>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return repository.GetAllAsync(cancellationToken);
    }

    public async Task<PhotoSession> CreateAsync(CreatePhotoSessionCommand request, CancellationToken cancellationToken = default)
    {
        var photoSession = new PhotoSession
        {
            Id =  Guid.NewGuid(),
            FullName = request.FullName,
            Phone = request.Phone,
            City = request.City,
            School = request.School,
            Class = request.Class,
            Comment = request.Comment,
            Status = PhotoSessionStatus.New,
            CreatedAt = DateTime.UtcNow
        };
        
        await repository.CreateAsync(photoSession, cancellationToken);
        
        return photoSession;
    }
}