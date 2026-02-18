namespace InventorySystem.Model.DTOs
{
    public class OrderDTO
    {
        //public string? OrderNumber { get; set; }
        public int CustomerID { get; set; } 
        //public DateTime OrderDate { get; set; }
        public string ShipAddress { get; set; }

        public ICollection<OrderDetailDTO> OrderDetails { get; set; }
    }
}
