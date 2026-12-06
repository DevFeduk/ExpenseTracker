using ExpenseList;

namespace ExpenseTracker.Test
{
    public class ExpenseTrackerServiceTests
    {
        [Fact]
        public void CreateExpense_WithValidData_ReturnsExpenseWithGivenValues()
        {
            // Arrange: создаём сервис для проверки.
            var service = new ExpenseTrackerService();

            // Act: вызываем метод с известными данными.
            var expense = service.CreateExpense(
                150m,
                "Транспорт",
                "Автобус");

            // Assert: сравниваем результат с ожиданиями.
            Assert.Equal(150m, expense.Amount);
            Assert.Equal("Транспорт", expense.Category);
            Assert.Equal("Автобус", expense.Comment);
        }
    }
}
//