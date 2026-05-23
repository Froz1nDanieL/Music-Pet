namespace MusicPixelPet.Helper;

public sealed class HelperRequest
{
    public string Type { get; set; } = string.Empty;
    public string[]? PlayerWhitelist { get; set; }
    public string? Command { get; set; }
    public int? Delta { get; set; }
}

public sealed class HelperEvent
{
    public string Type { get; init; } = string.Empty;
    public MediaSnapshot? Snapshot { get; init; }
    public string? Message { get; init; }
}

public sealed class MediaSnapshot
{
    public bool Connected { get; init; }
    public string? ActivePlayer { get; init; }
    public string Status { get; init; } = "unknown";
    public MediaTrack? Track { get; init; }
    public bool CanPlayPause { get; init; }
    public bool CanGoNext { get; init; }
    public bool CanGoPrevious { get; init; }
    public string LastUpdatedAt { get; init; } = DateTimeOffset.UtcNow.ToString("O");
    public string? ErrorMessage { get; init; }
}

public sealed class MediaTrack
{
    public string Title { get; init; } = string.Empty;
    public string Artist { get; init; } = string.Empty;
    public string Album { get; init; } = string.Empty;
    public string? ArtworkDataUrl { get; init; }
    public string SourceAppId { get; init; } = string.Empty;
    public string SourceAppName { get; init; } = string.Empty;
    public double PositionMs { get; init; }
    public double DurationMs { get; init; }
}

