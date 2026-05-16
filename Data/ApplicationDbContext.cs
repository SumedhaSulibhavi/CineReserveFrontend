using CineReserve.api.Models;
using Microsoft.EntityFrameworkCore;
using System.Reflection.Emit;

namespace CineReserve.api.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users => Set<User>();

    public DbSet<Movie> Movies => Set<Movie>();

    public DbSet<Showtime> Showtimes => Set<Showtime>();

    public DbSet<Booking> Bookings => Set<Booking>();

    public DbSet<TicketDetail> TicketDetails => Set<TicketDetail>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<TicketDetail>()
            .HasIndex(t => new
            {
                t.ShowtimeId,
                t.RowNumber,
                t.SeatNumber
            })
            .IsUnique();

        modelBuilder.Entity<TicketDetail>()
            .HasOne(td => td.Showtime)
            .WithMany(s => s.TicketDetails)
            .HasForeignKey(td => td.ShowtimeId)
            .OnDelete(DeleteBehavior.NoAction);

        modelBuilder.Entity<TicketDetail>()
            .HasOne(td => td.Booking)
            .WithMany(b => b.TicketDetails)
            .HasForeignKey(td => td.BookingId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}