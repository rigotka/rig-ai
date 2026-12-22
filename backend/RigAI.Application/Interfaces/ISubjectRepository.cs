using RigAI.Domain.Entities;

namespace RigAI.Application.Interfaces;

public interface ISubjectRepository
{
    Task<IReadOnlyList<Subject>> GetAllAsync(CancellationToken cancellationToken = default);
    
    Task<Subject?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    
    Task<Subject> CreateAsync(Subject subject, CancellationToken cancellationToken = default);
    
    Task UpdateAsync(Subject subject, CancellationToken cancellationToken = default);
    
    Task DeleteAsync(Subject subject, CancellationToken cancellationToken = default);
}