using Architecture.DB.Models;
using Architecture.Entities.Contracts;
using Architecture.Entities.Helpers;
using Microsoft.AspNetCore.Authorization;

namespace Architecture.Server.Functions;

public class StatusesInfo(IUnitOfWork unitOfWork)
{
    private readonly IUnitOfWork _unitOfWork = unitOfWork;

    public static void SetUpRoutes(ref WebApplication app)
    {
        var group = app.MapGroup("/statuses")
            .WithTags("Statuses");

        group.MapGet("/list", async (IUnitOfWork unitOfWork) =>
        {
            var statuses = new StatusesInfo(unitOfWork);
            return await statuses.GetList();
        }).WithName("GetStatusList");

        group.MapGet("/{id:int}", (int id, IUnitOfWork unitOfWork) =>
        {
            var statuses = new StatusesInfo(unitOfWork);
            return statuses.GetById(id);
        }).WithName("GetStatusById");

        group.MapPost("/save", [Authorize] async (Status status, IUnitOfWork unitOfWork) =>
        {
            var statuses = new StatusesInfo(unitOfWork);
            return await statuses.SaveStatusAsync(status);
        }).WithName("SaveStatus");

        group.MapDelete("/{id:int}", [Authorize] async (int id, IUnitOfWork unitOfWork) =>
        {
            var statuses = new StatusesInfo(unitOfWork);
            return await statuses.DeleteStatusAsync(id);
        }).WithName("DeleteStatus");
    }

    public async Task<IEnumerable<Status>> GetList()
    {
        return await _unitOfWork.StatusRepository.GetAllStatusesAsync();
    }

    public async Task<Status?> GetById(int id)
    {
        return await _unitOfWork.StatusRepository.GetStatusByIdAsync(id);
    }
    public async Task<ApiResult<bool>> SaveStatusAsync(Status status)
    {

        try
        {
            var result = await _unitOfWork.StatusRepository.SaveStatusAsync(status);

            var message = status.Id == 0 ? "Status created successfully!" : "Status updated successfully!";
            return ApiResult<bool>.SuccessResult(result, message);


        }
        catch (ArgumentException ex)
        {
            return ApiResult<bool>.FailureResult(ex.Message);
        }
        catch
        {
            return ApiResult<bool>.FailureResult("An error occurred while saving the status!");
        }
    }
    public async Task<bool> DeleteStatusAsync(int id)
    {
        return await _unitOfWork.StatusRepository.DeleteStatusAsync(id);
    }
    public async Task<Status?> GetStatusDetailsByStatusIdAsync(int id)
    {
        return await _unitOfWork.StatusRepository.GetStatusByIdAsync(id);
    }

}
