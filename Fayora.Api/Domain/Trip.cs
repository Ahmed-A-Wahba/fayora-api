namespace Fayora.Api.Domain;

public class Trip
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Location { get; set; } = string.Empty;
    public string Duration { get; set; } = string.Empty;
    public decimal PriceEgp { get; set; }
    public decimal PriceUsd { get; set; }
    public string Category { get; set; } = string.Empty; // day-trip | multi-day
    public string CardImage { get; set; } = string.Empty;
    public string FavImage { get; set; } = string.Empty;
    public string? Tag { get; set; }
    public string? TagColor { get; set; }
    public string? OrganizerName { get; set; }
    public string? OrganizerAvatar { get; set; }
    public string? OrganizerBadge { get; set; }
    public string? Description { get; set; }
    public string? FeaturesJson { get; set; } // Stored as a serialized JSON string containing string[]
    public int ReviewsCount { get; set; }
    public double Rating { get; set; }
}
