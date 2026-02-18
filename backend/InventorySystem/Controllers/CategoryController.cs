using InventorySystem.Model.Domain;
using InventorySystem.Model.DTOs;
using InventorySystem.Service;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InventorySystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoryController : ControllerBase
    {
        private readonly ICategoryRepository repository;
        public CategoryController(ICategoryRepository repository)
        {
            this.repository = repository;   
        }

        [HttpGet("ExtractCategoriesExcel")]
        public async Task<IActionResult> ExportCategoriesExcel()
        {
            var service = await repository.GenerateCategoryExcel();

            string fileName = $"Category-{DateTime.Now:yyyyMMdd_HHmmss}.xlsx";

            return File
            (service,
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                fileName
            );
        }

        [HttpGet("DisplayAllCategories")]
        public async Task<IActionResult> DisplayAllCategories()
        {
            var service = await repository.GetAllCategories();

            try
            {
                if (service != null)
                    return Ok(service);

                return NoContent();

            }

            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, 
                    new { message = $"Error: {ex.Message}"});
            }
        }

        [HttpPost("CreateCategory")]
        public async Task<IActionResult> CreateCategory(CategoryDto category)
        {
            var service = await repository.AddCategory(category);

            try
            {
                if (service != null)
                {
                    return Ok(service);
                }

                return Conflict();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
           
        }

        [HttpPut("UpdateCategory")]
        public async Task<IActionResult> UpdateCategory(string categoryId, CategoryUpdateDto category)
        {
            var service = await repository.UpdateCategory(categoryId, category);

            try
            {
                if (service == null)
                    return NotFound();

                return Ok(service);
            }

            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut("InactiveCategory")]
        public async Task<IActionResult> InactiveCategory(string categoryId)
        {
            var service = await repository.InactiveCategory(categoryId);

            try
            {
                if(service == null)
                    return NotFound();

                return Ok(service);
            }

            catch(Exception ex)
            {
                return BadRequest($"{ex.Message}"); 
            }
        }

        [HttpGet("GetCategoryByName")]
        public async Task<IActionResult> GetCategoryByName(string categoryName)
        {
            var service = await repository.GetCategoryByName(categoryName);

            try
            {
                if (service != null)
                    return Ok(service);

                else
                    return NotFound();
            }

            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
