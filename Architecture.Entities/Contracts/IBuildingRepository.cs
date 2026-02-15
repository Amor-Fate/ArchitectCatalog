using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Architecture.DB.Models;
using Architecture.Entities.Models;

namespace Architecture.Entities.Contracts
{
    public interface IBuildingRepository
    {
        public Task<PagedResult<BuildingListItemDTO>> GetAllBuildingsAsync(BuildingListFilter? filter = null);
        public Task<PagedResult<BuildingDisplayItem>> GetDisplayList(BuildingListFilter? filter = null);
        public Task<BuildingDTO?> GetBuildingByIdAsync(int id);
        public Task<BuildingDTO> SaveBuildingAsync(BuildingDTO building);
        public Task<bool> DeleteBuildingAsync(int id);
    }
}