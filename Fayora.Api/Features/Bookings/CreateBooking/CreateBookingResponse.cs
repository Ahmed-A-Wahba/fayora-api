namespace Fayora.Api.Features.Bookings.CreateBooking;

public record CreateBookingResponse(
    Guid BookingId,
    decimal TotalPrice,
    string Status
);
