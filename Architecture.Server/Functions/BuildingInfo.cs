using System.Threading.Tasks;
using Architecture.DB.Models;
using Architecture.Entities.Contracts;
using Architecture.Entities.Helpers;
using Architecture.Entities.Models;
using Microsoft.AspNetCore.Authorization;

namespace Architecture.Server.Functions
{
    public class BuildingInfo(IUnitOfWork unitOfWork)
    {
        private readonly IUnitOfWork _unitOfWork = unitOfWork;

        public static void SetUpRoutes(ref WebApplication app)
        {
            var group = app.MapGroup("/buildings")
                .WithTags("Buildings");

            group.MapPost("/list",[Authorize] async (BuildingListFilter filter, IUnitOfWork unitOfWork) =>
            {
                var building = new BuildingInfo(unitOfWork);
                return await building.GetList(filter);
            }).WithName("GetBuildingList");

            group.MapPost("/list/display", async (BuildingListFilter filter, IUnitOfWork unitOfWork) =>
            {
                var building = new BuildingInfo(unitOfWork);
                return await unitOfWork.BuildingRepository.GetDisplayList(filter);
            }).WithName("GetBuildingDisplayList");

            group.MapGet("/{id:int}",[Authorize] async (int id, IUnitOfWork unitOfWork) =>
            {
                if (id == 0) return new BuildingDTO();
                var building = new BuildingInfo(unitOfWork);
                return await building.GetById(id);
            }).WithName("GetBuildingById");

            group.MapPost("/save",[Authorize] async (BuildingDTO building, IUnitOfWork unitOfWork) =>
            {
                var buildingInfo = new BuildingInfo(unitOfWork);
                return await buildingInfo.SaveBuildingAsync(building);
            }).WithName("SaveBuilding");

            group.MapDelete("/{id:int}",[Authorize] async (int id, IUnitOfWork unitOfWork) =>
            {
                var building = new BuildingInfo(unitOfWork);
                return await building.DeleteBuildingAsync(id);
            }).WithName("DeleteBuilding");
        }

        public async Task<PagedResult<BuildingListItemDTO>> GetList(BuildingListFilter filter)
        {
            return await _unitOfWork.BuildingRepository.GetAllBuildingsAsync(filter);
        }

        public async Task<BuildingDTO?> GetById(int id)
        {
            return await _unitOfWork.BuildingRepository.GetBuildingByIdAsync(id);
        }
        public async Task<ApiResult<BuildingDTO>> SaveBuildingAsync(BuildingDTO building)
        {
            try
            {
                var result = await _unitOfWork.BuildingRepository.SaveBuildingAsync(building);

                if (result != null)
                {
                    var message = building.Id == 0 ? "Building created successfully!" : "Building updated successfully!";
                    return ApiResult<BuildingDTO>.SuccessResult(result, message);
                }
                return ApiResult<BuildingDTO>.FailureResult("Failed to save building!");

            }
            catch (ArgumentException ex)
            {
                return ApiResult<BuildingDTO>.FailureResult(ex.Message);
            }
            catch
            {
                return ApiResult<BuildingDTO>.FailureResult("An error occurred while saving the building!");
            }

        }
        public async Task<bool> DeleteBuildingAsync(int id)
        {
            return await _unitOfWork.BuildingRepository.DeleteBuildingAsync(id);
        }
    }
}