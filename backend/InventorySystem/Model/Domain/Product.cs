using InventorySystem.Model.Common;

namespace InventorySystem.Model.Domain
{
    public class Product : BaseDomainEntity
    {
        public string ProductId { get; set; }
        public string ProductName { get; set; }
        public string Description { get; set; }
        public int CategoryId { get; set; }
        public int SupplierId { get; set; }
        public int Quantity { get; set; }
        public decimal Price { get; set; }

        // References Table
        public Supplier Supplier { get; set; } = null!;
        public Category Category { get; set; } = null!;
        public ICollection<OrderDetails> OrderDetails { get; set; }
    }
}
