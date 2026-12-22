using RigAI.Application.Features.Subjects.Commands;
using RigAI.Domain.Entities;

namespace RigAI.Application.Interfaces.Services;

public interface ISubjectService
{
    Task<IReadOnlyList<SubjectDto>> GetAllAsync(CancellationToken cancellationToken = default);
    
    Task<Subject> CreateAsync(CreateSubjectCommand subject, CancellationToken cancellationToken = default);
    
    Task UpdateAsync(Guid id, UpdateSubjectCommand command, CancellationToken cancellationToken = default);

    Task DeleteAsync(Guid id, CancellationToken cancellationToken = default);
}