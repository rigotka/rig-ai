using RigAI.Domain.Enums;

namespace RigAI.Domain.Entities;

public class PhotoSession
{
    public Guid Id { get; set; }

    public string FullName { get; set; } = string.Empty;

    public string Phone { get; set; } = string.Empty;
    
    public string City { get; set; } = string.Empty;

    public string School { get; set; } = string.Empty;

    public string? Class { get; set; }

    public string? Comment { get; set; }
    
    public PhotoSessionStatus Status { get; set; } = PhotoSessionStatus.New;
    
    public DateTime CreatedAt { get; set; }
}