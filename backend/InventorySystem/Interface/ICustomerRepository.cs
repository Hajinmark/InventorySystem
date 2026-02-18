using InventorySystem.Model.DTOs;
using InventorySystem.Model.Response;

namespace InventorySystem.Interface
{
    public interface ICustomerRepository
    {
        Task<CreateCustomerDTO> CreateCustomer(CreateCustomerDTO data);
        Task<List<ListCustomerDTO>> FetchAllCustomer();
        Task<UpdateCustomer> UpdateCustomer(string customerCode, UpdateCustomer data);
        Task<ModelResponse> DeactivateCustomer(string customercode);
        Task<List<ListCustomerDTO>> SearchCustomer(string? customerCode, string? firstName, string? lastName, string? email);
        Task<List<ListCustomerDTO>> SearchCustomerByCustomerID(int customerID);
    }
}
