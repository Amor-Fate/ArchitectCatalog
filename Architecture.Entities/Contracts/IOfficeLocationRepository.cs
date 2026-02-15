using Architecture.DB.Models;

namespace Architecture.Entities.Contracts
{
    public interface IOfficeLocationRepository
    {
        public Task<List<OfficeLocation>> GetAllAsync();
        public Task<bool> SaveAsync(List<OfficeLocation> officeLocations);
    }
}