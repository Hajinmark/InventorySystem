using InventorySystem.Interface;
using InventorySystem.Model.DTOs;
using InventorySystem.Service;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InventorySystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustomerController : ControllerBase
    {
        private readonly ICustomerRepository repository;
        public CustomerController(ICustomerRepository repository)
        {
            this.repository = repository;   
        }

        [HttpPost("CreateCustomer")]
        public async Task<IActionResult> CreateCustomer([FromBody] CreateCustomerDTO data)
        {
            var service = await repository.CreateCustomer(data);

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

        [HttpGet("GetAllCustomer")]
        public async Task<IActionResult> GetAllCustomer()
        {
            var service = await repository.FetchAllCustomer();

            try
            {
                if (service == null || !service.Any())
                    return NoContent();

                return Ok(service);
            }
            catch(Exception ex)
            {
                return NotFound(ex.Message);
            }

        }

        [HttpPut("UpdateCustomer")]
        public async Task<IActionResult> UpdateCustomer(string customerCode, UpdateCustomer data)
        {
            var service = await repository.UpdateCustomer(customerCode, data);  

            try
            {
                if (service != null)
                    return Ok(service);

                return NotFound();
            }

            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut("DeactivateCustomer")]
        public async Task<IActionResult> DeactivateCustomer(string customerCode)
        {
            var service = await repository.DeactivateCustomer(customerCode);

            try
            {
                if(service != null)
                    return Ok(service);

                return NotFound();

            }
            catch(Exception ex)
            {
                return BadRequest("Error : "+ex.Message);
            }
        }

        [HttpGet("SearchCustomer")]
        public async Task<IActionResult> SearchCustomer(string? customerCode, string? firstName, string? lastName, string? email)
        {
            var service = await repository.SearchCustomer(customerCode, firstName, lastName, email);

            try
            {
                if (service != null)
                    return Ok(service);

                return NotFound();
            }

            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
          
        }

        [HttpGet("SearchCustomerByCustomerID")]
        public async Task<IActionResult> SearchCustomerByCustomerID(int customerID)
        {
            var service = await repository.SearchCustomerByCustomerID(customerID);

            try
            {
                if (service != null)
                    return Ok(service);

                return NoContent();
                    
            }

            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
