using Microsoft.AspNetCore.Http;
using RigAI.Domain.Enums;

namespace RigAI.Application.Features.Subjects.Commands;

public class CreateSubjectCommand
{
    public string Name { get; set; } = string.Empty;

    public string Tag { get; set; } = string.Empty;

    public SubjectGender Gender { get; set; } = SubjectGender.Any;

    public string PositivePrompt { get; set; } = string.Empty;

    public string NegativePrompt { get; set; } = string.Empty;
    
    public IFormFile ReferenceImage { get; set; } = null!;


    // public Stream ReferenceImage { get; set; } = Stream.Null;
    //
    // public string FileName { get; set; } = string.Empty;
    //
    // public string ContentType { get; set; } = string.Empty;
}