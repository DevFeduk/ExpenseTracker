using Microsoft.AspNetCore.Mvc;

namespace ExpenseTracker.Web.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class WeatherForecastController : ControllerBase
    {
        private static readonly string[] Summaries =
        [
            "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
        ];

        [HttpGet(Name = "GetWeatherForecast")]
        public IEnumerable<WeatherForecast> Get()
        {
            return Enumerable.Range(1, 5).Select(index => new WeatherForecast
            {
                Date = DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
                TemperatureC = Random.Shared.Next(-20, 55),
                Summary = Summaries[Random.Shared.Next(Summaries.Length)]
            })
            .ToArray();
        }

        private static  List <string> PENISS = 
        [

        ];

        [HttpGet("GetPENIS")]
        public IEnumerable<string> Get2()
        {
            return PENISS;
        }

        [HttpGet("GetDeletePENIS")]
        public void Del()
        {
            PENISS.RemoveAt(PENISS.Count - 1);
        }

        [HttpGet("PostPENIS")]
        public void Post()
        {
            PENISS.Add(Summaries[Random.Shared.Next(Summaries.Length)]);
        }
    }
}