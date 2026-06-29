using Fayora.Api.Features.Trips.Shared;

namespace Fayora.Api.Features.Trips.GetTrips;

public record GetTripsResponse(
    List<TripDto> Items,
    int PageNumber,
    int PageSize,
    int TotalCount
);
