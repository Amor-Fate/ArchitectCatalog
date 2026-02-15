using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Architecture.DB.Models
{
    public class Partner
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string PhotoUrl { get; set; }
        public string Description { get; set; }
        public string WebsiteUrl { get; set; }
        public string Social { get; set; }
        public int ViewOrder { get; set; }
    }
}