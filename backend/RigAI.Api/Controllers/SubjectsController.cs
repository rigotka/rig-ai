using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RigAI.Application.Features.Subjects.Commands;
using RigAI.Application.Interfaces.Services;

namespace RigAI.Api.Controllers;


[ApiController]
[Route("api/subjects")]
public class SubjectsController(ISubjectService subjectService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        var subjects = await subjectService.GetAllAsync(cancellationToken);
        return Ok(subjects);
    }

    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Create([FromForm] CreateSubjectCommand request, CancellationToken cancellationToken)
    {
        await subjectService.CreateAsync(request, cancellationToken);
        return Ok();
    }
    
    [Authorize]
    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(Guid id, [FromForm] UpdateSubjectCommand request, CancellationToken cancellationToken)
    {
        await subjectService.UpdateAsync(id, request, cancellationToken);
        return Ok();
    }
    
    [Authorize]
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken)
    {
        await subjectService.DeleteAsync(id, cancellationToken);
        return Ok();
    }
}