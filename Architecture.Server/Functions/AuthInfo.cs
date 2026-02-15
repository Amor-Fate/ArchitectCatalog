using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authorization;
using BCrypt.Net;
using Microsoft.Identity.Client;

namespace Architecture.Server.Functions;

public class AuthInfo
{
    public static double TokenExpiryMinutes = 12 * 60; // 12 hours
    public static void SetUpRoutes(ref WebApplication app)
    {
        var group = app.MapGroup("/auth");

        group.MapPost("/login", async (LoginRequest request, IConfiguration config) =>
        {
            if (await ValidateUser(request.Username, request.Password, config))
            {
                var token = GenerateJwtToken(request.Username, "Admin", config);
                return Results.Ok(new { token, expires = DateTime.UtcNow.AddMinutes(TokenExpiryMinutes) });
            }

            return Results.Unauthorized();
        }).WithName("Login");

        group.MapPost("/refresh", [Authorize] async (IConfiguration config, ClaimsPrincipal user) =>
        {
            var username = user.Identity?.Name;
            var role = user.FindFirst(ClaimTypes.Role)?.Value ?? "User";

            var token = GenerateJwtToken(username!, role, config);
            return Results.Ok(new { token, expires = DateTime.UtcNow.AddMinutes(TokenExpiryMinutes) });
        }).WithName("RefreshToken");
    }

    private static async Task<bool> ValidateUser(string username, string password, IConfiguration config)
    {
        var authConfig = config.GetSection("Authentication").Get<List<AuthConfig>>();
        if (authConfig == null || authConfig.Count == 0)
            throw new InvalidOperationException("Authentication credentials are not configured. Please set Auth:Username and Auth:PasswordHash.");
        
        var matchedUser = authConfig.FirstOrDefault(x => BCrypt.Net.BCrypt.Verify(username, x.Username));
        if (matchedUser == null)
            return false;
        return BCrypt.Net.BCrypt.Verify(password, matchedUser.PasswordHash);
    }

    private static string GenerateJwtToken(string username, string role, IConfiguration config)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(config["Jwt:Key"]!));
        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.Name, username),
            new Claim(ClaimTypes.Role, role),
            new Claim(JwtRegisteredClaimNames.Sub, username),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var token = new JwtSecurityToken(
            issuer: config["Jwt:Issuer"],
            audience: config["Jwt:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(TokenExpiryMinutes),
            signingCredentials: credentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}

public record LoginRequest(string Username, string Password);

public class AuthConfig
{
    public string Username { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
}