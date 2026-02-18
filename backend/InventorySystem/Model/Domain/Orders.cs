using System.ComponentModel.DataAnnotations;

namespace InventorySystem.Model.Domain
{
    public class Orders
    {
        [Key]
        public int OrderID { get; set; }
        public string ? OrderNumber { get; set; }
        public int CustomerID { get; set; } //FK
        public DateTime OrderDate { get; set; }
        public string ShipAddress { get; set; }
        public decimal TotalAmount { get; set; }
        public ICollection<OrderDetails> OrderDetails { get; set; } = new List<OrderDetails>();
        public Customer Customers { get; set; }
    }
}
