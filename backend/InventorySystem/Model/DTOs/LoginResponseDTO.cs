namespace InventorySystem.Model.DTOs
{
    public class LoginResponseDTO
    {
        public string ?Token { get; set; }
        public string ?Username { get; set; } 
        public string Message { get; set; } = string.Empty; 
        public Boolean Success { get; set; }
    }
}
