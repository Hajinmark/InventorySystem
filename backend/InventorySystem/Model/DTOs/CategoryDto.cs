using InventorySystem.Model.Common;
using System.Text.Json.Serialization;

namespace InventorySystem.Model.DTOs
{
    public class CategoryDto //: BaseDomainEntityDto
    {
        //public string CategoryId { get; set; }
        public string CategoryName { get; set; }
        public string Description { get; set; }
    }
}
