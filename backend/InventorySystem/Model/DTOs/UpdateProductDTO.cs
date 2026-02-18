namespace InventorySystem.Model.DTOs
{
    public class UpdateProductDTO
    {
        public string ProductName { get; set; }
        public string Description { get; set; }
        public int CategoryId { get; set; }
        public int SupplierId { get; set; }
        public int Quantity { get; set; }
        public decimal Price { get; set; }
    }
}
