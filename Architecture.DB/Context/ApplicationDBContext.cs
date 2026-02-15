using Microsoft.EntityFrameworkCore;
using Architecture.DB.Models;

namespace Architecture.DB.Context
{
    public class ApplicationDBContext(DbContextOptions<ApplicationDBContext> options) : DbContext(options)
    {
        public DbSet<Building> Buildings { get; set; }
        public DbSet<BuildingDetails> BuildingDetails { get; set; }
        public DbSet<Status> Statuses { get; set; }
        public DbSet<Category> Categories { get; set; }
        public DbSet<Social> Socials { get; set; }
        public DbSet<OfficeLocation> OfficeLocations { get; set; }
        public DbSet<Partner> Partners { get; set; }
        public DbSet<Service> Services { get; set; }
        public DbSet<Furniture> Furnitures { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Building>(entity =>
            {
                entity.HasKey(b => b.Id);
                entity.Property(d => d.Id).ValueGeneratedOnAdd();
                entity.Property(b => b.Name).IsRequired().HasMaxLength(300);
                entity.Property(b => b.Location).HasMaxLength(300);
                entity.Property(b => b.Icon).HasMaxLength(2000);
                entity.Property(b => b.Client).HasMaxLength(500);
                entity.Property(b => b.ThumbUrl).HasMaxLength(2000);
                entity.HasMany(b => b.Categories).WithMany(c => c.Buildings);
                entity.HasMany(b => b.Details).WithOne(d => d.Building).HasForeignKey(d => d.BuildingId);
                entity.HasOne(b => b.Status).WithMany(s => s.Buildings).HasForeignKey(b => b.StatusId);
            });
            modelBuilder.Entity<Category>(entity =>
            {
                entity.HasKey(c => c.Id);
                entity.Property(d => d.Id).ValueGeneratedOnAdd();
                entity.Property(c => c.Name).IsRequired().HasMaxLength(1000);
                entity.Property(c => c.ViewOrder).IsRequired().HasDefaultValue(0);
                entity.Property(c => c.IsActive).IsRequired().HasDefaultValue(true);
                entity.HasMany(c => c.Buildings)
                    .WithMany(b => b.Categories)
                    .UsingEntity(j => j.ToTable("BuildingCategory")
                        .HasOne(typeof(Building))
                        .WithMany()
                        .OnDelete(DeleteBehavior.NoAction));
            });
            modelBuilder.Entity<BuildingDetails>(entity =>
            {
                entity.HasKey(d => d.Id);
                entity.Property(d => d.Id).ValueGeneratedOnAdd();
                entity.Property(d => d.Text).HasMaxLength(5000);
                entity.Property(d => d.Url).HasMaxLength(2000);
                entity.Property(d => d.ViewOrder).IsRequired().HasDefaultValue(0);
                entity.Property(d => d.IsActive).IsRequired().HasDefaultValue(true);
                entity.Property(d => d.TypeId).IsRequired().HasDefaultValue(1);
                entity.HasOne(d => d.Building).WithMany(b => b.Details).HasForeignKey(d => d.BuildingId);
            });
            modelBuilder.Entity<Status>(entity =>
            {
                entity.HasKey(s => s.Id);
                entity.Property(s => s.Id).ValueGeneratedOnAdd();
                entity.Property(s => s.Name).IsRequired().HasMaxLength(100);
                entity.HasMany(s => s.Buildings).WithOne(b => b.Status).HasForeignKey(b => b.StatusId).OnDelete(DeleteBehavior.NoAction);
            });

            modelBuilder.Entity<Social>(entity =>
            {
                entity.HasKey(s => s.Id);
                entity.Property(s => s.Id).ValueGeneratedOnAdd();
                entity.Property(s => s.Address).IsRequired().HasMaxLength(5000);
                entity.Property(s => s.TypeId).IsRequired();
            });

            modelBuilder.Entity<OfficeLocation>(entity =>
            {
                entity.HasKey(s => s.Id);
                entity.Property(s => s.Id).ValueGeneratedOnAdd();
                entity.Property(s => s.Latitude).IsRequired();
                entity.Property(s => s.Longitude).IsRequired();
                entity.Property(s => s.Name).IsRequired().HasMaxLength(500);
                entity.Property(s => s.Description).IsRequired().HasMaxLength(1000);
            });

            modelBuilder.Entity<Partner>(entity =>
            {
                entity.HasKey(p => p.Id);
                entity.Property(p => p.Id).ValueGeneratedOnAdd();
                entity.Property(p => p.Name).IsRequired().HasMaxLength(500);
                entity.Property(p => p.PhotoUrl).HasMaxLength(2000);
                entity.Property(p => p.Description).HasMaxLength(4000);
                entity.Property(p => p.WebsiteUrl).HasMaxLength(2000);
                entity.Property(p => p.Social).HasMaxLength(2000);
                entity.Property(p => p.ViewOrder).IsRequired();                
            });

            modelBuilder.Entity<Service>(entity =>
            {
                entity.HasKey(p => p.Id);
                entity.Property(p => p.Id).ValueGeneratedOnAdd();
                entity.Property(p => p.Name).IsRequired().HasMaxLength(500);
                entity.Property(p => p.PhotoUrl).HasMaxLength(2000);
                entity.Property(p => p.Description).HasMaxLength(4000);
                entity.Property(p => p.ViewOrder).IsRequired();                
            });

            modelBuilder.Entity<Furniture>(entity =>
            {
                entity.HasKey(f => f.Id);
                entity.Property(f => f.Id).ValueGeneratedOnAdd();
                entity.Property(f => f.Content).IsRequired().HasMaxLength(5000);
                entity.Property(f => f.ViewOrder).IsRequired();
            });
        }
    }
}