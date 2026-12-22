using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RigAI.Application.Features.Auth.Commands;
using RigAI.Application.Interfaces;
using RigAI.Application.Interfaces.Services;

namespace RigAI.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController(IAuthService authService) : ControllerBase
{
    [Authorize]
    [HttpGet("me")]
    public IActionResult Me()
    {
        return Ok(new { authenticated = true });
    }
    
    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginCommand command)
    {
        var token = await authService.LoginAsync(command);

        if (token is null)
            return Unauthorized(new { message = "Invalid login or password." });

        return Ok(new { token });
    }
}