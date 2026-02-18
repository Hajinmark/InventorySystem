using InventorySystem.Interface;
using InventorySystem.Model.DTOs;
using InventorySystem.Service;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InventorySystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SupplierController : ControllerBase
    {
        private readonly ISupplierRepository repository;
        public SupplierController(ISupplierRepository repository)
        {
            this.repository = repository;
        }

        [HttpPost("AddSupplier")]
        public async Task<IActionResult> AddSupplier(SupplierDto supplier)
        {
            var service = await repository.AddSupplier(supplier);

            try
            {
                if (service != null)
                    return Ok(service);

                return Conflict(service);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("GetAllSuppliers")]
        public async Task<IActionResult> GetAllSuppliers()
        {
            var service = await repository.GetAllSupplier();

            try
            {
                if (service != null)
                    return Ok(service);

                return NoContent();
            }

            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut("UpdateSupplier")]
        public async Task<IActionResult> UpdateSupplier(string supplierId, SupplierUpdateDto data)
        {
            var service = await repository.UpdateSupplier(supplierId, data);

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

        [HttpPut("SetToInactiveSupplier")]
        public async Task<IActionResult> SetToInactiveSupplier(string supplierId)
        {
            var service = await repository.SetToInactiveSupplier(supplierId);

            try
            {
                if(service == null)
                    return NotFound();

                return Ok(service);

            }

            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("SearchByCompanyName")]
        public async Task<IActionResult> SearchByCompanyName(string companyName)
        {
            var service = await repository.SearchByCompanyName(companyName);

            try
            {
                if(service != null)
                    return Ok(service);

                return NotFound();
            }
            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
