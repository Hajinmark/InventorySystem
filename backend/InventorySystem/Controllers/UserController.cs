using InventorySystem.Interface;
using InventorySystem.Model.DTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InventorySystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly IUserRepository service;
        public UserController(IUserRepository service)
        {
            this.service = service;
        }

        [HttpPost("UserRegistration")]
        public async Task<IActionResult> UserRegistration(UserDTO data)
        {
            var userService = await service.UserRegistration(data);

            try
            {
                if (userService != null)
                    return Ok(userService);

                return Conflict(userService);
            }

            catch(Exception ex)
            {
                return BadRequest(ex.Message);  
            }
        }

        [HttpPost("Login")]
        public async Task<IActionResult> UserLogin(LoginRequestDTO data)
        {
            var result = await service.UserLogin(data);    
            
            try
            {
                if(result.Success)
                    return Ok(result);

                if (result.Message.Contains("Invalid"))
                    return NotFound(result.Message);

                return Unauthorized(result.Message);

            }
            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("FetchUserList")]
        public async Task<IActionResult> FetchUserList()
        {
            var user = await service.FetchListOfUsers();
            try
            {
                if (user != null)
                    return Ok(user);

                return NotFound();

            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut("UpdateUserDetails")]
        public async Task<IActionResult> UpdateUserDetails(UserUpdateDTO data, string username)
        {
            var user = await service.UpdateUserDetails(data, username);
            try
            {
                if (user != null)
                    return Ok(user);

                return NotFound();

            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("FilterUserDetails")]
        public async Task<IActionResult> FilterUserDetails(string? username, string? firstName, string? lastName, string? email)
        {
            var result = await service.FilterUserDetails(username, firstName, lastName, email);
            try
            {
                if (result != null)
                    return Ok(result);

                return NotFound();

            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("FetchUserDetails")]
        public async Task<IActionResult> FetchUserDetails(string username)
        {
            var result = await service.FetchUserDetails(username);

            try
            {
                if(result != null)
                    return Ok(result);

                return NoContent();
            }
            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut("ResetPassword")]
        public async Task<IActionResult> ResetPassword(UpdatePasswordDTO data)
        {

            var result = await service.ResetPassword(data);

            try
            {
                if (result.Equals("Updated"))
                    return Ok(result);

                if (result.Contains("Failed"))
                    return UnprocessableEntity(result);

                if (result.Contains("existing"))
                    return NotFound(result);

                return BadRequest();
            }
            catch(Exception ex)
            {
                return StatusCode(500,ex.Message);
            }
        }

        [HttpPut("UpdateUserProfile")]
        public async Task<IActionResult> UpdateUserProfile(UserProfileDTO data, string username)
        {
            var user = await service.UpdateUserProfile(data, username);
            try
            {
                if (user != null)
                    return Ok(user);

                return NotFound();

            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

    }
}
