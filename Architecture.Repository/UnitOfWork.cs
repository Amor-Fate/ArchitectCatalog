using Architecture.Entities.Contracts;
using Architecture.Repository.Repositories;

namespace Architecture.Repository;

public class UnitOfWork(Architecture.DB.Context.ApplicationDBContext context) : IUnitOfWork
{
    private Architecture.DB.Context.ApplicationDBContext _context { get; set; } = context ?? throw new ArgumentNullException(nameof(context));

    private ICategoryRepository? _categoryRepository;
    public ICategoryRepository CategoryRepository
    {
        get
        {
            _categoryRepository ??= new CategoryRepository(_context);
            return _categoryRepository;
        }
    }

    private IBuildingRepository? _buildingRepository;
    public IBuildingRepository BuildingRepository
    {
        get
        {
            _buildingRepository ??= new BuildingRepository(_context);
            return _buildingRepository;
        }
    }

    private IStatusRepository? _statusRepository;
    public IStatusRepository StatusRepository
    {
        get
        {
            _statusRepository ??= new StatusRepository(_context);
            return _statusRepository;
        }
    }

    private IMiscRepository? _miscRepository;
    public IMiscRepository MiscRepository
    {
        get
        {
            _miscRepository ??= new MiscRepository(_context);
            return _miscRepository;
        }
    }        
    
    private IOfficeLocationRepository? _officeLocationRepository;
    public IOfficeLocationRepository OfficeLocationRepository
    {
        get
        {
            _officeLocationRepository ??= new OfficeLocationRepository(_context);
            return _officeLocationRepository;
        }
    }
    
}
