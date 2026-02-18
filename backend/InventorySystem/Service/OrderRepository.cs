using AutoMapper;
using DocumentFormat.OpenXml.Drawing.Charts;
using DocumentFormat.OpenXml.Office2016.Drawing.ChartDrawing;
using InventorySystem.Data;
using InventorySystem.Interface;
using InventorySystem.Model.Domain;
using InventorySystem.Model.DTOs;
using Microsoft.EntityFrameworkCore;
using System.Data;
using System.Data.SqlClient;
using System.Diagnostics;
using System.Threading.Tasks;

namespace InventorySystem.Service
{
    public class OrderRepository : IOrderRepository
    {
        private readonly AppDbContext context;
        private readonly IMapper mapper;
        private readonly IConfiguration configuration;
        public OrderRepository(AppDbContext context, IMapper mapper, IConfiguration configuration)
        {
            this.context = context;
            this.mapper = mapper;
            this.configuration = configuration;
        }
        public async Task<OrderDTO> AddOrders(OrderDTO data)
        {

            var isCustomerExist = await context.Customers
             .FirstOrDefaultAsync(x => x.CustomerID == data.CustomerID);

            var order = mapper.Map<Orders>(data);
            try
            {
                
                if (isCustomerExist == null)
                    throw new ArgumentException($"The Customer you entered does not exist");

                order.OrderNumber = GenerateFormatKey();
                order.OrderDate = DateTime.Now; 
               
                foreach (var detail in order.OrderDetails)
                {
                    var product = await context.Products.FirstOrDefaultAsync(x => x.Id == detail.ProductID);
                 
                    if (product == null)
                        throw new ArgumentException($"ProductId {detail.ProductID} does not exist");

                    if (detail.Quantity <= 0)
                        throw new ArgumentException($"Quantity for ProductId {detail.ProductID} must be greater than 0.");

                    if(detail.Quantity > product.Quantity)
                        throw new ArgumentException($"Not enough quantity to puchase this product");

                  
                   decimal totalPrice = detail.Quantity * product.Price;
                   detail.TotalPrice = totalPrice;
                   detail.UnitPrice = product.Price;
                   detail.Status = "Pending";
                    
                   int remainingProducts = product.Quantity - detail.Quantity;
                   product.Quantity = remainingProducts;
                   await context.SaveChangesAsync();
                   
                }

                context.Orders.Add(order);
                await context.SaveChangesAsync();

                order.TotalAmount = await GetTotalAmount(order.OrderID);

                await context.SaveChangesAsync();


                return mapper.Map<OrderDTO>(order);
            }

            catch(Exception ex)
            {
                throw new ArgumentException($"Result : {ex.Message}");
            }
        }

        public async Task<List<OrderCollectionDTO>> OrderList()
        {

            try
            {
                var orderCollection = from o in context.Orders
                                      join or in context.OrderDetails on o.OrderID equals or.OrderID
                                      join c in context.Customers on o.CustomerID equals c.CustomerID
                                      join p in context.Products on or.ProductID equals p.Id
                                      select new OrderCollectionDTO
                                      {
                                          OrderID = o.OrderID,
                                          OrderNumber = o.OrderNumber,
                                          CustomerID = o.CustomerID,
                                          CustomerName = c.FullName,
                                          ProductID = or.ProductID,
                                          ProductName = p.ProductName,
                                          TotalAmount = o.TotalAmount,
                                          Quantity = or.Quantity,
                                          UnitPrice = or.UnitPrice,
                                          TotalPrice = or.TotalPrice,
                                          OrderDate = o.OrderDate,
                                          Status = or.Status,
                                          Remarks = or.Remarks ?? null
                                      };

                return await orderCollection.OrderByDescending(x => x.OrderDate).ToListAsync();

            }

            catch (Exception ex)
            {
                throw new ArgumentException(ex.Message);
            }
           
        }

        public async Task<UpdateOrderDetailsDto> UpdateOrders(UpdateOrderDetailsDto data, int orderID, int productID)
        {
            var orderDetail = await context.OrderDetails
                .FirstOrDefaultAsync(x => x.OrderID == orderID && x.ProductID == productID);
            
            var order = await context.Orders
                .FirstOrDefaultAsync(x => x.OrderID == orderID);

            try
            {
                if (orderDetail == null)
                    return null;

                //if (data.Quantity > orderDetail.Quantity)
                //    throw new ArgumentException($"You reached a total quantity to purchase this item");

                //orderDetail.Quantity = data.Quantity;
                orderDetail.Status = data.Status;
                orderDetail.Remarks = data.Remarks ?? "";

                // OrderDetail Total Price
                //orderDetail.TotalPrice = orderDetail.UnitPrice * data.Quantity;

                
                //if (order != null)
                //    order.TotalAmount = await GetTotalAmount(orderID);

                await context.SaveChangesAsync();

                return new UpdateOrderDetailsDto()
                {
                    Status = data.Status,
                    Remarks = data.Remarks
                };
                

            }

            catch(Exception ex)
            {
                return null;
            }
        }

        private async Task<decimal> GetTotalAmount(int orderID)
        {
            var subTotal = await context.OrderDetails
                   .Where(x => x.OrderID == orderID)
                   .SumAsync(x => x.TotalPrice);

            decimal vat = 0.12m;
            var totalAmount = subTotal * vat;
            return subTotal + totalAmount;
        }

        private string GenerateFormatKey()
        {
            try
            {
                var getLastUK = context.Orders
                .OrderByDescending(x => x.OrderID)
                .Select(x => new Orders
                {
                    OrderNumber = x.OrderNumber
                }).FirstOrDefault();

                string formatKey = "";

                if (getLastUK == null)
                    return formatKey = "ODR_01";

                string getTwoDigits = getLastUK.OrderNumber.ToString()
                        .Substring(getLastUK.OrderNumber.Length - 2);

                int currentCount = int.Parse(getTwoDigits) + 1;

                return formatKey = $"ODR_{currentCount.ToString("D2")}";
            }

            catch (Exception ex)
            {
                return $"Result: {ex.Message}";
            }
        }

        public async Task<OrdersStatus[]> CountOrderStatus()
        {
            var pending = await context.OrderDetails.CountAsync(x => x.Status == "Pending");
            var process = await context.OrderDetails.CountAsync(x => x.Status == "Processing");
            var complete = await context.OrderDetails.CountAsync(x => x.Status == "Completed");
            var cancelled = await context.OrderDetails.CountAsync(x => x.Status == "Cancelled");

            var orders = new OrdersStatus[]
            {
                new OrdersStatus 
                {
                    Pending = pending,
                    Processing = process,
                    Completed = complete,
                    Cancelled = cancelled
                }
            };

            return orders;

        }

        public async Task<List<OrderCollectionDTO>> FilterOrders(string ? status, DateTime? from, DateTime ? to, string ? searchOrder)
        {
            var query = context.OrderDetails
                .Include(x => x.Orders)
                 .ThenInclude(o => o.Customers)
                .Include(x => x.Products)
                .AsQueryable();

            var statuses = new List<string> { "Pending", "Processing", "Completed", "Cancelled" };

            if (!string.IsNullOrWhiteSpace(status) && status == "All")
                query = query
                    .Where(x => statuses.Contains(x.Status));

            if (!string.IsNullOrWhiteSpace(status) && status != "All")
                query = query.Where(x => x.Status == status);

            if (from.HasValue && to.HasValue)
                query = query.Where(x =>
                           x.Orders.OrderDate >= from.Value.Date &&
                           x.Orders.OrderDate < to.Value.Date.AddDays(1));

            if (!string.IsNullOrWhiteSpace(searchOrder))
                query = query.Where(x =>
                            (x.Orders.OrderNumber != null && x.Orders.OrderNumber.Contains(searchOrder)) ||
                            (x.Orders.Customers.FullName.ToLower().Contains(searchOrder))
                );


            var result = query
                    .Select(x => new OrderCollectionDTO
                    {
                        OrderID = x.OrderID,
                        OrderNumber = x.Orders.OrderNumber,
                        CustomerID = x.Orders.CustomerID,
                        CustomerName = x.Orders.Customers.FullName,
                        ProductID = x.ProductID,
                        ProductName = x.Products.ProductName,
                        TotalAmount = x.Orders.TotalAmount,
                        Quantity = x.Quantity,
                        UnitPrice = x.UnitPrice,
                        TotalPrice = x.TotalPrice,
                        OrderDate = x.Orders.OrderDate,
                        Status = x.Status
                    }).OrderByDescending(x => x.OrderDate);
            
            return await result.ToListAsync();
        }

        public System.Data.DataTable SampleOrderReport(string spName, SqlParameter[] parameters = null)
        {
            var dt = new System.Data.DataTable();
            string connecString = configuration.GetConnectionString("DefaultConnection");

            using (var conn = new SqlConnection(connecString))
            {
                using (var cmd = new SqlCommand(spName, conn))
                {
                    cmd.CommandType = CommandType.StoredProcedure;

                    if (parameters != null)
                        cmd.Parameters.AddRange(parameters);

                    using (var adapter = new SqlDataAdapter(cmd))
                    {
                        adapter.Fill(dt);
                    }
                }
            }

            return dt;
        }
    }
}
