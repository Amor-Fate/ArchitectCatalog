using Architecture.DB.Models;

namespace Architecture.Entities.Contracts
{
    public interface IMiscRepository
    {
        public Task<List<Social>> GetAllSocialsAsync(List<int>? typeIds);
        public Task<bool> SaveSocialsAsync(List<Social> socials);

        public Task<List<Furniture>> GetAllFurnituresAsync();
        public Task<bool> SaveFurnituresAsync(List<Furniture> furnitures);

        public Task<List<Partner>> GetAllPartnersAsync();
        public Task<bool> SavePartnersAsync(List<Partner> partners);

        public Task<List<Service>> GetAllServicesAsync();
        public Task<bool> SaveServicesAsync(List<Service> partners);
    }
}