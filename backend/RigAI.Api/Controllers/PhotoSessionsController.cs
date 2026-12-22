using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RigAI.Application.Features.PhotoSessions.Commands;
using RigAI.Application.Interfaces.Services;

namespace RigAI.Api.Controllers;

[ApiController]
[Route("api/photo-sessions")]
public class PhotoSessionsController(IPhotoSessionService photoSessionService) : ControllerBase
{
    [Authorize]
    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        var photoSessions = await photoSessionService.GetAllAsync(cancellationToken);

        return Ok(photoSessions);
    }
    
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreatePhotoSessionCommand request, CancellationToken cancellationToken)
    {
        await photoSessionService.CreateAsync(request, cancellationToken);
        return Ok(new { message = "Заявка успешно создана" });
    }
}