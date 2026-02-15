using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Architecture.DB.Models;
using Architecture.Entities.Contracts;
using Microsoft.EntityFrameworkCore;

namespace Architecture.Repository.Repositories
{
    public class CategoryRepository (DB.Context.ApplicationDBContext context) : ICategoryRepository 
    {
        private readonly DB.Context.ApplicationDBContext _context = context;

        public async Task<bool> DeleteCategoryAsync(int id)
        {
            _context.Categories.Remove(new Category { Id = id });
            var result = await _context.SaveChangesAsync() > 0;
            await FixCategoryViewOrderAsync();
            return result;
        }

        public async Task<IEnumerable<Category>> GetAllCategoriesAsync(bool activeOnly = true)
        {
            List<Category> result = await this._context.Categories.
                Where(c => (c.IsActive && c.Buildings.Any()) || !activeOnly).
                OrderBy(c => c.ViewOrder).ToListAsync();
            return result;
        }

        public async Task<Category?> GetCategoryByIdAsync(int id)
        {
            return await this._context.Categories
                .Where(c => c.Id == id)
                .FirstOrDefaultAsync();
        }

        public async Task<Category?> SaveCategoryAsync(Category category)
        {
            if (category.Name.Length > 50)
                throw new ArgumentException("Category name cannot exceed 50 characters.");
            if (category.Name.Length < 3)
                throw new ArgumentException("Category name must be at least 3 characters long.");
            if (_context.Categories.Any(c => c.Name == category.Name && c.Id != category.Id))
                throw new ArgumentException("Category with the same name already exists.");

            var categoriesToUpdate = await _context.Categories
                    .Where(c => c.ViewOrder >= category.ViewOrder)
                    .ToListAsync();
            foreach (var cat in categoriesToUpdate)
            {
                cat.ViewOrder++;
            }
            var existingCategory = await _context.Categories.FindAsync(category.Id);
            if (existingCategory is null)
            {
                _context.Categories.Add(category);
            }
            else
            {
                existingCategory.Name = category.Name;
                existingCategory.Type = category.Type;
                existingCategory.ViewOrder = category.ViewOrder;
                existingCategory.IsActive = category.IsActive;
            }
            await _context.SaveChangesAsync();
            if (existingCategory is not null)
                category.Id = existingCategory.Id;
            await FixCategoryViewOrderAsync();
            return category;
        }
        private async Task FixCategoryViewOrderAsync()
        {
            var allCategories = await _context.Categories.OrderBy(c => c.ViewOrder).ToListAsync();
            for (int i = 0; i < allCategories.Count; i++)
            {
                allCategories[i].ViewOrder = i + 1;
            }
            await _context.SaveChangesAsync();
        }
        public async Task<bool> SwitchCategoryActiveStatusAsync(int id, bool isActive)
        {
            var category = await _context.Categories
                    .FirstOrDefaultAsync(c => c.Id == id) ??
                        throw new ArgumentException($"Category with ID {id} does not exist.");
            category.IsActive = isActive;
            var result = await _context.SaveChangesAsync() > 0;
            return result;
        }
    }
}