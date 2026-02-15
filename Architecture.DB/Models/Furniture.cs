using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Architecture.DB.Models
{
    public class Furniture
    {
        public int Id { get; set; }
        public string Content { get; set; }
        public int ViewOrder { get; set; }
    }
}