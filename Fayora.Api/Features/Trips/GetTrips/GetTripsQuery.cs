using MediatR;

namespace Fayora.Api.Features.Trips.GetTrips;

public record GetTripsQuery(
    string? Category = null,
    string? SearchQuery = null,
    int PageNumber = 1,
    int PageSize = 10
) : IRequest<GetTripsResponse>;
