namespace Architecture.Entities.Contracts;

public interface IUnitOfWork
{
    ICategoryRepository CategoryRepository { get; }
    IBuildingRepository BuildingRepository { get; }
    IStatusRepository StatusRepository { get; }
    IMiscRepository MiscRepository { get; }
    IOfficeLocationRepository OfficeLocationRepository { get; }
}
