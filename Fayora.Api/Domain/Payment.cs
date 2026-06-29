namespace Fayora.Api.Domain;

public class Payment
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid BookingId { get; set; }
    public string? PayMobOrderId { get; set; }
    public string? TransactionId { get; set; }
    public string Status { get; set; } = "Pending"; // Pending, Paid, Failed
    public decimal Amount { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation property
    public Booking? Booking { get; set; }
}
