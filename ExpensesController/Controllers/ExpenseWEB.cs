using ExpenseList;
using Microsoft.AspNetCore.Mvc;

namespace ExpenseTracker.Web.Controllers;

[ApiController]
[Route("expenses")]
public class ExpensesController : ControllerBase
{
    [HttpGet]
    public IReadOnlyList<Expense> Get()
    {
        var tracker = new ExpenseTrackerService();
        return tracker.GetAllExpenses();
    }
    [HttpPost]
    public ActionResult<Expense> Post([FromBody] CreateExpenseRequest request)
    {
        if (request.Amount <= 0)
        {
            return BadRequest("Сумма расхода должна быть больше нуля.");
        }

        var tracker = new ExpenseTrackerService();

        var expense = tracker.AddExpense(
            request.Amount,
            request.Category,
            request.Comment);

        tracker.SaveJson();

        return Ok(expense);
    }
}

public class CreateExpenseRequest
{
    public decimal Amount { get; set; }
    public string Category { get; set; } = "";
    public string Comment { get; set; } = "";
}