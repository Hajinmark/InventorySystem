namespace InventorySystem.Model.DTOs
{
    public class UserDetailsDTO
    {
        public string Username { get; set; }
        public string Email { get; set; }
        public string FirstName { get; set; }
        public string MiddleName { get; set; }
        public string LastName { get; set; }
        public DateTime BirthDate { get; set; }
        public string Gender { get; set; }
        public string ContactNumber { get; set; }
        public string Address { get; set; }
        public Boolean Status { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}
