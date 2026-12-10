
namespace Application.DTOs
{
    public class CreateUserDto
    {
        public string Username { get; set; }
        public string Email { get; set; }
        public Credential[] Credentials { get; set; }
        public bool Enabled { get; set; } = true;
    }

    public class Credential
    {
        public string Type { get; set; } = "password";
        public string Value { get; set; }
        public bool Temporary { get; set; } = false;
    }
}

