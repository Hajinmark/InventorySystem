using InventorySystem.Interface;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace InventorySystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InventorySummaryController : ControllerBase
    {
        private readonly IInventorySummaryRepository service;

        public InventorySummaryController(IInventorySummaryRepository service)
        {
            this.service = service; 
        }

        [HttpGet("InventoryStatistics")]
        public async Task<IActionResult> InventoryStatistics()
        {
            var repository = await service.InventoryStats();

            try
            {
                if (repository != null)
                    return Ok(repository);

                return NoContent();
            }

            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("RecentOrders")]
        public async Task<IActionResult> RecentOrders()
        {
            var repository = await service.RecentOrders();

            try
            {
                if(repository != null)
                    return Ok(repository);

                return NoContent();
            }

            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("TopCustomers")]
        public async Task<IActionResult> TopCustomers()
        {
            var repository = await service.TopCustomers();

            try
            {
                if (repository != null)
                    return Ok(repository);

                return NoContent();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("TopOrders")]
        public async Task<IActionResult> TopOrders()
        {
            var repository = await service.TopOrders();

            try
            {
                if (repository != null)
                    return Ok(repository);

                return NoContent();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
