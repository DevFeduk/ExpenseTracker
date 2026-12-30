using Microsoft.EntityFrameworkCore;

namespace ExpenseList;

public class ExpenseDbContext : DbContext
{
    public ExpenseDbContext(DbContextOptions<ExpenseDbContext> options)
        : base(options)
    {
    }

    public DbSet<Expense> Expenses => Set<Expense>();
}
//Expense — тип одной записи,
//Expenses — набор таких записей, с которым EntityFrameworkCore будет работать как с таблицей.
