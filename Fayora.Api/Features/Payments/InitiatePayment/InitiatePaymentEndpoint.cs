using Fayora.Api.Common.Endpoints;
using Fayora.Api.Infrastructure.Database;
using Fayora.Api.Features.Payments.Shared;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;

namespace Fayora.Api.Features.Payments.InitiatePayment;

public record InitiatePaymentRequest(Guid BookingId, string PaymentMethod = "card");
public record InitiatePaymentResponse(string PaymentKey, string IframeUrl);

public class InitiatePaymentEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPost("/api/payments/initiate", async (
            InitiatePaymentRequest request,
            FayoraDbContext context,
            PayMobClient payMobClient,
            IConfiguration configuration,
            CancellationToken cancellationToken) =>
        {
            var booking = await context.Bookings
                .FirstOrDefaultAsync(b => b.Id == request.BookingId, cancellationToken);

            if (booking == null)
            {
                return Results.NotFound(new { error = $"Booking with ID {request.BookingId} not found." });
            }

            try
            {
                // Call PayMob API to get payment key
                var paymentKey = await payMobClient.InitiatePaymentAsync(
                    booking.TotalPrice, 
                    booking.Id.ToString(), 
                    request.PaymentMethod,
                    booking.PhoneNumber,
                    cancellationToken);

                var iframeId = configuration["PayMob:IframeId"] ?? "885746"; // Default/Fallback test iframe ID
                var iframeUrl = $"https://accept.paymob.com/api/acceptance/iframes/{iframeId}?payment_token={paymentKey}";

                // Create a pending payment record
                var payment = new Domain.Payment
                {
                    BookingId = booking.Id,
                    Amount = booking.TotalPrice,
                    Status = "Pending",
                    CreatedAt = DateTime.UtcNow
                };

                await context.Payments.AddAsync(payment, cancellationToken);
                await context.SaveChangesAsync(cancellationToken);

                return Results.Ok(new InitiatePaymentResponse(paymentKey, iframeUrl));
            }
            catch (Exception ex)
            {
                return Results.BadRequest(new { error = ex.Message });
            }
        })
        .WithName("InitiatePayment")
        .WithOpenApi();
    }
}
