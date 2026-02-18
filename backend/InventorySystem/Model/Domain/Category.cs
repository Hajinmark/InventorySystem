using InventorySystem.Model.Common;

namespace InventorySystem.Model.Domain
{
    public class Category
    {
        public int Id { get; set; }
        public string CategoryId { get; set; }
        public string CategoryName { get; set; }
        public string Description { get; set; }
        public bool IsActive { get; set; }

        // References Table
        public ICollection<Product> Product { get; set; }
    }
}
