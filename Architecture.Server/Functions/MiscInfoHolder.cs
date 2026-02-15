using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Architecture.DB.Models;
using Architecture.Entities.Contracts;
using Microsoft.AspNetCore.Authorization;

namespace Architecture.Server.Functions
{
    public class MiscInfoHolder(IUnitOfWork unitOfWork)
    {

        private readonly IUnitOfWork _unitOfWork = unitOfWork;

        public static void SetUpRoutes(ref WebApplication app)
        {
            var group = app.MapGroup("/misc").WithTags("Miscellaneous");

            group.MapPost("/social/list", async (List<int>? typeIds, IUnitOfWork unitOfWork) =>
            {
                var social = new MiscInfoHolder(unitOfWork);
                return await social.FetchSocials(typeIds);
            }).WithName("GetSocialList");

            group.MapPost("/social/save",[Authorize] async (List<Social> socials, IUnitOfWork unitOfWork) =>
            {
                var social = new MiscInfoHolder(unitOfWork);
                return await social.UpdateSocialsList(socials);
            }).WithName("SaveSocialList");

            group.MapGet("/partners/list", async (IUnitOfWork unitOfWork) =>
            {
                var misc = new MiscInfoHolder(unitOfWork);
                return await misc.FetchPartners();
            }).WithName("GetPartnersList");
            group.MapPost("/partners/save",[Authorize] async (List<Partner> partners, IUnitOfWork unitOfWork) =>
            {
                var misc = new MiscInfoHolder(unitOfWork);
                return await misc.UpdatePartnersList(partners);
            }).WithName("SavePartnersList");

            group.MapGet("/services/list", async (IUnitOfWork unitOfWork) =>
            {
                var misc = new MiscInfoHolder(unitOfWork);
                return await misc.FetchServices();
            }).WithName("GetServicesList");
            group.MapPost("/services/save",[Authorize] async (List<Service> services, IUnitOfWork unitOfWork) =>
            {
                var misc = new MiscInfoHolder(unitOfWork);
                return await misc.UpdateServicesList(services);
            }).WithName("SaveServicesList");

            group.MapGet("/furnitures/list", async (IUnitOfWork unitOfWork) =>
            {
                var misc = new MiscInfoHolder(unitOfWork);
                return await misc.FetchFurnitures();
            }).WithName("GetFurnituresList");
            group.MapPost("/furnitures/save",[Authorize] async (List<Furniture> furnitures, IUnitOfWork unitOfWork) =>
            {
                var misc = new MiscInfoHolder(unitOfWork);
                return await misc.UpdateFurnituresList(furnitures);
            }).WithName("SaveFurnituresList");
        }

        public async Task<List<Social>> FetchSocials(List<int>? typeIds)
        {
            return await _unitOfWork.MiscRepository.GetAllSocialsAsync(typeIds);
        }

        public async Task<bool> UpdateSocialsList(List<Social> socials)
        {
            socials = socials.Where(x=> x.Address != null && x.Address.Length > 3).ToList();
            return await _unitOfWork.MiscRepository.SaveSocialsAsync(socials);
        }

        public async Task<List<Partner>> FetchPartners()
        {
            return await _unitOfWork.MiscRepository.GetAllPartnersAsync();
        }
        public async Task<bool> UpdatePartnersList(List<Partner> partners)
        {
            return await _unitOfWork.MiscRepository.SavePartnersAsync(partners);
        }

        public async Task<List<Service>> FetchServices()
        {
            return await _unitOfWork.MiscRepository.GetAllServicesAsync();
        }
        public async Task<bool> UpdateServicesList(List<Service> services)
        {
            return await _unitOfWork.MiscRepository.SaveServicesAsync(services);
        }

        public async Task<List<Furniture>> FetchFurnitures()
        {
            return await _unitOfWork.MiscRepository.GetAllFurnituresAsync();
        }
        public async Task<bool> UpdateFurnituresList(List<Furniture> furnitures)
        {
            return await _unitOfWork.MiscRepository.SaveFurnituresAsync(furnitures);
        }
    }
}