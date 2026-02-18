using System.ComponentModel.DataAnnotations;

namespace InventorySystem.Model.Domain
{
    public class OrderDetails
    {
        [Key]
        public int OrderDetailID { get; set; }
        public int OrderID { get; set; } //FK
        public int ProductID { get; set; } //FK
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }
        public decimal TotalPrice { get; set; }
        public string Status { get; set; }
        public string ? Remarks { get; set; }
        public Orders Orders { get; set; }
        public Product Products { get; set; }
    }
}
