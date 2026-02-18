using AutoMapper;
using InventorySystem.Data;
using InventorySystem.Interface;
using InventorySystem.Model.Domain;
using InventorySystem.Model.DTOs;
using InventorySystem.Model.Response;
using Microsoft.EntityFrameworkCore;

namespace InventorySystem.Service
{
    public class CustomerRepository : ICustomerRepository
    {
        private readonly AppDbContext context;
        private readonly IMapper mapper;
        public CustomerRepository(AppDbContext context, IMapper mapper)
        {
            this.context= context;  
            this.mapper= mapper;    
        }

        public async Task<CreateCustomerDTO> CreateCustomer(CreateCustomerDTO data)
        {
            var isEmailExist = await context.Customers
                .FirstOrDefaultAsync(x => x.Email == data.Email);

            try
            {
                if (isEmailExist != null)
                    return null;

                var customer = mapper.Map<Customer>(data);
                customer.City = string.IsNullOrEmpty(data.City) ? null : data.City;
                customer.PhoneNumber = string.IsNullOrEmpty(data.Phonenumber) ? null : data.Phonenumber; 
                customer.Address = string.IsNullOrEmpty(data.Address) ? null : data.Address;
                customer.CreatedAt = DateTime.Now;
                customer.CustomerCode = GenerateKey();
                customer.FullName = $"{data.FirstName} {data.LastName}";
                customer.Status = true;

                await context.Customers.AddAsync(customer);
                await context.SaveChangesAsync();

                return mapper.Map<CreateCustomerDTO>(customer);
            }

            catch (Exception ex)
            {
                return null;
            }
           
        }

        public async Task<ModelResponse> DeactivateCustomer(string customercode)
        {
            var customer = await context.Customers
                .Where(x => x.CustomerCode == customercode)
                .FirstOrDefaultAsync();

            try
            {
                if (customer == null)
                    return new ModelResponse { Message = "No Customer Code Exist", Success = false };

                customer.Status = false;

                await context.SaveChangesAsync();
                return new ModelResponse { Message = "Successfully Deactivated", Success = true };
            }

            catch(Exception ex)
            {
                return new ModelResponse { Message = ex.Message, Success = false };
            }
           
        }

        public async Task<List<ListCustomerDTO>?> FetchAllCustomer()
        {
            var customer = await context.Customers.Where(x => x.Status == true)
               .Select(c => new ListCustomerDTO
               {
                   CustomerID = c.CustomerID,
                   CustomerCode = c.CustomerCode,
                   FirstName = c.FirstName,
                   LastName = c.LastName,
                   FullName = c.FullName,
                   Email = c.Email,
                   PhoneNumber = c.PhoneNumber,
                   Address = c.Address,
                   City = c.City,
                   Status = c.Status
               }).ToListAsync();

            return customer;
        }

        public async Task<List<ListCustomerDTO>> SearchCustomer(string? customerCode, string? firstName, string? lastName, string ? email)
        {
            var query = context.Customers.AsQueryable();

            try
            {
                if (!string.IsNullOrWhiteSpace(customerCode))
                    query = query.Where(x => x.CustomerCode != null && x.CustomerCode.ToLower().Contains(customerCode.ToLower()));

                if (!string.IsNullOrWhiteSpace(firstName))
                    query = query.Where(x => x.FirstName != null && x.FirstName.ToLower().Contains(firstName.ToLower()));

                if (!string.IsNullOrWhiteSpace(lastName))
                    query = query.Where(x => x.LastName != null && x.LastName.ToLower().Contains(lastName.ToLower()));

                if (!string.IsNullOrWhiteSpace(email))
                    query = query.Where(x => x.Email != null && x.Email.ToLower().Contains(email.ToLower()));


                var result = query
                    .Select(x => new ListCustomerDTO
                    {
                        CustomerCode = x.CustomerCode,
                        FirstName = x.FirstName,
                        LastName = x.LastName,
                        FullName = x.FullName,
                        Email = x.Email,
                        PhoneNumber = x.PhoneNumber,
                        Address = x.Address,
                        City = x.City,
                        Status = x.Status
                    });

                return await result.ToListAsync();
            }

            catch(Exception ex)
            {
                return null;
            }

        }

        public async Task<List<ListCustomerDTO>> SearchCustomerByCustomerID(int customerID)
        {
           try
           {
                var customerList = await context.Customers.Where(x => x.CustomerID == customerID)
                    .Select(x => new ListCustomerDTO
                    {
                        CustomerID = x.CustomerID,
                        CustomerCode = x.CustomerCode,
                        FirstName = x.FirstName,
                        LastName = x.LastName,
                        FullName = x.FullName,
                        Email = x.Email,
                        PhoneNumber = x.PhoneNumber,
                        Address = x.Address,
                        City = x.City,
                        Status = x.Status
                    }).ToListAsync();

                return customerList;
           }

           catch (Exception ex)
           {
                return new List<ListCustomerDTO>();
           }
        }

        public async Task<UpdateCustomer> UpdateCustomer(string customerCode, UpdateCustomer data)
        {
            var customer = await context.Customers.FirstOrDefaultAsync(x => x.CustomerCode == customerCode);
            try
            {
                if (customer != null)
                {
                    mapper.Map(data, customer);

                    customer.FullName = $"{data.FirstName} {data.LastName}";
                    customer.UpdatedAt = DateTime.Now;

                    await context.SaveChangesAsync();
                    return mapper.Map<UpdateCustomer>(customer);
                }

                return null;
            }
            catch(Exception ex)
            {
                return null;
            }
        }

        private string GenerateKey()
        {

            try
            {
                var getLastUK = context.Customers
                .OrderByDescending(x => x.CustomerID)
                .Select(x => new Customer
                {
                    CustomerCode = x.CustomerCode
                }).FirstOrDefault();

                string formatKey = "";

                if (getLastUK == null)
                    return formatKey = "CTR_01";

                string getTwoDigits = getLastUK.CustomerCode.ToString()
                        .Substring(getLastUK.CustomerCode.Length - 2);

                int currentCount = int.Parse(getTwoDigits) + 1;

                return formatKey = $"CTR_{currentCount.ToString("D2")}";
            }

            catch (Exception ex)
            {
                return $"Result: {ex.Message}";
            }
        }

    }
}
