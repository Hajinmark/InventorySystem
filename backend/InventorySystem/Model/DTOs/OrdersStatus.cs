namespace InventorySystem.Model.DTOs
{
    public class OrdersStatus
    {
        public int Pending { get; set; }
        public int Processing { get; set; }
        public int Completed { get; set; }
        public int Cancelled { get; set; }
    }
}
