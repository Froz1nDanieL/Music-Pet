using System.Text;
using System.Text.Json;

namespace MusicPixelPet.Helper;

internal static class Program
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    public static async Task Main()
    {
        Console.InputEncoding = Encoding.UTF8;
        Console.OutputEncoding = Encoding.UTF8;

        var watcher = new MediaSessionWatcher(Console.Out);
        await watcher.StartAsync();

        while (true)
        {
            var line = await Console.In.ReadLineAsync();

            if (line is null)
            {
                return;
            }

            if (string.IsNullOrWhiteSpace(line))
            {
                continue;
            }

            try
            {
                var request = JsonSerializer.Deserialize<HelperRequest>(line, JsonOptions);

                if (request is null)
                {
                    continue;
                }

                await watcher.HandleRequestAsync(request);
            }
            catch (Exception exception)
            {
                await Console.Error.WriteLineAsync(exception.Message);
            }
        }
    }
}
