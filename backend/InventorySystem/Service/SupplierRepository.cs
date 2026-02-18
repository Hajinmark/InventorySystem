using AutoMapper;
using InventorySystem.Data;
using InventorySystem.Interface;
using InventorySystem.Model.Domain;
using InventorySystem.Model.DTOs;
using InventorySystem.Model.Response;
using Microsoft.EntityFrameworkCore;

namespace InventorySystem.Service
{
    public class SupplierRepository : ISupplierRepository
    {
        private readonly AppDbContext context;
        private readonly IMapper mapper;
        public SupplierRepository(AppDbContext context, IMapper mapper)
        {
            this.context = context;
            this.mapper = mapper;
        }

        public async Task<SupplierDto> AddSupplier(SupplierDto supplier)
        {
           var isCompanyExist = await context.Suppliers
                .AnyAsync(x => x.CompanyName == supplier.CompanyName);

            try
            {
                if (!isCompanyExist)
                {
                    var objectSupplier = mapper.Map<Supplier>(supplier);

                    objectSupplier.SupplierId = GenerateFormatKey();
                    //objectSupplier.CompanyName = supplier.CompanyName;
                    //objectSupplier.Address = supplier.Address;
                    //objectSupplier.ZipCode = supplier.ZipCode;
                    objectSupplier.CreatedAt = DateTime.Now;
                    objectSupplier.IsActive = true;

                    await context.Suppliers.AddAsync(objectSupplier);
                    await context.SaveChangesAsync();

                    return mapper.Map<SupplierDto>(objectSupplier);
                }
                return mapper.Map<SupplierDto>("");
            }

            catch(Exception ex)
            {
                return null;
            }
            
        }

        public async Task<List<SupplierListDto>> GetAllSupplier()
        {
            try
            {
                var data = await context.Suppliers
                    .Where(x => x.IsActive == true)
                    .OrderByDescending(x => x.Id)
                    .Select(x => new SupplierListDto
                    {
                        Id = x.Id,
                        SupplierId = x.SupplierId,
                        CompanyName = x.CompanyName,
                        Address = x.Address,
                        City = x.City,
                        Country = x.Country,
                        ZipCode = x.ZipCode
                    }).ToListAsync();

                return mapper.Map<List<SupplierListDto>>(data);
            }
            catch(Exception ex)
            {
                return new List<SupplierListDto>();
            }
        }

        public async Task<List<SupplierListDto>> SearchByCompanyName(string companyName)
        {
            try
            { 

                if(!String.IsNullOrEmpty(companyName))
                {
                      return await context.Suppliers
                    .Where(s => s.CompanyName.Contains(companyName) && s.IsActive == true)
                    .Select(x => new SupplierListDto
                    {
                        SupplierId = x.SupplierId,
                        CompanyName = x.CompanyName,
                        City = x.City,
                        Country = x.Country
                    }).ToListAsync();
                }

                return null;
            }

            catch(Exception ex)
            {
                return null;
            }
        }

        public async Task<ModelResponse> SetToInactiveSupplier(string supplierId)
        {
            var supplier = await context.Suppliers.FirstOrDefaultAsync(x => x.SupplierId == supplierId);

            try
            {
                if (supplier != null)
                {
                    supplier.IsActive = false;

                    await context.SaveChangesAsync();

                    return new ModelResponse
                    {
                        Success = true,
                        Message = "Supplier set to inactive",
                    };
                }

                return null;
            }

            catch(Exception ex)
            {
                return null;
            }
         

        }

        public async Task<SupplierUpdateDto> UpdateSupplier(string supplierId, SupplierUpdateDto data)
        {
            var supplier = await context.Suppliers
                .FirstOrDefaultAsync(x => x.SupplierId == supplierId);

            try
            {
                if (supplier != null)
                {
                    var updateData = mapper.Map(data, supplier);

                    updateData.UpdatedAt = DateTime.Now;

                    await context.SaveChangesAsync();

                    return mapper.Map<SupplierUpdateDto>(updateData);
                }

                return null;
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
                var getLastUK = context.Suppliers
                .OrderByDescending(x => x.Id)
                .Select(x => new Supplier
                {
                    SupplierId = x.SupplierId
                }).FirstOrDefault();

                string formatKey = "";

                if (getLastUK == null)
                    return formatKey = "SP_01";

                string getTwoDigits = getLastUK.SupplierId.ToString()
                        .Substring(getLastUK.SupplierId.Length - 2);

                int currentCount = int.Parse(getTwoDigits) + 1;

                return formatKey = $"SP_{currentCount.ToString("D2")}";
            }

            catch (Exception ex)
            {
                return $"Result: {ex.Message}";
            }
        }
    }
}
