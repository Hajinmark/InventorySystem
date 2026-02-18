using InventorySystem.Model.DTOs;

namespace InventorySystem.Interface
{
    public interface IInventorySummaryRepository
    {
        Task<InventoryStats[]> InventoryStats();
        Task<List<RecentOrdersDTO>> RecentOrders();
        Task<List<TopCustomer>> TopCustomers();
        Task<List<TopOrders>> TopOrders();
    }
}
