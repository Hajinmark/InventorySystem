namespace InventorySystem.Model.DTOs
{
    public class ProductListDto
    {
        public int Id { get; set; }
        public string ProductId { get; set; }
        public string ProductName { get; set; }
        public string Description { get; set; }
        public int CategoryId { get; set; }
        public int SupplierId { get; set; }
        public string CategoryName { get; set; }
        public string SupplierName { get; set; }
        public int Quantity { get; set; }
        public decimal Price { get; set; }
        public DateTime ?CreatedAt { get; set; }
        public DateTime ?UpdatedAt { get; set; }
    }
}
