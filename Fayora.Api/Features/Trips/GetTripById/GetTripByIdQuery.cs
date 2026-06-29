using MediatR;
using Fayora.Api.Features.Trips.Shared;

namespace Fayora.Api.Features.Trips.GetTripById;

public record GetTripByIdQuery(string Id) : IRequest<TripDto?>;
