using CineReserve.api.Models;

namespace CineReserve.api.Models
{
    public class TicketDetail
    {
        public int Id { get; set; }

        public int BookingId { get; set; }

        public Booking? Booking { get; set; }

        public int ShowtimeId { get; set; }

        public Showtime? Showtime { get; set; }

        public string RowNumber { get; set; } = string.Empty;

        public int SeatNumber { get; set; }

        public decimal Price { get; set; }
    }
}
