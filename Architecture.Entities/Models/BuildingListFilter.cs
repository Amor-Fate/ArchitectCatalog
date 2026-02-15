using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Architecture.Entities.Models
{
    public class BuildingListFilter
    {
        public int? CategoryId { get; set; }
        public PageData PageData { get; set; } = new PageData();
    }
    public class PageData
    {
        public int PageNumber { get; set; } = 1;
        public int PageSize { get; set; } = 10;
    }
    public class PagedInfo : PageData{
        public int TotalItems { get; set; }
        public int TotalPages { get; set; }
    }
    public class PagedResult<T>
    {
        public PagedInfo PageInfo { get; set; } = new PagedInfo();
        public IEnumerable<T> Items { get; set; } = Enumerable.Empty<T>();
        public PagedResult() { }
        public PagedResult(IEnumerable<T> items, int totalItems, int pageNumber, int pageSize)
        {
            Items = items;
            PageInfo = new PagedInfo() {
                TotalItems = totalItems,
                PageNumber = pageNumber,
                PageSize = pageSize,
                TotalPages = (int)Math.Ceiling((double)totalItems / pageSize)
            };
        }

    }
}