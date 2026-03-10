using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Permissions = AndrewEhloOrg.TestE.Core.ModuleConstants.Security.Permissions;

namespace AndrewEhloOrg.TestE.Web.Controllers.Api;

[Authorize]
[Route("api/test-e")]
public class TestEController : Controller
{
    // GET: api/test-e
    /// <summary>
    /// Get message
    /// </summary>
    /// <remarks>Return "Hello world!" message</remarks>
    [HttpGet]
    [Route("")]
    [Authorize(Permissions.Read)]
    public ActionResult<string> Get()
    {
        return Ok(new { result = "Hello world!" });
    }
}
