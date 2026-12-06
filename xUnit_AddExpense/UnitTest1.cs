using ExpenseList;

namespace ExpenseTracker.Test
{
    public class ExpenseTrackerServiceTests
    {
        [Fact]
        public void AddExpense_WithValidData_ReturnsAndStoresExpense()
        {
            var service = new ExpenseTrackerService(new[] { new Expense { Id = 4 } });
            var before = DateTime.Now;

            var expense = service.AddExpense(150m, "Транспорт", "Автобус");
            var nextExpense = service.AddExpense(200m, "Еда", "Обед");

            Assert.Equal(5, expense.Id);
            Assert.Equal(150m, expense.Amount);
            Assert.Equal("Транспорт", expense.Category);
            Assert.Equal("Автобус", expense.Comment);
            Assert.InRange(expense.CreatedAt, before, DateTime.Now);
            Assert.Equal(6, nextExpense.Id);
        }

        [Theory]
        [InlineData(0)]
        [InlineData(-1)]
        public void AddExpense_WithNonPositiveAmount_ThrowsWithoutAddingExpense(int amount)
        {
            var service = new ExpenseTrackerService(Array.Empty<Expense>());

            var error = Assert.Throws<ArgumentOutOfRangeException>(
                () => service.AddExpense(amount, "Транспорт", "Автобус"));

            Assert.Equal("amount", error.ParamName);
            Assert.Equal(1, service.AddExpense(150m, "Транспорт", "Автобус").Id);
        }
    }
}
//