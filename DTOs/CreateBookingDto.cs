namespace CineReserve.api.DTOs
{
    public class CreateBookingDto
    {
        public int ShowtimeId { get; set; }

        public List<SeatSelectionDto> Seats { get; set; } = new();
    }
}
