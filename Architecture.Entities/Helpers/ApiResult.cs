using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Architecture.Entities.Helpers
{

    public class ApiResult<T>
    {
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
        public T? Data { get; set; }
        public static ApiResult<T> SuccessResult(T? data, string message = "Success")
        => new() { Success = true, Data = data, Message = message };
        public static ApiResult<T> FailureResult(string message)
        => new() { Success = false, Message = message };

    }
}