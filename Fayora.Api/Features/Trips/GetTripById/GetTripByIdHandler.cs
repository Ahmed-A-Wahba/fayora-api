using System.Text.Json;
using Fayora.Api.Features.Trips.Shared;
using Fayora.Api.Infrastructure.Database;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace Fayora.Api.Features.Trips.GetTripById;

public class GetTripByIdHandler : IRequestHandler<GetTripByIdQuery, TripDto?>
{
    private readonly FayoraDbContext _context;

    public GetTripByIdHandler(FayoraDbContext context)
    {
        _context = context;
    }

    public async Task<TripDto?> Handle(GetTripByIdQuery request, CancellationToken cancellationToken)
    {
        var trip = await _context.Trips
            .FirstOrDefaultAsync(t => t.Id == request.Id, cancellationToken);

        if (trip == null) return null;

        return new TripDto
        {
            Id = trip.Id,
            Title = trip.Title,
            Location = trip.Location,
            Duration = trip.Duration,
            PriceEgp = trip.PriceEgp,
            PriceUsd = trip.PriceUsd,
            Category = trip.Category,
            CardImage = trip.CardImage,
            FavImage = trip.FavImage,
            Tag = trip.Tag,
            TagColor = trip.TagColor,
            OrganizerName = trip.OrganizerName,
            OrganizerAvatar = trip.OrganizerAvatar,
            OrganizerBadge = trip.OrganizerBadge,
            Description = trip.Description,
            ReviewsCount = trip.ReviewsCount,
            Rating = trip.Rating,
            Features = string.IsNullOrEmpty(trip.FeaturesJson)
                ? new List<string>()
                : JsonSerializer.Deserialize<List<string>>(trip.FeaturesJson) ?? new List<string>()
        };
    }
}
