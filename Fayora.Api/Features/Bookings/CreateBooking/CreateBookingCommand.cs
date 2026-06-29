using MediatR;

namespace Fayora.Api.Features.Bookings.CreateBooking;

public record CreateBookingCommand(
    string TripId,
    string Date,
    int Travelers,
    string PhoneNumber
) : IRequest<CreateBookingResponse>;
