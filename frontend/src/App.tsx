import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  createExpense,
  deleteExpense,
  listExpenses,
  updateExpense,
} from "./api/expenses";
import type { Expense } from "./api/expenses";
import "./App.css";

type Status = { message: string; kind: "success" | "error" } | null;

const currency = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 2,
});

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Произошла ошибка";
}

function capitalizeFirst(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [comment, setComment] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  useEffect(() => {
    let active = true;
    listExpenses()
      .then((result) => {
        if (active) setExpenses(result);
      })
      .catch((error: unknown) => {
        if (active) setLoadError(errorMessage(error));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function refreshExpenses() {
    try {
      setExpenses(await listExpenses());
      setLoadError(null);
    } catch (error) {
      setLoadError(errorMessage(error));
    }
  }

  function resetForm() {
    setAmount("");
    setCategory("");
    setComment("");
    setEditingId(null);
    setValidationError(null);
  }

  function startEditing(expense: Expense) {
    setAmount(String(expense.amount));
    setCategory(expense.category);
    setComment(expense.comment);
    setEditingId(expense.id);
    setValidationError(null);
    setStatus(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsedAmount = Number(amount);
    if (
      amount.trim() === "" ||
      !Number.isFinite(parsedAmount) ||
      parsedAmount <= 0
    ) {
      setValidationError("Введите сумму больше нуля");
      return;
    }
    if (!category.trim()) {
      setValidationError("Введите категорию");
      return;
    }

    setValidationError(null);
    setStatus(null);
    setSaving(true);
    const input = {
      amount: parsedAmount,
      category: category.trim(),
      comment: comment.trim(),
    };
    try {
      if (editingId === null) {
        const created = await createExpense(input);
        setStatus({
          message: `Расход добавлен. ID: ${created.id}`,
          kind: "success",
        });
      } else {
        await updateExpense(editingId, input);
        setStatus({ message: "Расход изменён", kind: "success" });
      }
      resetForm();
      await refreshExpenses();
    } catch (error) {
      setStatus({ message: errorMessage(error), kind: "error" });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    setDeletingId(id);
    setStatus(null);
    try {
      await deleteExpense(id);
      if (editingId === id) resetForm();
      await refreshExpenses();
      setStatus({ message: "Расход удалён", kind: "success" });
    } catch (error) {
      setStatus({ message: errorMessage(error), kind: "error" });
    } finally {
      setDeletingId(null);
    }
  }

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <main className={`page ${isDarkTheme ? "page--dark" : "page--light"}`}>
      <div className="theme-toggle-row">
        <button
          className="action-button theme-toggle"
          type="button"
          onClick={() => setIsDarkTheme((current) => !current)}
          aria-label={`Переключить на ${isDarkTheme ? "светлую" : "тёмную"} тему`}
        >
          {isDarkTheme ? "Светлая тема" : "Тёмная тема"}
        </button>
      </div>
      <form className="expense-form" onSubmit={handleSubmit} noValidate>
        <h1>Введите данные</h1>
        <div className="field">
          <label htmlFor="amount">Сумма расхода</label>
          <input
            id="amount"
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="category">Категория</label>
          <input
            id="category"
            type="text"
            value={category}
            onChange={(event) =>
              setCategory(capitalizeFirst(event.target.value))
            }
          />
        </div>
        <div className="field">
          <label htmlFor="comment">Комментарий</label>
          <input
            id="comment"
            type="text"
            autoComplete="off"
            value={comment}
            onChange={(event) =>
              setComment(capitalizeFirst(event.target.value))
            }
          />
        </div>
        <div className="button-row">
          <button
            className="action-button action-button--primary"
            type="submit"
            disabled={saving}
          >
            {saving
              ? "Сохраняем…"
              : editingId === null
                ? "Добавить расход"
                : "Сохранить значения"}
          </button>
          {editingId !== null && (
            <button
              className="action-button"
              type="button"
              onClick={resetForm}
              disabled={saving}
            >
              Отмена
            </button>
          )}
        </div>
        {validationError && (
          <p className="status-message status-message--error" role="alert">
            {validationError}
          </p>
        )}
      </form>

      {status && (
        <p
          className={`status-message status-message--${status.kind}`}
          role={status.kind === "error" ? "alert" : "status"}
        >
          {status.message}
        </p>
      )}

      <section className="expenses-section" aria-labelledby="expenses-heading">
        <h2 className="expenses-heading" id="expenses-heading">
          История расходов
        </h2>
        {loadError && (
          <p className="load-error" role="alert">
            {loadError}
          </p>
        )}
        <div className="table-scroll">
          <table className="expenses-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Сумма</th>
                <th>Категория</th>
                <th>Комментарий</th>
                <th>Дата</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td className="empty-row" colSpan={6}>
                    Загрузка…
                  </td>
                </tr>
              ) : expenses.length === 0 ? (
                <tr>
                  <td className="empty-row" colSpan={6}>
                    Расходов пока нет
                  </td>
                </tr>
              ) : (
                expenses.map((expense) => (
                  <tr key={expense.id}>
                    <td>{expense.id}</td>
                    <td>{expense.amount}</td>
                    <td>{expense.category}</td>
                    <td>{expense.comment}</td>
                    <td>
                      {new Date(expense.createdAt).toLocaleString("ru-RU")}
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="action-button action-button--danger"
                          type="button"
                          disabled={deletingId !== null}
                          onClick={() => handleDelete(expense.id)}
                        >
                          {deletingId === expense.id ? "Удаляем…" : "Удалить"}
                        </button>
                        <button
                          className="action-button"
                          type="button"
                          onClick={() => startEditing(expense)}
                        >
                          Изменить
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="total-card">
          <span className="total-card__label">Всего потрачено</span>
          <strong className="total-card__value">
            {currency.format(total)}
          </strong>
        </div>
      </section>
    </main>
  );
}

export default App;
