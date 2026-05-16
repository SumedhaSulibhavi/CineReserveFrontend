using CineReserve.api.Data;
using CineReserve.api.DTOs;
using CineReserve.api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CineReserve.api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ShowtimesController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public ShowtimesController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet("{movieId}")]
    public async Task<IActionResult> GetShowtimes(int movieId)
    {
        var showtimes = await _context.Showtimes
            .Where(x => x.MovieId == movieId)
            .ToListAsync();

        return Ok(showtimes);
    }

    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<IActionResult> AddShowtime(CreateShowtimeDto dto)
    {
        var showtime = new Showtime
        {
            MovieId = dto.MovieId,
            ShowDate = dto.ShowDate,
            ShowTime = dto.ShowTime,
            HallNumber = dto.HallNumber,
            BasePrice = dto.BasePrice
        };

        _context.Showtimes.Add(showtime);

        await _context.SaveChangesAsync();

        return Ok(showtime);
    }

    [HttpGet("seats/{showtimeId}")]
    public async Task<IActionResult> GetBookedSeats(int showtimeId)
    {
        var bookedSeats = await _context.TicketDetails
            .Where(x => x.ShowtimeId == showtimeId)
            .Select(x => new
            {
                x.RowNumber,
                x.SeatNumber
            })
            .ToListAsync();

        return Ok(bookedSeats);
    }
}
