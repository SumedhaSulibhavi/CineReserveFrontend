namespace CineReserve.api.DTOs
{
    public class CreateShowtimeDto
    {
        
        public int MovieId { get; set; }

        public DateTime ShowDate { get; set; }

        public string ShowTime { get; set; } = string.Empty;

        public int HallNumber { get; set; }

        public decimal BasePrice { get; set; }
    }
}

