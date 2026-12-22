using RigAI.Application.Features.Subjects.Commands;
using RigAI.Application.Interfaces;
using RigAI.Application.Interfaces.Services;
using RigAI.Domain.Entities;

namespace RigAI.Application.Features.Subjects;

public class SubjectService(ISubjectRepository repository, IFileStorage fileStorage) : ISubjectService
{
    public async Task<IReadOnlyList<SubjectDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var subjects = await repository.GetAllAsync(cancellationToken);
        var result = new List<SubjectDto>();

        foreach (var subject in subjects)
        {
            result.Add(new SubjectDto(
                subject.Id,
                subject.Name,
                subject.Tag,
                subject.Gender,
                subject.PositivePrompt,
                subject.NegativePrompt,
                subject.ReferenceKey,
                await fileStorage.GetPresignedUrlAsync(subject.ReferenceKey, cancellationToken)
            ));
        }
        
        return result;
    }

    public async Task<Subject> CreateAsync(CreateSubjectCommand command, CancellationToken cancellationToken = default)
    {
        var extension = Path.GetExtension(command.ReferenceImage.FileName).ToLowerInvariant();
        var referenceKey = $"subjects/{Guid.NewGuid()}{extension}";
        
        var subject = new Subject
        {
            Id = Guid.NewGuid(),
            Name = command.Name.Trim(),
            Tag = command.Tag.Trim().ToLowerInvariant(),
            Gender = command.Gender,
            PositivePrompt = command.PositivePrompt.Trim(),
            NegativePrompt = command.NegativePrompt.Trim(),
            ReferenceKey = referenceKey
        };
        
        await fileStorage.UploadAsync(command.ReferenceImage.OpenReadStream(), referenceKey,command.ReferenceImage.ContentType, cancellationToken);
        
        return await repository.CreateAsync(subject, cancellationToken);
    }

    public async Task UpdateAsync(Guid id, UpdateSubjectCommand command, CancellationToken cancellationToken = default)
    {
        var subject = await repository.GetByIdAsync(id, cancellationToken);
        
        if (subject is null)
        {
            throw new KeyNotFoundException($"Subject with ID '{id}' was not found.");
        }
        
        subject.Name = command.Name;
        subject.Tag = command.Tag.Trim().ToLowerInvariant();
        subject.Gender = command.Gender;
        subject.PositivePrompt = command.PositivePrompt.Trim();
        subject.NegativePrompt = command.NegativePrompt.Trim();

        if (command.ReferenceImage != null)
        {
            var extension = Path.GetExtension(command.ReferenceImage.FileName).ToLowerInvariant();
            var newReferenceKey = $"subjects/{Guid.NewGuid()}{extension}";
            
            await fileStorage.DeleteAsync(subject.ReferenceKey, cancellationToken);
            await fileStorage.UploadAsync(command.ReferenceImage.OpenReadStream(), newReferenceKey, command.ReferenceImage.ContentType, cancellationToken);
            
            subject.ReferenceKey = newReferenceKey;
        }
        
        await repository.UpdateAsync(subject, cancellationToken);
    }

    public async Task DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var subject = await repository.GetByIdAsync(id, cancellationToken);
        
        if (subject is null)
        {
            throw new KeyNotFoundException($"Subject with ID '{id}' was not found.");
        }
        
        await repository.DeleteAsync(subject, cancellationToken);
        await fileStorage.DeleteAsync(subject.ReferenceKey, cancellationToken);
    }
}