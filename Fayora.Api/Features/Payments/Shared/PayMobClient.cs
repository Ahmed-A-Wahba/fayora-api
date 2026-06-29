using System.Net.Http.Json;
using System.Text.Json.Serialization;
using Microsoft.Extensions.Configuration;

namespace Fayora.Api.Features.Payments.Shared;

public class PayMobClient
{
    private readonly HttpClient _httpClient;
    private readonly string _apiKey;
    private readonly int _cardIntegrationId;
    private readonly int _walletIntegrationId;

    public PayMobClient(HttpClient httpClient, IConfiguration configuration)
    {
        _httpClient = httpClient;
        _apiKey = configuration["PayMob:ApiKey"] ?? throw new ArgumentException("PayMob ApiKey is missing");
        
        var cardIntegrationIdStr = configuration["PayMob:CardIntegrationId"];
        if (!int.TryParse(cardIntegrationIdStr, out _cardIntegrationId))
        {
            throw new ArgumentException("PayMob CardIntegrationId is invalid or missing");
        }

        var walletIntegrationIdStr = configuration["PayMob:WalletIntegrationId"];
        if (!int.TryParse(walletIntegrationIdStr, out _walletIntegrationId))
        {
            throw new ArgumentException("PayMob WalletIntegrationId is invalid or missing");
        }
    }

    public async Task<string> InitiatePaymentAsync(decimal amount, string bookingId, string paymentMethod, string phoneNumber, CancellationToken cancellationToken = default)
    {
        // Step 1: Authentication Token
        var authResponse = await _httpClient.PostAsJsonAsync(
            "https://accept.paymob.com/api/auth/tokens",
            new { api_key = _apiKey },
            cancellationToken);

        authResponse.EnsureSuccessStatusCode();
        var authData = await authResponse.Content.ReadFromJsonAsync<AuthTokenResponse>(cancellationToken: cancellationToken);
        var authToken = authData?.Token ?? throw new Exception("Failed to retrieve PayMob auth token.");

        // Step 2: Order Registration
        var amountCents = (int)(amount * 100);
        var orderResponse = await _httpClient.PostAsJsonAsync(
            "https://accept.paymob.com/api/ecommerce/orders",
            new
            {
                auth_token = authToken,
                delivery_needed = "false",
                amount_cents = amountCents,
                currency = "EGP",
                merchant_order_id = bookingId, // Link to our internal booking ID
                items = Array.Empty<object>()
            },
            cancellationToken);

        orderResponse.EnsureSuccessStatusCode();
        var orderData = await orderResponse.Content.ReadFromJsonAsync<OrderRegistrationResponse>(cancellationToken: cancellationToken);
        var orderId = orderData?.Id ?? throw new Exception("Failed to register PayMob order.");

        var integrationId = paymentMethod.ToLower() == "wallet" ? _walletIntegrationId : _cardIntegrationId;

        // Step 3: Payment Key Generation
        var paymentKeyResponse = await _httpClient.PostAsJsonAsync(
            "https://accept.paymob.com/api/acceptance/payment_keys",
            new
            {
                auth_token = authToken,
                amount_cents = amountCents,
                expiration = 3600,
                order_id = orderId,
                billing_data = new
                {
                    apartment = "NA",
                    email = "customer@fayora.com",
                    floor = "NA",
                    first_name = "Fayora",
                    street = "NA",
                    building = "NA",
                    phone_number = string.IsNullOrWhiteSpace(phoneNumber) ? "+201000000000" : phoneNumber,
                    shipping_method = "NA",
                    postal_code = "NA",
                    city = "Faiyum",
                    country = "EG",
                    last_name = "Guest",
                    state = "Faiyum"
                },
                currency = "EGP",
                integration_id = integrationId,
                lock_order_to_multiple_pages = false
            },
            cancellationToken);

        paymentKeyResponse.EnsureSuccessStatusCode();
        var paymentKeyData = await paymentKeyResponse.Content.ReadFromJsonAsync<PaymentKeyResponse>(cancellationToken: cancellationToken);
        return paymentKeyData?.Token ?? throw new Exception("Failed to generate PayMob payment key.");
    }
}

public class AuthTokenResponse
{
    [JsonPropertyName("token")]
    public string Token { get; set; } = string.Empty;
}

public class OrderRegistrationResponse
{
    [JsonPropertyName("id")]
    public int Id { get; set; }
}

public class PaymentKeyResponse
{
    [JsonPropertyName("token")]
    public string Token { get; set; } = string.Empty;
}
