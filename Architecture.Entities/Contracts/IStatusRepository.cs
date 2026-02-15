using Architecture.DB.Models;

namespace Architecture.Entities.Contracts;

public interface IStatusRepository
{
    public Task<List<Status>> GetAllStatusesAsync();
    public Task<Status?> GetStatusByIdAsync(int id);
    public Task<bool> SaveStatusAsync(Status status);
    public Task<bool> DeleteStatusAsync(int id);
}
