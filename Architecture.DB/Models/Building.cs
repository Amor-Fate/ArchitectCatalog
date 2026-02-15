using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Architecture.DB.Models
{
    public class Building
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Icon { get; set; }
        public string Location { get; set; }
        public int Year { get; set; }
        public string Client { get; set; }
        public int StatusId { get; set; }
        public virtual Status Status { get; set; }
        public DateTime AddedOn { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedOn { get; set; } = DateTime.UtcNow;
        public string ThumbUrl { get; set; }
        public virtual ICollection<Category> Categories { get; set; } = [];
        public virtual ICollection<BuildingDetails> Details { get; set; } = [];
        public int ViewOrder { get; set; }
        public bool IsActive { get; set; }
    }
}