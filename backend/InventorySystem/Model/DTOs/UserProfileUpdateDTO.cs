namespace InventorySystem.Model.DTOs
{
    public class UserProfileUpdateDTO
    {
        public string Username { get; set; }
        public string Email { get; set; }
        //public string PasswordHash { get; set; }
        //public Boolean IsActive { get; set; }

        public UserProfileDTO UserProfileDTO { get; set; }
    }
}
