using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Architecture.DB.Models;

namespace Architecture.Entities.Models
{
    public class BuildingListItemDTO
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Icon { get; set; } = string.Empty;
        public int Year { get; set; }
        public string Status { get; set; } = string.Empty;
        public int ViewOrder { get; set; }
        public bool IsActive { get; set; }
        public BuildingListItemDTO() { }
        public BuildingListItemDTO(Building item)
        {
            this.Id = item.Id;
            this.Name = item.Name;
            this.Icon = item.Icon;
            this.Year = item.Year;
            this.Status = item.Status?.Name ?? "";
            this.ViewOrder = item.ViewOrder;
            this.IsActive = item.IsActive;
         }
    }
}