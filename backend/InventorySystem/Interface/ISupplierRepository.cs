using InventorySystem.Model.DTOs;
using InventorySystem.Model.Response;

namespace InventorySystem.Interface
{
    public interface ISupplierRepository
    {
        Task<List<SupplierListDto>> GetAllSupplier();
        Task<SupplierDto> AddSupplier(SupplierDto supplier);
        Task<SupplierUpdateDto> UpdateSupplier(string supplierId, SupplierUpdateDto data);
        Task<ModelResponse> SetToInactiveSupplier(string supplierId);
        Task<List<SupplierListDto>> SearchByCompanyName(string companyName);
        
    }
}
