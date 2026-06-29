using Fayora.Api.Common.Endpoints;
using Fayora.Api.Infrastructure.Database;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;
using Microsoft.EntityFrameworkCore;
using System.Text.Json.Serialization;

namespace Fayora.Api.Features.Payments.PayMobWebhook;

public class PayMobWebhookEndpoint : IEndpoint
{
    public void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPost("/api/payments/webhook", async (
            PayMobWebhookPayload payload,
            FayoraDbContext context,
            CancellationToken cancellationToken) =>
        {
            if (payload.Type != "TRANSACTION" || payload.Obj == null)
            {
                return Results.Ok(); // return 200 to acknowledge other webhook events
            }

            var merchantOrderId = payload.Obj.Order?.MerchantOrderId;
            if (string.IsNullOrEmpty(merchantOrderId) || !Guid.TryParse(merchantOrderId, out var bookingId))
            {
                return Results.Ok();
            }

            var booking = await context.Bookings
                .FirstOrDefaultAsync(b => b.Id == bookingId, cancellationToken);

            if (booking != null)
            {
                var transactionSuccess = payload.Obj.Success;
                booking.Status = transactionSuccess ? "Paid" : "Failed";

                // Locate corresponding payment record
                var payment = await context.Payments
                    .FirstOrDefaultAsync(p => p.BookingId == booking.Id, cancellationToken);

                if (payment != null)
                {
                    payment.Status = transactionSuccess ? "Paid" : "Failed";
                    payment.TransactionId = payload.Obj.Id.ToString();
                    payment.PayMobOrderId = payload.Obj.Order?.Id.ToString();
                }

                await context.SaveChangesAsync(cancellationToken);
            }

            return Results.Ok(); // PayMob expects HTTP 200 Ok
        })
        .WithName("PayMobWebhook");
    }
}

public class PayMobWebhookPayload
{
    [JsonPropertyName("type")]
    public string Type { get; set; } = string.Empty;

    [JsonPropertyName("obj")]
    public PayMobWebhookTransactionObj? Obj { get; set; }
}

public class PayMobWebhookTransactionObj
{
    [JsonPropertyName("id")]
    public long Id { get; set; }

    [JsonPropertyName("success")]
    public bool Success { get; set; }

    [JsonPropertyName("order")]
    public PayMobWebhookOrder? Order { get; set; }
}

public class PayMobWebhookOrder
{
    [JsonPropertyName("id")]
    public long Id { get; set; }

    [JsonPropertyName("merchant_order_id")]
    public string? MerchantOrderId { get; set; }
}
