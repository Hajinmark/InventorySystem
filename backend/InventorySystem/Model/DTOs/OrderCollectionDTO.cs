namespace InventorySystem.Model.DTOs
{
    public class OrderCollectionDTO
    {
        public int OrderID { get; set; }
        public string OrderNumber { get; set; } 
        public int CustomerID { get; set; }
        public string CustomerName { get; set; }
        public int ProductID { get; set; }
        public string ProductName { get; set; }
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }
        public decimal TotalPrice { get; set; }
        public decimal TotalAmount { get; set; }
        public string ? Status { get; set; }
        public DateTime ? OrderDate { get; set; }
        public string ? Remarks { get; set; }

    }
}
