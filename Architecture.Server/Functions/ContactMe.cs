using Architecture.DB.Models;
using Architecture.Entities.Contracts;
using Architecture.Entities.Helpers;
using Microsoft.AspNetCore.Authorization;
using Microsoft.Extensions.Configuration;

namespace Architecture.Server.Functions;

public class EmailRequest
{
    public string? FromEmail { get; set; }
    public string? Subject { get; set; }
    public string? Message { get; set; }
}

internal sealed class SmtpSettings
{
    public bool SendWhitelistedOnly { get; set; } = true;
    public string[] WhitelistedEmails { get; set; } = [];
    public string Host { get; set; } = "";
    public int Port { get; set; } = 587;
    public string Username { get; set; } = "";
    public string Password { get; set; } = "";
    public string SendFrom { get; set; } = "";
    public string SendFromName { get; set; } = "";
    public bool EnableSsl { get; set; } = true; // optional (not in your JSON, defaults true)
}

public class ContactMe
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IConfiguration _configuration;

    public ContactMe(IUnitOfWork unitOfWork, IConfiguration configuration)
    {
        _unitOfWork = unitOfWork;
        _configuration = configuration;
    }

    public static void SetUpRoutes(ref WebApplication app)
    {
        var group = app.MapGroup("/contact-me")
            .WithTags("ContactMe");

        group.MapPost("/send", async (EmailRequest request, IUnitOfWork unitOfWork, IConfiguration configuration) =>
        {
            var contactMe = new ContactMe(unitOfWork, configuration);
            return await contactMe.SendEmail(request);
        }).WithName("SendEmail");
    }

    public async Task<bool> SendEmail(EmailRequest request)
    {
        var smtp = new SmtpSettings();
        _configuration.GetSection("SMTP").Bind(smtp);

        if (string.IsNullOrWhiteSpace(smtp.Host))
            throw new InvalidOperationException("Missing SMTP:Host in configuration.");
        if (string.IsNullOrWhiteSpace(smtp.SendFrom))
            throw new InvalidOperationException("Missing SMTP:SendFrom in configuration.");

        var (fromEmail, subject, messageBody) = (request.FromEmail, request.Subject, request.Message);
        if (string.IsNullOrWhiteSpace(fromEmail) || string.IsNullOrWhiteSpace(messageBody))
            return false;

        // Fetch "to" email from socials (typeId 2 in your DB)
        var social = await _unitOfWork.MiscRepository.GetAllSocialsAsync([2]);
        if (social == null || social.Count == 0)
            return false;

        var configuredTo = social[0].Address;

        // Whitelist routing (useful for staging/dev)
        var toAddress = configuredTo;
        if (smtp.SendWhitelistedOnly)
        {
            if (smtp.WhitelistedEmails == null || smtp.WhitelistedEmails.Length == 0)
                return false;

            if (!smtp.WhitelistedEmails.Any(x => string.Equals(x, configuredTo, StringComparison.OrdinalIgnoreCase)))
                toAddress = smtp.WhitelistedEmails[0];
        }

        var body =
            $"From: {fromEmail}{Environment.NewLine}{Environment.NewLine}" +
            $"Message:{Environment.NewLine}{messageBody}";

        try
        {
            using var mail = new System.Net.Mail.MailMessage
            {
                From = string.IsNullOrWhiteSpace(smtp.SendFromName)
                    ? new System.Net.Mail.MailAddress(smtp.SendFrom)
                    : new System.Net.Mail.MailAddress(smtp.SendFrom, smtp.SendFromName),
                Subject = string.IsNullOrWhiteSpace(subject) ? "Contact Me" : subject,
                Body = body,
                IsBodyHtml = false
            };

            // Reply-To: the user who filled the form
            mail.ReplyToList.Add(new System.Net.Mail.MailAddress(fromEmail));

            mail.To.Add(new System.Net.Mail.MailAddress(toAddress));

            using var client = new System.Net.Mail.SmtpClient(smtp.Host, smtp.Port)
            {
                EnableSsl = smtp.EnableSsl,
                UseDefaultCredentials = false
            };

            if (!string.IsNullOrWhiteSpace(smtp.Username))
                client.Credentials = new System.Net.NetworkCredential(smtp.Username, smtp.Password ?? string.Empty);

            await client.SendMailAsync(mail);
            return true;
        }
        catch
        {
            return false;
        }
    }
}
