
namespace ExpenseList
{
    public class ExpenseDbService
    {
        private readonly ExpenseDbContext _db;

        public ExpenseDbService(ExpenseDbContext db)
        {
            _db = db;
        }
        public IReadOnlyList<Expense> GetAllExpenses()
        {
            return _db.Expenses.ToList();
        }

        public IReadOnlyList<Expense> GetPage(int page, int pageSize)
        {
            var pageFiltered = _db.Expenses
                .OrderBy(e => e.Id)
                .Skip((page - 1) * pageSize)
                .Take(pageSize);

            return pageFiltered.ToList();
        }

        //Добавление расхода
        public Expense AddExpense(decimal amount, string category, string? comment)
        {
            if (amount <= 0)
            {
                throw new ArgumentOutOfRangeException(nameof(amount), "Сумма расхода должна быть больше нуля.");//исключение передали аргумент со значением вне допустимого диапазона
            }
            var expense = new Expense
            {
                Amount = amount,
                Category = category,
                Comment = comment,
                CreatedAt = DateTime.Now
            };
            _db.Expenses.Add(expense);
            _db.SaveChanges();
            return expense;
        }
        public Expense? GetExpenseById(int id)
        {
            return _db.Expenses.FirstOrDefault(i => i.Id == id);
        }

        //Фильтр по категории расхода
        public IReadOnlyList<Expense> GetExpensesByCategory(string category, int page, int pageSize)
        {
            var all = GetAllExpenses();
            var filtered = all.Where(e => string.Equals(e.Category, category, StringComparison.OrdinalIgnoreCase));
            var filteredByPage = filtered
                .OrderBy(e => e.Id)
                .Skip((page - 1) * pageSize)
                .Take(pageSize);

            return filteredByPage.ToList();
        }

        //Обновление расхода
        public bool UpdateExpense(int id,decimal amount,string category,string? comment)
        {
            if (amount <= 0)
            {
                throw new ArgumentOutOfRangeException(nameof(amount), "Сумма расхода должна быть больше нуля.");
            }
            var expense = _db.Expenses.FirstOrDefault(e => e.Id == id);
            if (expense is null)
            {
                return false;
            }
            expense.Amount = amount;
            expense.Category = category;
            expense.Comment = comment;
            _db.SaveChanges();
            return true;
        }

        //Удаление расхода
        public bool DeleteExpense(int id)
        {
            var expense = _db.Expenses.FirstOrDefault(e => e.Id == id);
            if (expense is null)
            {
                return false;
            }
            _db.Expenses.Remove(expense);
            _db.SaveChanges();
            return true;
        }
    }
}
