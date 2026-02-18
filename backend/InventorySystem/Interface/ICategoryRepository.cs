using InventorySystem.Model.Domain;
using InventorySystem.Model.DTOs;
using InventorySystem.Model.Response;
using System.Drawing.Design;

namespace InventorySystem.Service
{
    public interface ICategoryRepository
    {
        Task<List<CategoryListDto>> GetAllCategories();
        Task<CategoryDto> AddCategory(CategoryDto category);
        Task<CategoryUpdateDto> UpdateCategory(string categoryId, CategoryUpdateDto category);
        Task<string> InactiveCategory(string categoryId);
        Task<byte[]> GenerateCategoryExcel();
        Task<List<CategoryListDto>> GetCategoryByName(string categoryName);
    }
}
