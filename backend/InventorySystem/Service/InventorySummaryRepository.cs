using DocumentFormat.OpenXml.Bibliography;
using InventorySystem.Data;
using InventorySystem.Interface;
using InventorySystem.Model.DTOs;
using Microsoft.EntityFrameworkCore;
using System.Diagnostics;

namespace InventorySystem.Service
{
    public class InventorySummaryRepository : IInventorySummaryRepository
    {
        private readonly AppDbContext context;

        public InventorySummaryRepository(AppDbContext context)
        {
            this.context = context;
        }
        public async Task<InventoryStats[]> InventoryStats()
        {
            try
            {
                var totalOrders = await context.OrderDetails.CountAsync();
                var totalProducts = await context.Products.CountAsync();
                var totalStocks = await context.Products
                    .Where(x => x.IsActive == true)
                    .SumAsync(x => x.Quantity);
                var totalCustomers = await context.Customers.CountAsync();

                var inventory = new InventoryStats[]
                {
                    new InventoryStats
                    {
                        TotalOrders = totalOrders,
                        TotalProducts = totalProducts,
                        TotalStocks = totalStocks,
                        TotalCustomers = totalCustomers
                    }
                };

                return inventory;
            }

            catch(Exception ex)
            {
                return null;
            }
            
        }

        public async Task<List<RecentOrdersDTO>> RecentOrders()
        {
            try
            {
                var recentOrders = from c in context.Customers
                                   join o in context.Orders
                                    on c.CustomerID equals o.CustomerID
                                   join od in context.OrderDetails
                                    on o.OrderID equals od.OrderID
                                   select new RecentOrdersDTO
                                   {
                                       OrderNo = o.OrderNumber ?? "",
                                       CustomerName = c.FullName,
                                       OrderDate = o.OrderDate,
                                       Status = od.Status,
                                       Total = o.TotalAmount
                                   };

                return await recentOrders
                    .OrderByDescending(x => x.OrderDate)
                    .Take(5)
                    .ToListAsync();
            }

            catch(Exception ex)
            {
                return null;
            }
        }

        public async Task<List<TopCustomer>> TopCustomers()
        {
            var result = await context.Orders
                .GroupBy(o => new
                {
                    o.Customers.FullName
                })
                .Select(g => new TopCustomer
                {
                    CustomerName = g.Key.FullName,
                    OrderCount = g.Count()
                })
                .OrderByDescending(x => x.OrderCount)
                .Take(5)
                .ToListAsync();

            return result;
        }

        public async Task<List<TopOrders>> TopOrders()
        {
            var result = await context.OrderDetails
                         .GroupBy(x => new
                         {
                             x.Products.ProductName
                         })
                         .Select(g => new TopOrders
                         {
                             ProductName = g.Key.ProductName,
                             OrderCount = g.Sum(x => x.Quantity),
                         })
                          .OrderByDescending(x => x.OrderCount)
                          .Take(5)
                          .ToListAsync();

            return result;
        }
    }
}
