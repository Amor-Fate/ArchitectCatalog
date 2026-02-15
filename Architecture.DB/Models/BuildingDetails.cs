using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Architecture.DB.Models
{
    public class BuildingDetails
    {
        public int Id { get; set; }
        public string Text { get; set; }
        public string Url { get; set; }
        public int ViewOrder { get; set; }
        public bool IsActive { get; set; } = true;
        public int BuildingId { get; set; }
        public int TypeId { get; set; }
        public virtual Building Building { get; set; }
        
    }
}