using CineReserve.api.Models;

namespace CineReserve.api.Models;

public class Showtime

{
    public int Id { get; set; }

    public int MovieId { get; set; }

    public Movie? Movie { get; set; }

    public DateTime ShowDate { get; set; }

    public string ShowTime { get; set; } = string.Empty;

    public int HallNumber { get; set; }

    public decimal BasePrice { get; set; }

    public ICollection<TicketDetail>? TicketDetails { get; set; }
}