using ExpenseList;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
builder.Services.AddDbContext<ExpenseDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Expenses")));
builder.Services.AddScoped<ExpenseDbService>();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<ExpenseDbContext>();
    db.Database.Migrate();
}

if (args.Contains("--import-json"))
{
    using var scope = app.Services.CreateScope();
    var db = scope.ServiceProvider.GetRequiredService<ExpenseDbContext>();

    if (db.Expenses.Any())
        throw new InvalidOperationException("В базе уже есть расходы.");

    var path = Path.Combine(app.Environment.ContentRootPath, "expenses.json");
    var jsonText = File.ReadAllText(path);

    var expenses = JsonSerializer.Deserialize<List<Expense>>(jsonText) ?? [];
    db.Expenses.AddRange(expenses);
    db.SaveChanges();

    return;
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseDefaultFiles();
app.UseStaticFiles();

app.UseAuthorization();

app.MapControllers();

app.Run();
