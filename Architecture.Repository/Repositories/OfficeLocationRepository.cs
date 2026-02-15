using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Architecture.DB.Models;
using Architecture.Entities.Contracts;

namespace Architecture.Repository.Repositories
{
    public class OfficeLocationRepository(DB.Context.ApplicationDBContext context) : IOfficeLocationRepository
    {
        private readonly DB.Context.ApplicationDBContext _context = context;
        public async Task<List<OfficeLocation>> GetAllAsync()
        {
            var result = await _context.OfficeLocations.ToListAsync();
            return result;
        }

        public async Task<bool> SaveAsync(List<OfficeLocation> officeLocations)
        {
            _context.OfficeLocations.RemoveRange(_context.OfficeLocations);
            _context.OfficeLocations.AddRange(officeLocations);
            return await _context.SaveChangesAsync() > 0;
        }
    }
}