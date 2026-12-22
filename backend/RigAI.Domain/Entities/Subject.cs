using RigAI.Domain.Enums;

namespace RigAI.Domain.Entities;

public class Subject
{
    public Guid Id { get; set; }
    
    public string Name { get; set; } = string.Empty;
    
    public string Tag { get; set; } = string.Empty;
    
    public SubjectGender Gender { get; set; } = SubjectGender.Any;

    public string PositivePrompt { get; set; } = string.Empty;

    public string NegativePrompt { get; set; } = string.Empty;

    public string ReferenceKey { get; set; } = string.Empty;
    
}