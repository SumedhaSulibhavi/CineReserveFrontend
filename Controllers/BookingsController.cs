using System.Data;
using System.Security.Claims;
using CineReserve.api.Data;
using CineReserve.api.DTOs;
using CineReserve.api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CineReserve.api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BookingsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public BookingsController(ApplicationDbContext context)
    {
        _context = context;
    }

    [Authorize]
    [HttpPost]
    public async Task<IActionResult> CreateBooking(CreateBookingDto dto)
    {
        using var transaction =
            await _context.Database.BeginTransactionAsync(
                IsolationLevel.Serializable);

        try
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            var user = await _context.Users.FindAsync(userId);

            if (user == null)
            {
                return Unauthorized();
            }

            var showtime = await _context.Showtimes
                .FirstOrDefaultAsync(x => x.Id == dto.ShowtimeId);

            if (showtime == null)
            {
                return BadRequest("Showtime not found");
            }

            decimal totalAmount = 0;

            foreach (var seat in dto.Seats)
            {
                bool alreadyBooked =
                    await _context.TicketDetails.AnyAsync(x =>
                        x.ShowtimeId == dto.ShowtimeId &&
                        x.RowNumber == seat.RowNumber &&
                        x.SeatNumber == seat.SeatNumber);

                if (alreadyBooked)
                {
                    throw new Exception(
                        $"Seat {seat.RowNumber}-{seat.SeatNumber} already reserved"
                    );
                }

                decimal price = showtime.BasePrice;

                if (seat.RowNumber == "G" ||
                    seat.RowNumber == "H")
                {
                    price += 100;
                }

                totalAmount += price;
            }

            if (user.CreditBalance < totalAmount)
            {
                return BadRequest("Insufficient balance");
            }

            user.CreditBalance -= totalAmount;

            var booking = new Booking
            {
                UserId = userId,
                ShowtimeId = dto.ShowtimeId,
                BookingReference =
                    Guid.NewGuid().ToString().Substring(0, 8),
                TotalAmount = totalAmount
            };

            _context.Bookings.Add(booking);

            await _context.SaveChangesAsync();

            foreach (var seat in dto.Seats)
            {
                decimal price = showtime.BasePrice;

                if (seat.RowNumber == "G" ||
                    seat.RowNumber == "H")
                {
                    price += 100;
                }

                var ticket = new TicketDetail
                {
                    BookingId = booking.Id,
                    ShowtimeId = dto.ShowtimeId,
                    RowNumber = seat.RowNumber,
                    SeatNumber = seat.SeatNumber,
                    Price = price
                };

                _context.TicketDetails.Add(ticket);
            }

            await _context.SaveChangesAsync();

            await transaction.CommitAsync();

            return Ok(new
            {
                message = "Booking Successful",
                booking.BookingReference,
                booking.TotalAmount
            });
        }
        catch (Exception ex)
        {
            await transaction.RollbackAsync();

            return BadRequest(new
            {
                message = ex.Message
            });
        }
    }
}