namespace InventorySystem.Model.DTOs
{
    public class CreateOrderDto
    {
        public string ? OrderNumber { get; set; }
        public int CustomerID { get; set; } //FK
        public DateTime OrderDate { get; set; }
        public string ShipAddress { get; set; }
        public int OrderID { get; set; } //FK
        public int ProductID { get; set; } //FK
        public int Quantity { get; set; }
        public double UnitPrice { get; set; }
        public double TotalPrice { get; set; }
    }
}
