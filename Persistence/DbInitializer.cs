using Domain;

namespace Persistence
{
    public class DbInitializer
    {
        public static async Task SeedData(AppDbContext context)
        {
            if (!context.Activities.Any())
            {
                var activities = new List<Activity>
                {
                    new Activity
                    {
                        Title = "Past Activity 1",
                        Date = DateTime.Now.AddMonths(-2),
                        Description = "Activity 2 months ago",
                        Category = "drinks",
                        City = "London",
                        Venue = "Pub",
                        Latitute = 51.5074,
                        Longitude = -0.1278
                    },
                    new Activity
                    {
                        Title = "Past Activity 2",
                        Date = DateTime.Now.AddMonths(-1),
                        Description = "Activity 1 month ago",
                        Category = "culture",
                        City = "Paris",
                        Venue = "Louvre Museum",
                        Latitute = 48.8566,
                        Longitude = 2.3522
                    },
                    new Domain.Activity
                    {
                        Title = "Future Activity 1",
                        Date = DateTime.Now.AddMonths(1),
                        Description = "Activity in 1 month",
                        Category = "music",
                        City = "New York",
                        Venue = "Madison Square Garden",
                        Latitute = 40.7128,
                        Longitude = -74.0060
                    },
                    new Activity
                    {
                        Title = "Future Activity 2",
                        Date = DateTime.Now.AddMonths(2),
                        Description = "Activity in 2 months",
                        Category = "travel",
                        City = "Tokyo",
                        Venue = "Shibuya Crossing",
                        Latitute = 35.6895,
                        Longitude = 139.6917
                    }
                };
                await context.Activities.AddRangeAsync(activities);
                await context.SaveChangesAsync();
            }
        }
    }
}
