using AutoMapper;
using InventorySystem.Model.Domain;
using InventorySystem.Model.DTOs;
using Microsoft.ReportingServices.ReportProcessing.ReportObjectModel;

namespace InventorySystem.Profiles
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<Category, CategoryDto>().ReverseMap();    
            CreateMap<Category, CategoryListDto>().ReverseMap();
            CreateMap<Category, CategoryUpdateDto>().ReverseMap();
            CreateMap<Supplier, SupplierListDto>().ReverseMap();
            CreateMap<Supplier, SupplierDto>().ReverseMap();
            CreateMap<Supplier, SupplierUpdateDto>().ReverseMap();
            CreateMap<Product, ProductDTO>().ReverseMap();
            CreateMap<Product, UpdateProductDTO>().ReverseMap();
            CreateMap<Customer, CreateCustomerDTO>().ReverseMap();
            CreateMap<Customer, ListCustomerDTO>().ReverseMap();   
            CreateMap<Customer, UpdateCustomer>().ReverseMap();
            CreateMap<Orders, OrderDTO>().ReverseMap();
            CreateMap<OrderDetails, OrderDetailDTO>().ReverseMap();
            CreateMap<OrderDetails, UpdateOrderDetailsDto>().ReverseMap();

            CreateMap<Users, UserDTO>()
            .ForMember(
                dest => dest.UserProfileDTO,
                opt => opt.MapFrom(src => src.UserProfile)
            )
            .ReverseMap();

            CreateMap<UserProfile, UserProfileDTO>().ReverseMap();
        }
    }
}
