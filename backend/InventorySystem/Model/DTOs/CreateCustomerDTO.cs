namespace InventorySystem.Model.DTOs
{
    public class CreateCustomerDTO
    {
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string ? Address { get; set; }
        public string ? Phonenumber { get; set; }
        public string ? City { get; set; }
    }
}
