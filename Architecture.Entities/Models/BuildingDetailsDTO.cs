using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Architecture.DB.Models;

namespace Architecture.Entities.Models
{
    public class BuildingDetailsDTO
    {
        public int Id { get; set; }
        public string? Text { get; set; }
        public string? Url { get; set; }
        public int ViewOrder { get; set; }
        public bool IsActive { get; set; } = true;
        public int BuildingId { get; set; }
        public int TypeId { get; set; }

        public BuildingDetailsDTO() { }
        public BuildingDetailsDTO(BuildingDetails item)
        {
            this.Id = item.Id;
            this.Text = item.Text;
            this.Url = item.Url;
            this.ViewOrder = item.ViewOrder;
            this.IsActive = item.IsActive;
            this.BuildingId = item.BuildingId;
            this.TypeId = item.TypeId;
        }
        public BuildingDetails ToDbBuildingDetails()
        {
            return new BuildingDetails()
            {
                Id = this.Id,
                Text = this.Text ?? "",
                Url = this.Url ?? "",
                ViewOrder = this.ViewOrder,
                IsActive = this.IsActive,
                BuildingId = this.BuildingId,
                TypeId = this.TypeId
            };
        }
    }
}