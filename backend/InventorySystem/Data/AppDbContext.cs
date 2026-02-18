using InventorySystem.Model.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace InventorySystem.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> dbContextOptions) : base(dbContextOptions)
        {
                
        }

        public DbSet<Category> Categories { get; set; }
        public DbSet<Supplier> Suppliers { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<Customer> Customers { get; set; }  
        public DbSet<Orders> Orders { get; set; }
        public DbSet<OrderDetails> OrderDetails { get; set; }
        public DbSet<Users> Users { get; set; }
        public DbSet<UserProfile> UserProfile { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // One Category to One Product
            modelBuilder.Entity<Category>()
                .HasMany(e => e.Product)
                .WithOne(e => e.Category)
                .HasForeignKey(e => e.CategoryId)
                .IsRequired();

            // One Supplier to Many Product
            modelBuilder.Entity<Supplier>()
                .HasMany(e => e.Products)
                .WithOne(e => e.Supplier)
                .HasForeignKey(e => e.SupplierId)
                .IsRequired();

            // One Order to Many OrderDetail
             modelBuilder.Entity<Orders>()
            .HasMany(e => e.OrderDetails)
            .WithOne(e => e.Orders)
            .HasForeignKey(e => e.OrderID)
            .IsRequired();

            // One Customer to Many Orders
            modelBuilder.Entity<Customer>()
           .HasMany(e => e.Orders)
           .WithOne(e => e.Customers)
           .HasForeignKey(e => e.CustomerID)
           .IsRequired();

            // One Products to Many OrderDetails
            modelBuilder.Entity<Product>()
           .HasMany(e => e.OrderDetails)
           .WithOne(e => e.Products)
           .HasForeignKey(e => e.ProductID)
           .IsRequired();

            modelBuilder.Entity<OrderDetails>()
                .HasKey(x => x.OrderDetailID);

            // One to one relationship
            modelBuilder.Entity<Users>()
            .HasOne(e => e.UserProfile)
            .WithOne(e => e.Users)
            .HasForeignKey<UserProfile>(e => e.UserId)
            .IsRequired();

        }
    }
}
