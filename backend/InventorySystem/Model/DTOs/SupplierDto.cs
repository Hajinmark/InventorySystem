using InventorySystem.Model.Common;
using System.Text.Json.Serialization;

namespace InventorySystem.Model.DTOs
{
    public class SupplierDto
    {
        //public string SupplierId { get; set; }
        public string CompanyName { get; set; }
        public string Address { get; set; }
        public string City { get; set; }
        [JsonIgnore]
        public string Country { get; set; } = "PH";
        public string ZipCode { get; set; }
    }
}
