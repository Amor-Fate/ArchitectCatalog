using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Architecture.DB.Models;
using Architecture.Entities.Contracts;
using Microsoft.AspNetCore.Authorization;

namespace Architecture.Server.Functions
{
    public class OfficeLocationInfo(IUnitOfWork unitOfWork)
    {

        private readonly IUnitOfWork _unitOfWork = unitOfWork;

        public static void SetUpRoutes(ref WebApplication app)
        {
            var group = app.MapGroup("/offices").WithTags("Offices");

            group.MapPost("/list", async (List<int>? typeIds, IUnitOfWork unitOfWork) =>
            {
                var officeLocation = new OfficeLocationInfo(unitOfWork);
                return await officeLocation.GetList();
            }).WithName("GetOfficeLocationList");

            group.MapPost("/save",[Authorize] async (List<OfficeLocation> officeLocations, IUnitOfWork unitOfWork) =>
            {
                var officeLocation = new OfficeLocationInfo(unitOfWork);
                return await officeLocation.SaveList(officeLocations);
            }).WithName("SaveOfficeLocationList");

        }

        public async Task<List<OfficeLocation>> GetList()
        {
            return await _unitOfWork.OfficeLocationRepository.GetAllAsync();
        }

        public async Task<bool> SaveList(List<OfficeLocation> officeLocations)
        {
            officeLocations = [.. officeLocations.Where(x=> x.Name != null && x.Name.Length > 3
            && x.Description != null && x.Description.Length > 3)];
            return await _unitOfWork.OfficeLocationRepository.SaveAsync(officeLocations);
        }
    }
}