using System.Text.Json.Serialization;

namespace InventorySystem.Model.DTOs
{
    public class UserProfileDTO
    {
        public string FirstName { get; set; }
        public string MiddleName { get; set; }
        public string LastName { get; set; }
        public DateTime BirthDate { get; set; }
        public string Gender { get; set; }
        public string ContactNumber { get; set; }
        public string Address { get; set; }

    }
}
