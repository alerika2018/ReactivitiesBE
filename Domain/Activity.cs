using System;
using System.Collections.Generic;
using System.Text;

namespace Domain
{
    public class Activity
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public string Title { get; set; }
        public DateTime Date { get; set; }
        public string Description { get; set; }
        public string Category { get; set; }
        public bool IsCancelled { get; set; }

        //location
        public string City { get; set; }
        public string Venue { get; set; }
        public double Latitute { get; set; }
        public double Longitude { get; set; }
    }
}
