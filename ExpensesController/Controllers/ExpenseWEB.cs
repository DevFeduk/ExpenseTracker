using ExpenseList;
using Microsoft.AspNetCore.Mvc;

namespace ExpenseTracker.Web.Controllers;

[ApiController]
[Route("expenses")]
public class ExpensesController : ControllerBase
{
    private readonly ExpenseDbService _DbService;

    public ExpensesController (ExpenseDbService db)
    {
        _DbService = db;
    }

    [HttpGet]
    public IReadOnlyList<Expense> Get([FromQuery] string? category)
    {
        if (string.IsNullOrWhiteSpace(category))
        {
            return _DbService.GetAllExpenses();
        }
        return  _DbService.GetExpensesByCategory(category);
    }

    [HttpGet("{id:int}")]
    public ActionResult<Expense> GetById(int id)
    {
        var expense = _DbService.GetExpenseById(id);
        if (expense == null)
        {
            return NotFound($"Расход с ID {id} не найден.");
        }
        return Ok(expense);
    }

    [HttpPost]
    public ActionResult<Expense> Post([FromBody] CreateExpenseRequest request)
    {
        if (request.Amount <= 0)
        {
            return BadRequest("Сумма расхода должна быть больше нуля.");
        }
        if (string.IsNullOrWhiteSpace(request.Category))
        {
            return BadRequest("Введите категорию.");
        }

        var expense = _DbService.AddExpense(
            request.Amount,
            request.Category,
            request.Comment);

        return Ok(expense);
    }

    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {

        var deleted =  _DbService.DeleteExpense(id);

        if (!deleted)
        {
            return NotFound($"Расход с ID {id} не найден.");
        }

        return NoContent();
    }

    [HttpPut("{id:int}")]
    public IActionResult Put(int id, [FromBody] CreateExpenseRequest request)
    {
        if (request.Amount <= 0)
        {
            return BadRequest("Сумма расхода должна быть больше нуля.");
        }

        if (string.IsNullOrWhiteSpace(request.Category))
        {
            return BadRequest("Введите категорию.");
        }

        var updated = _DbService.UpdateExpense(
            id,
            request.Amount,
            request.Category,
            request.Comment);

        if (!updated)
        {
            return NotFound($"Расход с {id} не найден.");
        }

        return NoContent();
    }
}

public class CreateExpenseRequest
{
    public decimal Amount { get; set; }
    public string Category { get; set; } = "";
    public string Comment { get; set; } = "";
}