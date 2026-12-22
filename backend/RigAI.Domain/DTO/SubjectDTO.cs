
using RigAI.Domain.Enums;

public record SubjectDto(
    Guid Id,
    string Name,
    string Tag,
    SubjectGender Gender,
    string PositivePrompt,
    string NegativePrompt,
    string ReferenceKey,
    string? ReferenceUrl
);