using InventorySystem.Interface;
using InventorySystem.Model.DTOs;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Reporting.NETCore;
using System.Data;
using System.Data.SqlClient;

namespace InventorySystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderController : ControllerBase
    {
        private readonly IOrderRepository repository;
        public OrderController(IOrderRepository repository)
        {
            this.repository = repository;   
        }

        [HttpPost("CreateOrder")]
        public async Task<IActionResult> CreateOrder(OrderDTO data)
        {
            var service = await repository.AddOrders(data);

            try
            {
                if (service != null)
                    return Ok(service);

                return BadRequest(service);

            }

            catch(Exception ex)
            {
                return BadRequest(ex.Message);  
            }
          

        }

        [HttpGet("OrderList")]
        public async Task<IActionResult> OrderList()
        {
            var service = await repository.OrderList();

            try
            {
                if(service != null)
                    return Ok(service);

                return NoContent();
            }

            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut("UpdateOrder")]
        public async Task<IActionResult> UpdateOrder(UpdateOrderDetailsDto data, int orderID, int productID)
        {
            var service = await repository.UpdateOrders(data, orderID, productID);

            try
            {
                if (service != null)
                    return Ok(service);

                return BadRequest(service); 
            }
            catch(Exception ex)
            {
                return null;
            }
        }

        [HttpGet("CountOrderStatus")]
        public async Task<IActionResult> CountOrderStatus()
        {
            var service = await repository.CountOrderStatus();
            try
            {
                if(service != null)
                    return Ok(service);

                return NoContent();

            }

            catch(Exception ex)
            {
                return BadRequest(ex);
            }
        }

        [HttpGet("FilterOrders")]
        public async Task<IActionResult> FilterOrders(string? status, DateTime? from, DateTime ? to, string ? searchOrder)
        {
            var service = await repository.FilterOrders(status, from, to, searchOrder);
            try
            {
                if (service != null)
                    return Ok(service);

                return NoContent();

            }

            catch (Exception ex)
            {
                return BadRequest(ex);
            }
        }

        [HttpGet("OrderReport")]
        public async Task<IActionResult> OrderReport(string orderNumber)
        {
            SqlParameter[] parameters = new SqlParameter[]
            {
                new SqlParameter("@orderNumber", orderNumber)  // send to SP
            };

            DataTable dt = repository.SampleOrderReport("sp_SampleOrder", parameters);

            LocalReport report = new LocalReport();
            report.ReportPath = Path.Combine(Directory.GetCurrentDirectory(), "Report", "OrderReport.rdlc");

            report.DataSources.Add(new ReportDataSource("OrdersDataSet", dt));


            byte[] pdf = report.Render("PDF");

            // 5️⃣ Return the file
            return File(pdf, "application/pdf", "OrderReport.pdf");

        }
    }
}
