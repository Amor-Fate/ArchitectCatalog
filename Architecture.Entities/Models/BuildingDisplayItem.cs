using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Architecture.DB.Models;
using Microsoft.EntityFrameworkCore.Query;

namespace Architecture.Entities.Models
{
    public class BuildingDisplayItem
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public string Icon { get; set; } = "";
        public string TopImageUrl { get; set; } = "";
        public string Location { get; set; } = "";
        public int Year { get; set; }
        public string Client { get; set; } = "";
        public string Status { get; set; } = "";
        public List<string> Categories { get; set; } = [];
        public List<BuildingDisplayDetails> Details { get; set; } = [];
        public int ViewOrder { get; set; }

        public BuildingDisplayItem() { }
        public BuildingDisplayItem(Building item)
        {
            this.Id = item.Id;
            this.Name = item.Name;
            this.Icon = item.Icon;
            this.Location = item.Location;
            this.Year = item.Year;
            this.Client = item.Client;
            this.Status = item.Status.Name;
            this.Categories = [.. item.Categories.Select(x => x.Name)];
            this.Details = [.. item.Details.Where(x => x.IsActive).OrderBy(x => x.ViewOrder).Select(x => new BuildingDisplayDetails(x))];
            this.TopImageUrl = item.Details.FirstOrDefault(x=> x.TypeId == 2 && x.IsActive)?.Url ?? "";
            this.ViewOrder = item.ViewOrder;
        }
    }
    public class BuildingDisplayDetails
    {
        public int Id { get; set; }
        public string Text { get; set; } = "";
        public string Url { get; set; } = "";
        public int TypeId { get; set; }

        public BuildingDisplayDetails() { }
        public BuildingDisplayDetails(BuildingDetails item)
        {
            this.Id = item.Id;
            this.Text = item.Text;
            this.Url = item.Url;
            this.TypeId = item.TypeId;
        }
    }
}