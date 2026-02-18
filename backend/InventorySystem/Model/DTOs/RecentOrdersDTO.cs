namespace InventorySystem.Model.DTOs
{
    public class RecentOrdersDTO
    {
        public string OrderNo { get; set; }
        public string CustomerName { get; set; }
        public DateTime OrderDate { get; set; }
        public string Status { get; set; }
        public decimal Total { get; set; }
    }
}
