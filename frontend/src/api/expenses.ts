export interface Expense {
  id: number;
  amount: number;
  category: string;
  comment: string;
  createdAt: string;
}

export type ExpenseInput = Pick<Expense, "amount" | "category" | "comment">;

const endpoint = "/expenses";

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error("Нет соединения с сервером. Проверьте, запущен ли API.");
  }

  if (!response.ok) {
    const body = await response.text();
    let message = body;
    try {
      const problem = JSON.parse(body) as
        { title?: string; detail?: string } | string;
      message =
        typeof problem === "string"
          ? problem
          : problem.detail || problem.title || body;
    } catch {}
    throw new Error(message || `Ошибка сервера (${response.status})`);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export function listExpenses(category?: string): Promise<Expense[]> {
  const query = category ? `?category=${encodeURIComponent(category)}` : "";
  return request<Expense[]>(endpoint + query);
}

export function createExpense(input: ExpenseInput): Promise<Expense> {
  return request<Expense>(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
}

export function updateExpense(id: number, input: ExpenseInput): Promise<void> {
  return request<void>(`${endpoint}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
}

export function deleteExpense(id: number): Promise<void> {
  return request<void>(`${endpoint}/${id}`, { method: "DELETE" });
}
