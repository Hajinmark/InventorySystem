using InventorySystem.Model.DTOs;
using System.Data;
using System.Data.SqlClient;

namespace InventorySystem.Interface
{
    public interface IOrderRepository
    {
        Task<OrderDTO> AddOrders(OrderDTO data);
        Task<UpdateOrderDetailsDto> UpdateOrders(UpdateOrderDetailsDto data, int orderID, int productID);
        Task<List<OrderCollectionDTO>> OrderList();
        Task<OrdersStatus[]> CountOrderStatus();
        Task<List<OrderCollectionDTO>> FilterOrders(string ? status, DateTime ? from, DateTime ? to, string ? searchOrder);
        DataTable SampleOrderReport(string spName, SqlParameter[] parameters = null);
        
        
        
    }
}
