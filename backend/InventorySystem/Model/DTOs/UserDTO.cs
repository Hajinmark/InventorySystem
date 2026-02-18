namespace InventorySystem.Model.DTOs
{
    public class UserDTO
    {
        public string Username { get; set; }
        public string Email { get; set; }
        public string PasswordHash { get; set; }

        public UserProfileDTO UserProfileDTO { get; set; }  
    }
}
