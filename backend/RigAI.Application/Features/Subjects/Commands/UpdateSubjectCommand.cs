using Microsoft.AspNetCore.Http;
using RigAI.Domain.Enums;

namespace RigAI.Application.Features.Subjects.Commands;

public class UpdateSubjectCommand
{
    public string Name { get; set; } = string.Empty;

    public string Tag { get; set; } = string.Empty;

    public SubjectGender Gender { get; set; }

    public string PositivePrompt { get; set; } = string.Empty;

    public string NegativePrompt { get; set; } = string.Empty;

    public IFormFile? ReferenceImage { get; set; }
}