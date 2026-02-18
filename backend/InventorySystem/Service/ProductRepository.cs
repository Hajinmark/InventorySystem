using AutoMapper;
using InventorySystem.Data;
using InventorySystem.Interface;
using InventorySystem.Model.Domain;
using InventorySystem.Model.DTOs;
using InventorySystem.Model.Response;
using Microsoft.EntityFrameworkCore;

namespace InventorySystem.Service
{
    public class ProductRepository : IProductRepository
    {
        private readonly AppDbContext context;
        private readonly IMapper mapper;
        public ProductRepository(AppDbContext context, IMapper mapper)
        {
            this.context = context;
            this.mapper = mapper;
        }

        public async Task<ProductDTO> CreateNewProduct(ProductDTO data)
        {
            var isExist = await context.Products
                .FirstOrDefaultAsync(x => x.ProductName == data.ProductName);

            try
            {
                if (isExist == null)
                {
                    var product = mapper.Map<Product>(data);
                    product.ProductId = GenerateFormatKey();
                    product.CreatedAt = DateTime.Now;
                    product.IsActive = true;

                    await context.Products.AddAsync(product);
                    await context.SaveChangesAsync();

                    return mapper.Map<ProductDTO>(product);
                }

                return null;
            }
            catch (Exception ex)
            {
                return null;
            }

            
        }

        public async Task<List<ProductListDto>> FetchProducts()
        {
            try
            {
                var product = from p in context.Products
                              orderby p.ProductId
                              where p.IsActive == true
                              join c in context.Categories on p.CategoryId equals c.Id
                              join s in context.Suppliers on p.SupplierId equals s.Id
                              select new ProductListDto
                              {
                                  Id = p.Id,
                                  ProductId = p.ProductId,
                                  ProductName = p.ProductName,
                                  Description = p.Description,
                                  CategoryId = p.CategoryId,
                                  SupplierId = p.SupplierId,
                                  CategoryName = c.CategoryName,
                                  SupplierName = s.CompanyName,
                                  Quantity = p.Quantity,
                                  Price = p.Price,
                                  CreatedAt = p.CreatedAt,
                                  UpdatedAt = p.UpdatedAt,
                              };

                return await product.ToListAsync();
                
            }

            catch (Exception ex)
            {
                return null;
            }
            

        }

        public async Task<List<ProductListDto>> FetchProductsByName(string productName)
        {
            var products = from p in context.Products
                           join c in context.Categories on p.CategoryId equals c.Id
                           join s in context.Suppliers on p.SupplierId equals s.Id
                           where p.ProductName.Contains(productName)
                           select new ProductListDto
                           {
                                ProductId = p.ProductId,
                                ProductName = p.ProductName,
                                Description = p.Description,
                                CategoryId = p.CategoryId,
                                CategoryName = c.CategoryName,
                                SupplierId = p.SupplierId,
                                SupplierName = s.CompanyName,
                                Quantity = p.Quantity,
                                Price = p.Price,
                                CreatedAt = p.CreatedAt,
                                UpdatedAt = p.UpdatedAt
                           };

            return await products.ToListAsync(); 

        }

        public async Task<ModelResponse> SetToInactiveProduct(string productId)
        {
            var product = await context.Products
                .FirstOrDefaultAsync(p => p.ProductId == productId);

            try
            {
                if (product != null)
                {
                    product.IsActive = false;

                    await context.SaveChangesAsync();

                    return new ModelResponse { Message = "Successfully Deleted", Success = true };
                }
                    
                product.IsActive = false;
                return new ModelResponse { Message = "Product ID does not exist", Success = false };
            }

            catch(Exception ex)
            {
                return new ModelResponse { Message = $"Error: {ex.Message}", Success = false };
            }
           

        }

        public async Task<UpdateProductDTO> UpdateProduct(string productId, UpdateProductDTO data)
            {
                var product = await context.Products.FirstOrDefaultAsync(p => p.ProductId == productId);

                try
                {
                    if (product == null)
                        return null;

                    product.UpdatedAt = DateTime.Now;
                    mapper.Map(data, product);

                    await context.SaveChangesAsync();
                    return mapper.Map<UpdateProductDTO>(product);
                }

                catch(Exception ex)
                {
                    return null;
                }
          
            }

        private string GenerateFormatKey()
        {
            try
            {
                var getLastUK = context.Products
                .OrderByDescending(x => x.Id)
                .Select(x => new Product
                {
                    ProductId = x.ProductId
                }).FirstOrDefault();

                string formatKey = "";

                if (getLastUK == null)
                    return formatKey = "PD_01";

                string getTwoDigits = getLastUK.ProductId.ToString()
                        .Substring(getLastUK.ProductId.Length - 2);

                int currentCount = int.Parse(getTwoDigits) + 1;

                return formatKey = $"PD_{currentCount.ToString("D2")}";
            }

            catch (Exception ex)
            {
                return $"Result: {ex.Message}";
            }
        }
    }
}
