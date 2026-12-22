namespace RigAI.Domain.Entities;

public class ApplicationUser
{
    public Guid Id { get; set; }

    public string PasswordHash { get; set; } = null!;
}