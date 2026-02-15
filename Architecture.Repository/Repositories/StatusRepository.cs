using Architecture.DB.Models;
using Microsoft.EntityFrameworkCore;

namespace Architecture.Repository.Repositories;

public class StatusRepository(DB.Context.ApplicationDBContext context) : Entities.Contracts.IStatusRepository
{
    private readonly DB.Context.ApplicationDBContext _context = context;
    public async Task<bool> DeleteStatusAsync(int id)
    {
        _context.Statuses.Remove(new Status { Id = id });
        return await _context.SaveChangesAsync() > 0;
    }

    public async Task<List<Status>> GetAllStatusesAsync()
    {
        List<Status> result = await this._context.Statuses.AsNoTracking().ToListAsync();
        return result;
    }

    public async Task<Status?> GetStatusByIdAsync(int id)
    {
        return await this._context.Statuses.AsNoTracking()
            .FirstOrDefaultAsync(c => c.Id == id);
    }

    public async Task<bool> SaveStatusAsync(Status status)
    {
        if (status.Name.Length > 100)
            throw new ArgumentException("Status name cannot exceed 100 characters.");
        if (status.Name.Length < 3)
            throw new ArgumentException("Status name must be at least 3 characters long.");
        if (_context.Statuses.Any(c => c.Name == status.Name && c.Id != status.Id))
            throw new ArgumentException("Status with the same name already exists.");

        var statusToUpdate = await _context.Statuses.FirstOrDefaultAsync(c => c.Id == status.Id);
        if (statusToUpdate is not null)
        {
            statusToUpdate.Name = status.Name;
        }else{
            _context.Statuses.Add(new Status(){
                Name = status.Name
            });
        }
        return await _context.SaveChangesAsync() > 0;
    }


}
