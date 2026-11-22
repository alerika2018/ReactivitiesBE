
using Microsoft.EntityFrameworkCore;
using Domain;
namespace Persistence
{
    public class AppDbContext : DbContext
    {
       public DbSet<Activity> Activities { get; set; }
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }
    }
}
