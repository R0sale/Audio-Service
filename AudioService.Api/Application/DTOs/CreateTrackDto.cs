namespace Application.DTOs;

public class CreateTrackDto
{
    public string Title { get; set; }
    public string Artist { get; set; }
    public string? Album { get; set; }
    public int DurationInSeconds { get; set; }
    public bool HasCover { get; set; }
}