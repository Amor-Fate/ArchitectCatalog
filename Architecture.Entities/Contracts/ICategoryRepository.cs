using Architecture.DB.Models;

namespace Architecture.Entities.Contracts;

public interface ICategoryRepository
{
    public Task<IEnumerable<Category>> GetAllCategoriesAsync(bool activeOnly = true);
    public Task<Category?> GetCategoryByIdAsync(int id);
    public Task<bool> SwitchCategoryActiveStatusAsync(int id, bool isActive);
    public Task<Category?> SaveCategoryAsync(Category category);
    public Task<bool> DeleteCategoryAsync(int id);
}
