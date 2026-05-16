namespace CineReserve.api.Models;


public class Booking
{
    public int Id { get; set; }

    public int UserId { get; set; }

    public User? User { get; set; }

    public int ShowtimeId { get; set; }

    public Showtime? Showtime { get; set; }

    public string BookingReference { get; set; } = string.Empty;

    public decimal TotalAmount { get; set; }

    public DateTime BookingDate { get; set; } = DateTime.UtcNow;

    public ICollection<TicketDetail>? TicketDetails { get; set; }
}
