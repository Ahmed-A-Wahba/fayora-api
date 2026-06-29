using System.Text.Json;
using Fayora.Api.Features.Trips.Shared;
using Fayora.Api.Infrastructure.Database;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace Fayora.Api.Features.Trips.GetTrips;

public class GetTripsHandler : IRequestHandler<GetTripsQuery, GetTripsResponse>
{
    private readonly FayoraDbContext _context;

    public GetTripsHandler(FayoraDbContext context)
    {
        _context = context;
    }

    public async Task<GetTripsResponse> Handle(GetTripsQuery request, CancellationToken cancellationToken)
    {
        var query = _context.Trips.AsQueryable();

        if (!string.IsNullOrEmpty(request.Category) && request.Category != "all")
        {
            query = query.Where(t => t.Category == request.Category);
        }

        if (!string.IsNullOrEmpty(request.SearchQuery))
        {
            var search = request.SearchQuery.Trim();
            query = query.Where(t => t.Title.Contains(search) || t.Location.Contains(search));
        }

        var totalCount = await query.CountAsync(cancellationToken);

        // Shuffles records using Guid.NewGuid() (which translates to NEWID() in SQL Server)
        var trips = await query
            .OrderBy(t => Guid.NewGuid())
            .Skip((request.PageNumber - 1) * request.PageSize)
            .Take(request.PageSize)
            .ToListAsync(cancellationToken);

        var dtos = trips.Select(t => new TripDto
        {
            Id = t.Id,
            Title = t.Title,
            Location = t.Location,
            Duration = t.Duration,
            PriceEgp = t.PriceEgp,
            PriceUsd = t.PriceUsd,
            Category = t.Category,
            CardImage = t.CardImage,
            FavImage = t.FavImage,
            Tag = t.Tag,
            TagColor = t.TagColor,
            OrganizerName = t.OrganizerName,
            OrganizerAvatar = t.OrganizerAvatar,
            OrganizerBadge = t.OrganizerBadge,
            Description = t.Description,
            ReviewsCount = t.ReviewsCount,
            Rating = t.Rating,
            Features = string.IsNullOrEmpty(t.FeaturesJson) 
                ? new List<string>() 
                : JsonSerializer.Deserialize<List<string>>(t.FeaturesJson) ?? new List<string>()
        }).ToList();

        return new GetTripsResponse(dtos, request.PageNumber, request.PageSize, totalCount);
    }
}
