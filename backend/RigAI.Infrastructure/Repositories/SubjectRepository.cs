using Microsoft.EntityFrameworkCore;
using RigAI.Application.Interfaces;
using RigAI.Domain.Entities;

namespace RigAI.Infrastructure.Repositories;

public class SubjectRepository(RigAiDbContext dbContext) : ISubjectRepository
{
    public async Task<IReadOnlyList<Subject>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        return await dbContext.Subjects
            .AsNoTracking()
            .OrderBy(x => x.Name)
            .ToListAsync(cancellationToken);
    }

    public async Task<Subject?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return await dbContext.Subjects.FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<Subject> CreateAsync(Subject subject, CancellationToken cancellationToken = default)
    {
        await dbContext.Subjects.AddAsync(subject, cancellationToken);
        await dbContext.SaveChangesAsync(cancellationToken);
        
        return subject;
    }

    public async Task UpdateAsync(Subject subject, CancellationToken cancellationToken = default)
    {
        dbContext.Subjects.Update(subject);

        await dbContext.SaveChangesAsync(cancellationToken);
    }

    public async Task DeleteAsync(Subject subject, CancellationToken cancellationToken = default)
    {
        dbContext.Subjects.Remove(subject);

        await dbContext.SaveChangesAsync(cancellationToken);
    }
}