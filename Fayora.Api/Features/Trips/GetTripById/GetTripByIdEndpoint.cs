using Fayora.Api.Common.Endpoints;
using MediatR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace Fayora.Api.Features.Trips.GetTripById;

public class GetTripByIdEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapGet("/api/trips/{id}", async (
            string id,
            ISender sender,
            CancellationToken cancellationToken) =>
        {
            var query = new GetTripByIdQuery(id);
            var result = await sender.Send(query, cancellationToken);
            return result is null ? Results.NotFound() : Results.Ok(result);
        })
        .WithName("GetTripById")
        .WithOpenApi();
    }
}
