using System.Text;
using Architecture.DB.Models;
using Architecture.Entities.Contracts;
using Architecture.Entities.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.Identity.Client;
using Microsoft.IdentityModel.Tokens;

namespace Architecture.Repository.Repositories;

public class BuildingRepository(DB.Context.ApplicationDBContext context) : IBuildingRepository
{

    private readonly DB.Context.ApplicationDBContext _context = context;
    public async Task<bool> DeleteBuildingAsync(int id)
    {
        _context.Buildings.Remove(new Building { Id = id });
        var result = await _context.SaveChangesAsync() > 0;
        await FixBuildingViewOrderAsync();
        return result;
    }

    public async Task<PagedResult<BuildingDisplayItem>> GetDisplayList(BuildingListFilter? filter = null)
    {
        filter ??= new BuildingListFilter();

        var query = _context.Buildings
            .Include(x => x.Status)
            .Include(x => x.Categories)
            .Include(x => x.Details)
            .AsNoTracking()
            .Where(c =>
                (!filter.CategoryId.HasValue || c.Categories.Any(x => x.Id == filter.CategoryId))
                && c.IsActive && c.Details.Any(d => d.TypeId == 2 && d.IsActive)
            )
            .OrderByDescending(c => c.Year);
        var items = await query
            .Select(x => new BuildingDisplayItem(x))
            .Skip((filter.PageData.PageNumber - 1) * filter.PageData.PageSize)
            .Take(filter.PageData.PageSize)
            .ToListAsync();
        return new PagedResult<BuildingDisplayItem>(items, await query.CountAsync(), filter.PageData.PageNumber, filter.PageData.PageSize);
    }

    public async Task<PagedResult<BuildingListItemDTO>> GetAllBuildingsAsync(BuildingListFilter? filter = null)
    {
        filter ??= new BuildingListFilter();

        var query = _context.Buildings
            .Include(x => x.Status)
            .Include(x => x.Categories)
            .AsNoTracking()
            .Where(c => !filter.CategoryId.HasValue || c.Categories.Any(x => x.Id == filter.CategoryId))
            .OrderByDescending(c => c.Year);
        var totalCount = await query.CountAsync();
        var items = await query
            .Select(x => new BuildingListItemDTO(x))
            .Skip((filter.PageData.PageNumber - 1) * filter.PageData.PageSize)
            .Take(filter.PageData.PageSize)
            .ToListAsync();
        return new PagedResult<BuildingListItemDTO>(items, totalCount, filter.PageData.PageNumber, filter.PageData.PageSize);
    }

    public async Task<BuildingDTO?> GetBuildingByIdAsync(int id)
    {
        return await _context.Buildings
            .AsNoTracking()
            .Include(x => x.Categories).Include(x => x.Details)
            .Where(c => c.Id == id)
                .Select(c => new BuildingDTO(c))
                .FirstOrDefaultAsync();
    }

    public async Task<BuildingDTO> SaveBuildingAsync(BuildingDTO building)
    {
        if (building.Name is null || building.Name.Length < 3)
            throw new ArgumentException("Building name must be at least 3 characters long!");
        if (building.Name.Length > 100)
            throw new ArgumentException("Building name cannot exceed 100 characters!");
        if (_context.Buildings.Any(c => c.Name == building.Name && c.Id != building.Id))
            throw new ArgumentException("Building with the same name already exists!");

        var buildingsToUpdate = await _context.Buildings
                .Where(c => c.ViewOrder >= building.ViewOrder)
                .ToListAsync();
        foreach (var cat in buildingsToUpdate)
        {
            cat.ViewOrder++;
        }
        var existingBuilding = await _context.Buildings.Include(x => x.Categories).Include(x => x.Details)
            .FirstOrDefaultAsync(c => c.Id == building.Id);
        bool result = false;
        if (existingBuilding is null)
        {
            var buildingToInsert = building.ToDbBuilding(false);
            var categories = await _context.Categories.Where(c => building.Categories.Contains(c.Id)).ToListAsync();
            buildingToInsert.Categories = categories;
            await _context.Buildings.AddAsync(buildingToInsert);
            result = await _context.SaveChangesAsync() > 0;
            building.Id = buildingToInsert.Id;
        }
        else
        {
            existingBuilding.Name = building.Name;
            existingBuilding.Icon = building.Icon ?? "";
            existingBuilding.Location = building.Location ?? "";
            existingBuilding.Year = building.Year;
            existingBuilding.Client = building.Client ?? "";
            existingBuilding.StatusId = building.StatusId;
            var categories = await _context.Categories.Where(c => building.Categories.Contains(c.Id)).ToListAsync();
            existingBuilding.Categories.Clear();
            existingBuilding.Categories = categories;
            
            existingBuilding.ViewOrder = building.ViewOrder;
            existingBuilding.IsActive = building.IsActive;
            result = await _context.SaveChangesAsync() > 0;
        }
        
        if (building.Details != null && building.Details.Count != 0)
        {
            var existingDetails = _context.BuildingDetails.Where(d => d.BuildingId == building.Id);
            _context.BuildingDetails.RemoveRange(existingDetails);
            foreach (var detail in building.Details)
            {
                var buildingDetail = new BuildingDetails
                {
                    BuildingId = building.Id,
                    Text = detail.Text ?? "",
                    ViewOrder = detail.ViewOrder,
                    Url = detail.Url ?? "",
                    TypeId = detail.TypeId,
                    IsActive = detail.IsActive
                };
                await _context.BuildingDetails.AddAsync(buildingDetail);
            }
            await _context.SaveChangesAsync();
        }
        await FixBuildingViewOrderAsync();
        return building;
    }

    private async Task FixBuildingViewOrderAsync()
    {
        var allBuildings = await _context.Buildings.OrderBy(c => c.ViewOrder).ToListAsync();
        for (int i = 0; i < allBuildings.Count; i++)
        {
            allBuildings[i].ViewOrder = i + 1;
        }
        await _context.SaveChangesAsync();
    }

}
