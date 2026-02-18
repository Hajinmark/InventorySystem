namespace InventorySystem.Model.DTOs
{
    public class ListCustomerDTO
    {
        public  int CustomerID { get; set; }
        public string ? CustomerCode { get; set; }
        public string ? FirstName { get; set; }
        public string ? LastName { get; set; }
        public string ? FullName { get; set; }
        public string ? Email { get; set; }
        public string ? PhoneNumber { get; set; }
        public string ? Address { get; set; }
        public string ? City { get; set; }
        public bool Status { get; set; }
    }
}
