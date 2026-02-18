using DocumentFormat.OpenXml.Office2016.Drawing.ChartDrawing;
using InventorySystem.Model.Common;

namespace InventorySystem.Model.Domain
{
    public class Supplier : BaseDomainEntity
    {
        public string SupplierId { get; set; }
        public string CompanyName { get; set; }
        public string Address { get; set; }
        public string City { get; set; }
        public string Country { get; set; }
        public string ZipCode { get; set; }

        // References Table
        public ICollection<Product> Products { get; set; }    
    }
}
