namespace Fayora.Api.Domain;

public class Booking
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string TripId { get; set; } = string.Empty;
    public string Date { get; set; } = string.Empty;
    public int Travelers { get; set; }
    public decimal TotalPrice { get; set; }
    public string PhoneNumber { get; set; } = string.Empty;
    public string Status { get; set; } = "Pending"; // Pending, Paid, Failed
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation property
    public Trip? Trip { get; set; }
}
