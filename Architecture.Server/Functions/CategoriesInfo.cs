using Architecture.DB.Models;
using Architecture.Entities.Contracts;
using Architecture.Entities.Helpers;
using Microsoft.AspNetCore.Authorization;

namespace Architecture.Server.Functions;

public class CategoriesInfo(IUnitOfWork unitOfWork)
{
    private readonly IUnitOfWork _unitOfWork = unitOfWork;

    public static void SetUpRoutes(ref WebApplication app)
    {
        var group = app.MapGroup("/categories").WithTags("Categories");

        group.MapGet("/list", async (bool? activeOnly, IUnitOfWork unitOfWork) =>
        {
            var categories = new CategoriesInfo(unitOfWork);
            return await categories.GetList(activeOnly ?? false);
        }).WithName("GetCategoryList");

        group.MapGet("/{id:int}", (int id, IUnitOfWork unitOfWork) =>
        {
            var categories = new CategoriesInfo(unitOfWork);
            return categories.GetById(id);
        }).WithName("GetCategoryById");

        group.MapPost("/save",[Authorize] async (Category category, IUnitOfWork unitOfWork) =>
        {
            var categories = new CategoriesInfo(unitOfWork);
            return await categories.SaveCategoryAsync(category);
        }).WithName("SaveCategory");

        group.MapDelete("/{id:int}",[Authorize] async (int id, IUnitOfWork unitOfWork) =>
        {
            var categories = new CategoriesInfo(unitOfWork);
            return await categories.DeleteCategoryAsync(id);
        }).WithName("DeleteCategory");
    }

    public async Task<IEnumerable<Category>> GetList(bool activeOnly = false)
    {
        return await _unitOfWork.CategoryRepository.GetAllCategoriesAsync(activeOnly);
    }

    public async Task<Category?> GetById(int id)
    {
        return await _unitOfWork.CategoryRepository.GetCategoryByIdAsync(id);
    }

    public async Task<ApiResult<Category>> SaveCategoryAsync(Category category)
    {

        try
        {
            var result = await _unitOfWork.CategoryRepository.SaveCategoryAsync(category);

            if(result != null)
            {
                var message = category.Id == 0 ? "Category created successfully!" : "Category updated successfully!";
                return ApiResult<Category>.SuccessResult(result, message);
            }
            return ApiResult<Category>.FailureResult("Failed to save category!");
            
        }
        catch (ArgumentException ex)
        {
            return ApiResult<Category>.FailureResult(ex.Message);
        }
        catch {
            return ApiResult<Category>.FailureResult("An error occurred while saving the category!");
        }

    }

    public async Task<bool> DeleteCategoryAsync(int id)
    {
        return await _unitOfWork.CategoryRepository.DeleteCategoryAsync(id);
    }
}
