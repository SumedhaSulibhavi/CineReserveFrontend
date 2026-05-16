namespace CineReserve.api.Models;

public class Movie
{
    public int Id { get; set; }

    public string Title { get; set; } = string.Empty;

    public string Genre { get; set; } = string.Empty;

    public int Duration { get; set; }

    public string PosterUrl { get; set; } = string.Empty;

    public double Rating { get; set; }

    public ICollection<Showtime>? Showtimes { get; set; }
}