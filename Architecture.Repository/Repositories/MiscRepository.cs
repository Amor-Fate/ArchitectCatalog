using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Architecture.DB.Models;
using Architecture.Entities.Contracts;
using Microsoft.EntityFrameworkCore;

namespace Architecture.Repository.Repositories
{
    public class MiscRepository(DB.Context.ApplicationDBContext context) : IMiscRepository
    {
        private readonly DB.Context.ApplicationDBContext _context = context;

        public Task<List<Furniture>> GetAllFurnituresAsync()
        {
            var result =  _context.Furnitures.OrderBy(x => x.ViewOrder).ToListAsync();
            return result;
        }

        public Task<List<Partner>> GetAllPartnersAsync()
        {
            var result =  _context.Partners.OrderBy(x => x.ViewOrder).ToListAsync();
            return result;
        }

        public Task<List<Service>> GetAllServicesAsync()
        {
            var result = _context.Services.OrderBy(x => x.ViewOrder).ToListAsync();
            return result;
        }

        public async Task<List<Social>> GetAllSocialsAsync(List<int>? typeIds)
        {
            var result = await _context.Socials.Where(x => typeIds == null || typeIds.Contains(x.TypeId)).ToListAsync();
            return result;
        }

        private async Task<bool> ReplaceAllAsync<T>(DbSet<T> set, IEnumerable<T> items) where T : class
        {
            set.RemoveRange(set);
            var viewOrderProperty = typeof(T).GetProperty("ViewOrder");
            if (viewOrderProperty is { CanRead: true, CanWrite: true } && viewOrderProperty.PropertyType == typeof(int))
            {
                items = [.. items.OrderBy(e => (int)(viewOrderProperty.GetValue(e) ?? 0))];
                for (int i = 0; i < items.Count(); i++)
                {
                    viewOrderProperty.SetValue(items.ElementAt(i), i + 1);
                }
            }
            await set.AddRangeAsync(items);

            await _context.SaveChangesAsync();
            return true;
        }

        public Task<bool> SaveFurnituresAsync(List<Furniture> furnitures)
            => ReplaceAllAsync(_context.Furnitures, furnitures);

        public Task<bool> SavePartnersAsync(List<Partner> partners)
            => ReplaceAllAsync(_context.Partners, partners);

        public Task<bool> SaveServicesAsync(List<Service> services)
             => ReplaceAllAsync(_context.Services, services);           

        public Task<bool> SaveSocialsAsync(List<Social> socials)
            => ReplaceAllAsync(_context.Socials, socials);


    }
}