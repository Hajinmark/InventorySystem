using InventorySystem.Model.Domain;
using InventorySystem.Model.DTOs;
using InventorySystem.Model.Response;

namespace InventorySystem.Interface
{
    public interface IProductRepository
    {
        Task<ProductDTO> CreateNewProduct(ProductDTO data);
        Task<List<ProductListDto>> FetchProducts();
        Task<UpdateProductDTO> UpdateProduct(string productId, UpdateProductDTO data);
        Task<ModelResponse> SetToInactiveProduct(string productId);
        Task<List<ProductListDto>> FetchProductsByName(string productName);
    }
}
