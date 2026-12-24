using System;
using System.Collections.Generic;
using System.Net;
using System.Text;

namespace Domain.Errors
{
    public class InternalServerError : Error
    {
        public InternalServerError(string errorMessage) : base(errorMessage, HttpStatusCode.InternalServerError)
        { }
    }
}
