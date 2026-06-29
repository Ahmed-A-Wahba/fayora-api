using Fayora.Api.Domain;
using Fayora.Api.Infrastructure.Database;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace Fayora.Api.Features.Bookings.CreateBooking;

public class CreateBookingHandler : IRequestHandler<CreateBookingCommand, CreateBookingResponse>
{
    private readonly FayoraDbContext _context;

    public CreateBookingHandler(FayoraDbContext context)
    {
        _context = context;
    }

    public async Task<CreateBookingResponse> Handle(CreateBookingCommand request, CancellationToken cancellationToken)
    {
        var trip = await _context.Trips
            .FirstOrDefaultAsync(t => t.Id == request.TripId, cancellationToken);

        if (trip == null)
        {
            throw new ArgumentException($"Trip with ID {request.TripId} not found.");
        }

        // Calculate pricing EGP
        var accommodationPrice = trip.PriceEgp * request.Travelers;
        var serviceFee = Math.Round(accommodationPrice * 0.15m); // 15% service fee
        var totalPrice = accommodationPrice + serviceFee;

        var booking = new Booking
        {
            TripId = request.TripId,
            Date = request.Date,
            Travelers = request.Travelers,
            PhoneNumber = request.PhoneNumber,
            TotalPrice = totalPrice,
            Status = "Pending",
            CreatedAt = DateTime.UtcNow
        };

        await _context.Bookings.AddAsync(booking, cancellationToken);
        await _context.SaveChangesAsync(cancellationToken);

        return new CreateBookingResponse(booking.Id, booking.TotalPrice, booking.Status);
    }
}
