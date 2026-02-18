using AutoMapper;
using ClosedXML.Excel;
using DocumentFormat.OpenXml.Spreadsheet;
using InventorySystem.Data;
using InventorySystem.Model.Domain;
using InventorySystem.Model.DTOs;
using InventorySystem.Model.Response;
using Microsoft.EntityFrameworkCore;

namespace InventorySystem.Service
{
    public class CategoryRepository : ICategoryRepository
    {
        private readonly AppDbContext context;
        private readonly IMapper mapper;
        public CategoryRepository(AppDbContext context, IMapper mapper)
        {
            this.context = context;
            this.mapper = mapper;
        }

        public async Task<CategoryDto> AddCategory(CategoryDto category)
        {
            var isCategoryExist = await context
                    .Categories
                    .AnyAsync(x => x.CategoryName == category.CategoryName);

            try
            {
                if(!isCategoryExist)
                {
                    var objCategory = mapper.Map<Category>(category);

                    // Manual Mapping
                    /*
                    objCategory = new Category()
                    {
                        CategoryId = category.CategoryId,
                        CategoryName = category.CategoryName,
                        Description = category.Description,
                        IsActive = true
                    };
                    */

                    objCategory.CategoryId = GenerateFormatKey();
                    objCategory.IsActive = true;
                   
                    await context.Categories.AddAsync(objCategory);
                    await context.SaveChangesAsync();

                   return mapper.Map<CategoryDto>(objCategory);
                    
                }

                return null;
            }

            catch(Exception ex)
            {
                return null;
            }
        }

        private string GenerateFormatKey()
        {
            try
            {
                var getLastUK = context.Categories
                .OrderByDescending(x => x.Id)
                .Select(x => new Category
                {
                    CategoryId = x.CategoryId
                }).FirstOrDefault();

                string formatKey = "";

                if (getLastUK == null)
                    return formatKey = "CTG_01";

                string getTwoDigits = getLastUK.CategoryId.ToString()
                        .Substring(getLastUK.CategoryId.Length - 2);

                int currentCount = int.Parse(getTwoDigits) + 1;

                return formatKey = $"CTG_{currentCount.ToString("D2")}";
            }

            catch(Exception ex)
            {
                return $"Result: {ex.Message}";
            }
        }

        public async Task<List<CategoryListDto>> GetAllCategories()
        {
            try
            {
                var productList = await context.Categories
                    .Where(x => x.IsActive == true)
                    .OrderByDescending(x => x.Id)
                    .Select(x => new CategoryListDto
                    {
                        Id = x.Id,
                        CategoryId = x.CategoryId,
                        CategoryName = x.CategoryName,
                        Description = x.Description,
                    }).ToListAsync();

                return mapper.Map<List<CategoryListDto>>(productList);
            }

            catch (Exception ex)
            {
                return new List<CategoryListDto>();
            }
        }

        public async Task<CategoryUpdateDto> UpdateCategory(string categoryId, CategoryUpdateDto category)
        {
            var updateCategory = await context.Categories
                    .FirstOrDefaultAsync(x => x.CategoryId == categoryId);

            try
            {
                if (updateCategory == null)
                    return null;

                mapper.Map(category,updateCategory);

                await context.SaveChangesAsync();
                return mapper.Map<CategoryUpdateDto>(updateCategory);
            }

            catch (Exception ex)
            {
                return null;
            }

        }

        public async Task<string> InactiveCategory(string categoryId)
        {
            var isCategoryIdExist = await context.Categories
                .FirstOrDefaultAsync(x => x.CategoryId == categoryId);

            string output = "";
            try
            {
                if (isCategoryIdExist == null)
                    return output = "Category Id does not exist";

                isCategoryIdExist.IsActive = false;
                await context.SaveChangesAsync();
                return output = "Inactive Category";
            }

            catch(Exception ex)
            {
                return output = $"{ex.Message}";
            }
        }

        public async Task<byte[]> GenerateCategoryExcel()
        {
            var data = await context.Categories
                    .Where(x => x.IsActive == true)
                    .OrderByDescending(x => x.Id)
                    .Select(x => new CategoryListDto
                    {
                        CategoryId = x.CategoryId,
                        CategoryName = x.CategoryName,
                        Description = x.Description,
                    }).ToListAsync();

            using var workBook = new XLWorkbook();
            var worksheet = workBook.Worksheets.Add("Categories");

            worksheet.Cell(1,1).Value = "Category ID";
            worksheet.Cell(1,2).Value = "Category Name";
            worksheet.Cell(1,3).Value = "Description";

            int row = 2;

            foreach(var item in data)
            {
                worksheet.Cell(row, 1).Value = item.CategoryId;
                worksheet.Cell(row, 2).Value = item.CategoryName;
                worksheet.Cell(row, 3).Value = item.Description;
                row++;
            }

            worksheet.Columns().AdjustToContents();

            using var stream = new MemoryStream();
            workBook.SaveAs(stream);
            stream.Position = 0;

            // ✅ Return as downloadable file
            return stream.ToArray();
           
        }

        public async Task<List<CategoryListDto>> GetCategoryByName(string categoryName)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(categoryName))
                    return null;

                var data = await context.Categories
                    .Where(x => EF.Functions.Like(x.CategoryName, $"%{categoryName}%"))
                    .Select(p => new CategoryListDto()
                    {
                        CategoryId = p.CategoryId,
                        CategoryName = p.CategoryName,
                        Description = p.Description,
                    }).ToListAsync();

                return data;
            }

            catch(Exception ex)
            {
                throw new Exception(ex.Message);
            }
            
        }
    }
}
