using System;
using System.Collections.Generic;
using System.Net;
using System.Text;

namespace Domain.Errors;

public class BadRequestError : Error
{
    public BadRequestError(string message) : base(message, HttpStatusCode.BadRequest)
    {}
}