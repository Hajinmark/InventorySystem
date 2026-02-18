using InventorySystem.Interface;
using InventorySystem.Model.DTOs;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InventorySystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        private readonly IProductRepository service;
        public ProductController(IProductRepository service)
        {
            this.service = service;
        }

        [HttpPost("AddNewProduct")]
        public async Task<IActionResult> AddNewProduct(ProductDTO data)
        {
            var product = await service.CreateNewProduct(data);

            try
            {
                if (product != null)
                    return Ok(product);

                return Conflict(product);
            }

            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("FetchProducts")]
        public async Task<IActionResult> FetchProducts()
        {
            var product = await service.FetchProducts();

            try
            {
                if(product != null)
                    return Ok(product);

                return NotFound();
            }

            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut("UpdateProducts")]
        public async Task<IActionResult> UpdateProducts(string productId, UpdateProductDTO data)
        {
            var product = await service.UpdateProduct(productId, data);

            try
            {
                if(product != null)
                    return Ok(product);

                return NotFound(product);
            }

            catch(Exception ex)
            {
                return BadRequest($"{ex.Message}"); 
            }
        }

        [HttpPut("SetInactiveProduct")]
        public async Task<IActionResult> SetInactiveProduct(string productId)
        {
            var product = await service.SetToInactiveProduct(productId);

            try
            {
                if(product != null)
                    return Ok(product);

                return NotFound(product);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("FetchProductsByName")]
        public async Task<IActionResult> FetchProductsByName(string productName)
        {
            var product = await service.FetchProductsByName(productName);

            try
            {
                if(product != null)
                    return Ok(product);

                return NotFound(product);
            }
            catch(Exception ex)
            {
                return BadRequest($"{ex.Message}");
            }
        }

    }
}
