using Microsoft.EntityFrameworkCore;
 using RigAI.Domain.Entities;
 
 namespace RigAI.Infrastructure;
 
 public sealed class RigAiDbContext(
     DbContextOptions<RigAiDbContext> options)
     : DbContext(options)
 {
     public DbSet<PhotoSession> PhotoSessions => Set<PhotoSession>();
     
     public DbSet<ApplicationUser> ApplicationUsers => Set<ApplicationUser>();
     
     public DbSet<Subject> Subjects => Set<Subject>();
 }