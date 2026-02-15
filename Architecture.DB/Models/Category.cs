namespace Architecture.DB.Models;

public class Category
{
    public int Id {get;set;}
    public string Name {get;set;}
    public int ViewOrder {get;set;}
    public int Type {get;set;}
    public bool IsActive {get;set;}
    public virtual ICollection<Building> Buildings { get; set; } = [];
}
