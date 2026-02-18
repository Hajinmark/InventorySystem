using AutoMapper;
using BCrypt.Net;
using InventorySystem.Data;
using InventorySystem.Interface;
using InventorySystem.Model.Domain;
using InventorySystem.Model.DTOs;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.ReportingServices.ReportProcessing.ReportObjectModel;
using Org.BouncyCastle.Crypto.Generators;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using System.Text.Json;

namespace InventorySystem.Service
{
    public class UserRepository : IUserRepository
    {
        private readonly AppDbContext context;
        private readonly IMapper mapper;
        private readonly IConfiguration configuration;
        public UserRepository(AppDbContext context, IMapper mapper, IConfiguration configuration)
        {
            this.context = context;
            this.mapper = mapper;
            this.configuration = configuration;
        }

        private string GenerateToken(Users user)
        {
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(configuration["Jwt:Key"]));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var claims = new[]
            {
                new Claim(JwtRegisteredClaimNames.Sub, user.Username),
                new Claim("id", user.UserId.ToString())
            };

            var token = new JwtSecurityToken(
            claims: claims,
            expires: DateTime.Now.AddMinutes(30),
            signingCredentials: creds);

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        public async Task<LoginResponseDTO> UserLogin(LoginRequestDTO data)
        {
            string message = "";
            var generatedToken = "";
            bool success = false;

            var query =  context.Users.AsQueryable();
            var user = await query.FirstOrDefaultAsync(x => x.Username == data.Username);

            if (user == null || !BCrypt.Net.BCrypt.Verify(data.Password, user.PasswordHash))
                message = "Invalid usename or password";

            else if (user != null && !user.IsActive)
                message = "User does not activated. Please contact the administrator.";

            else
            {
                generatedToken = GenerateToken(user);
                message = "Successfully Login";
                success = true;
            }
               
            return new LoginResponseDTO()
            {
                Token = generatedToken ?? null,
                Username = user?.Username ?? null,
                Message = message,
                Success = success
            };
        }

        public async Task<UserDTO> UserRegistration(UserDTO data)
        {
            try
            {
                var isUserExist = await context.Users
                .AnyAsync(x => x.Username == data.Username || x.Email == data.Email);

                var user = mapper.Map<Users>(data);
                /*var userProfile = mapper.Map<UserProfile>(data.UserProfileDTO);
                user.UserProfile = userProfile;*/

                if (isUserExist)
                    throw new Exception("Username or Email already exist");

                if (data.PasswordHash.Length < 8)
                    throw new Exception("Password length must have a minimum of 8 characters");

                user.IsActive = true;
                user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(data.PasswordHash);
                user.CreatedAt = DateTime.Now;
                user.UpdatedAt = DateTime.Now;

                context.Users.Add(user);
                await context.SaveChangesAsync();

                /*var userWithProfile = await context.Users
                    .Include(u => u.UserProfile)
                    .FirstOrDefaultAsync(u => u.UserId == user.UserId);*/

                return mapper.Map<UserDTO>(user);
            }
            catch(Exception ex)
            {
                return null;
            }
            
        }

        public async Task<List<UserDetailsDTO>> FetchListOfUsers()
        {
            var users = from user in context.Users
                        join profile in context.UserProfile
                        on user.UserId equals profile.UserId
                        orderby user.CreatedAt descending
                        select new UserDetailsDTO
                        {
                            Username = user.Username,
                            Email = user.Email,
                            FirstName = profile.FirstName,
                            MiddleName = profile.MiddleName,
                            LastName = profile.LastName,
                            BirthDate = profile.BirthDate,
                            Gender = profile.Gender,
                            ContactNumber = profile.ContactNumber,
                            Address = profile.Address,
                            Status = user.IsActive
                        };

            return await users
                .ToListAsync();
        }

        public async Task<UserUpdateDTO> UpdateUserDetails(UserUpdateDTO data,string username)
        {
            var user = await context.Users
                .Include(x => x.UserProfile)
                .FirstOrDefaultAsync(x => x .Username == username);

            if (user == null)
                throw new Exception("No Username Exist");

            user.Username = data.Username;
            user.Email = data.Email;
            user.IsActive = data.IsActive;  
            user.UserProfile.FirstName = data.UserProfileDTO.FirstName;
            user.UserProfile.MiddleName = data.UserProfileDTO.MiddleName;
            user.UserProfile.LastName = data.UserProfileDTO.LastName;
            user.UserProfile.BirthDate = data.UserProfileDTO.BirthDate;
            user.UserProfile.Gender = data.UserProfileDTO.Gender;
            user.UserProfile.ContactNumber = data.UserProfileDTO.ContactNumber;
            user.UserProfile.Address = data.UserProfileDTO.Address;

            await context.SaveChangesAsync();

            return new UserUpdateDTO()
            {
                Username = data.Username,
                Email = data.Email,

                UserProfileDTO = new UserProfileDTO
                {
                    FirstName = data.UserProfileDTO.FirstName,
                    MiddleName = data.UserProfileDTO.MiddleName,
                    LastName = data.UserProfileDTO.LastName,
                    BirthDate = data.UserProfileDTO.BirthDate,
                    Gender = data.UserProfileDTO.Gender,
                    ContactNumber = data.UserProfileDTO.ContactNumber,
                    Address = data.UserProfileDTO.Address,
                }
            };


        }

        public async Task<List<UserDetailsDTO>> FilterUserDetails(string? username, string? firstName, string? lastName, string? email)
        {
            var query = context.Users
                .Include(x => x.UserProfile)
                .AsQueryable();

            if (!string.IsNullOrWhiteSpace(username))
                query = query.Where(x => x.Username.Contains(username));

            if (!string.IsNullOrWhiteSpace(firstName)) 
                query = query.Where(x => x.UserProfile.FirstName.Contains(firstName));

            if (!string.IsNullOrWhiteSpace(lastName))
                query = query.Where(x => x.UserProfile.LastName.Contains(lastName));

            if (!string.IsNullOrWhiteSpace(email))
                query = query.Where(x => x.Email.Contains(email));


            var result = query.Select(x => new UserDetailsDTO
            {
                Username = x.Username,
                Email = x.Email,
                FirstName = x.UserProfile.FirstName,
                MiddleName = x.UserProfile.MiddleName,
                LastName = x.UserProfile.LastName,
                BirthDate = x.UserProfile.BirthDate,
                Gender = x.UserProfile.Gender,
                ContactNumber = x.UserProfile.ContactNumber,
                Address = x.UserProfile.Address,
                Status = x.IsActive,
                CreatedAt = x.CreatedAt
            }).OrderByDescending(x => x.CreatedAt);

            return await result.ToListAsync();

        }

        public async Task<List<UserDetailsDTO>> FetchUserDetails(string username)
        {
            var data = context.Users
                .Include(u => u.UserProfile);

            var details = data
                .Where(x => x.Username == username)
                .Select(x => new UserDetailsDTO()
            {
                    Username = x.Username,
                    Email = x.Email,
                    FirstName = x.UserProfile.FirstName,
                    MiddleName = x.UserProfile.MiddleName,
                    LastName = x.UserProfile.LastName,
                    BirthDate = x.UserProfile.BirthDate,
                    Gender = x.UserProfile.Gender,
                    ContactNumber = x.UserProfile.ContactNumber,
                    Address = x.UserProfile.Address,
                    Status = x.IsActive,
                    CreatedAt = x.CreatedAt
              });


            return await details.ToListAsync();
        }

        public async Task<string> ResetPassword(UpdatePasswordDTO data)
        {
            var user = await context.Users
                .FirstOrDefaultAsync(x => x.Username == data.username);

            string message = string.Empty;
            
            try
            {
                if (user != null)
                {
                    user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(data.password);

                    var result = await context.SaveChangesAsync();

                    if (result > 0)
                        return message = "Updated";

                    else
                        return message = "Failed to update";
                }

                return message = "No existing user";
            }

            catch(Exception ex)
            {
                return message = ex.Message;
            }
            
        }

        public async Task<UserProfileDTO> UpdateUserProfile(UserProfileDTO data, string username)
        {
            var user = await context.Users
                 .Include(x => x.UserProfile)
                 .FirstOrDefaultAsync(x => x.Username == username);

            if (user == null)
                throw new Exception("No Username Exist");

            user.UserProfile.FirstName = data.FirstName;
            user.UserProfile.MiddleName = data.MiddleName;
            user.UserProfile.LastName = data.LastName;
            user.UserProfile.BirthDate = data.BirthDate;
            user.UserProfile.Gender = data.Gender;
            user.UserProfile.ContactNumber = data.ContactNumber;
            user.UserProfile.Address = data.Address;

            await context.SaveChangesAsync();

            return new UserProfileDTO()
            {
                FirstName = data.FirstName,
                MiddleName = data.MiddleName,
                LastName = data.LastName,
                BirthDate = data.BirthDate,
                Gender = data.Gender,
                ContactNumber = data.ContactNumber,
                Address = data.Address,
            };


        }
    }
}
