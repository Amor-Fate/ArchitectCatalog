using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Architecture.DB.Models;
using Microsoft.EntityFrameworkCore.Query;

namespace Architecture.Entities.Models
{
    public class BuildingDTO
    {
        public int Id { get; set; }
        public string? Name { get; set; }
        public string? Icon { get; set; }
        public string? Location { get; set; }
        public int Year { get; set; }
        public string? Client { get; set; }
        public int StatusId { get; set; }
        public List<int> Categories { get; set; } = [];
        public List<BuildingDetailsDTO> Details { get; set; } = [];
        public int ViewOrder { get; set; }
        public bool IsActive { get; set; }

        public BuildingDTO() { }
        public BuildingDTO(Building item)
        {
            this.Id = item.Id;
            this.Name = item.Name;
            this.Icon = item.Icon;
            this.Location = item.Location;
            this.Year = item.Year;
            this.Client = item.Client;
            this.StatusId = item.StatusId;
            this.Categories = [.. item.Categories.Select(x => x.Id)];
            this.Details = [.. item.Details.Select(x => new BuildingDetailsDTO(x))];
            this.ViewOrder = item.ViewOrder;
            this.IsActive = item.IsActive;
        }
        public Building ToDbBuilding(bool includeId = true)
        {
            var newBuilding = new Building()
            {
                Name = this.Name ?? "",
                Icon = this.Icon ?? "",
                ThumbUrl = this.Icon ?? "",
                Location = this.Location ?? "",
                Year = this.Year,
                Client = this.Client ?? "",
                StatusId = this.StatusId,
                ViewOrder = this.ViewOrder,
                IsActive = this.IsActive
                
            };
            if (includeId)
                newBuilding.Id = this.Id;
            return newBuilding;
        }
    }
}