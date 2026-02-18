using InventorySystem.Model.DTOs;

namespace InventorySystem.Interface
{
    public interface IUserRepository
    {
        Task<UserDTO> UserRegistration(UserDTO data);
        Task<LoginResponseDTO> UserLogin(LoginRequestDTO data);
        Task<List<UserDetailsDTO>> FetchListOfUsers();
        Task<UserUpdateDTO> UpdateUserDetails(UserUpdateDTO data, string username);
        Task<List<UserDetailsDTO>> FilterUserDetails(string ? username, string ? firstName, string ? lastName, string ? email);

        Task<List<UserDetailsDTO>> FetchUserDetails(string username);
        Task<string> ResetPassword(UpdatePasswordDTO data);
        Task<UserProfileDTO> UpdateUserProfile(UserProfileDTO data, string username);
    }
}
