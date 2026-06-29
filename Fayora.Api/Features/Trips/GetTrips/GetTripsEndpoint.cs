using Fayora.Api.Common.Endpoints;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Routing;

namespace Fayora.Api.Features.Trips.GetTrips;

public class GetTripsEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapGet("/api/trips", async (
            [FromQuery] string? category,
            [FromQuery] string? searchQuery,
            [FromQuery] int? pageNumber,
            [FromQuery] int? pageSize,
            ISender sender,
            CancellationToken cancellationToken) =>
        {
            var query = new GetTripsQuery(
                category,
                searchQuery,
                pageNumber ?? 1,
                pageSize ?? 10
            );

            var result = await sender.Send(query, cancellationToken);
            return Results.Ok(result);
        })
        .WithName("GetTrips")
        .WithOpenApi();
    }
}
