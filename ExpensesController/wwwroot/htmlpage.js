function requireElement(id) {
    const element = document.getElementById(id);
    if (!element) throw new Error("Не найден элемент страницы: " + id);
    return element;
}

function requireInput(id) {
    const element = requireElement(id);
    if (!(element instanceof HTMLInputElement)) throw new Error("Не найдено поле: " + id);
    return element;
}

function requireButton(id) {
    const element = requireElement(id);
    if (!(element instanceof HTMLButtonElement)) throw new Error("Не найдена кнопка: " + id);
    return element;
}

const totalAmount = requireElement("totalAmount");
const amountInput = requireInput("amountInput");
const categoryInput = requireInput("categoryInput");
const commentInput = requireInput("commentInput");
const addExpenseButton = requireButton("addExpenseButton");
const cancelEditButton = requireButton("cancelEditButton");
let editingExpenseId = null;
const statusMessage = requireElement("statusMessage");
const expensesList = requireElement("expensesList");


for (const input of [categoryInput, commentInput]) {
    input.addEventListener("input", function () {
        input.value = input.value.charAt(0).toUpperCase() + input.value.slice(1);
    });
}

addExpenseButton.addEventListener("click", function () {
    let url = "/expenses";
    let method = "POST";
    if (editingExpenseId !== null) {
        method = "PUT";
        url = "/expenses/" + editingExpenseId;
    }
    if (amountInput.value === "" || Number(amountInput.value) <= 0) {
        showStatus("Введите сумму больше нуля", "error");
        return;
    }
    if (categoryInput.value.trim() === "") {
        showStatus("Введите категорию", "error");
        return;
    }

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            amount: Number(amountInput.value),
            category: categoryInput.value,
            comment: commentInput.value
        })
    })
    .then(response => {
        if (!response.ok) {
            if (method === "PUT") {
                throw new Error("Не удалось изменить расход");
            }
            else {
                throw new Error("Не удалось добавить расход");
            }
        }
        if (method === "PUT") {
            return null;
        }
        return response.json();
    })
    .then(expense => {
        if (method === "PUT") {
            showStatus("Расход изменён", "success");
        } else {
            showStatus("Расход добавлен. ID: " + expense.id, "success");
        }
        resetForm();
        loadExpenses();
    })
    .catch(error => {
        showStatus(error.message, "error");
    });
});
cancelEditButton.addEventListener("click", function () {
    resetForm();
});

function showStatus(message, type) {
    statusMessage.className = "status-message status-message--" + type;
    statusMessage.textContent = message;
}

function resetForm() {
    editingExpenseId = null;
    addExpenseButton.textContent = "Добавить расход";
    amountInput.value = "";
    categoryInput.value = "";
    commentInput.value = "";
    cancelEditButton.hidden = true;
}
function loadExpenses()
{
    fetch("/expenses")
        .then(response => {
            if (!response.ok) {
                throw new Error("Не удалось загрузить расходы");
            }
            return response.json();
        })
    .then(expenses => {
        const expenseItems = expenses;
        let total = 0;
        for (const expense of expenseItems) {
            total += expense.amount;
        }
        totalAmount.textContent = String(total);

        expensesList.replaceChildren();
        if (expenseItems.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");
            cell.colSpan = 6;
            cell.textContent = "Расходов пока нет";
            row.appendChild(cell);
            expensesList.appendChild(row);
        }

        expenseItems.forEach(expense => {
            const row = document.createElement("tr");
            for (const value of [expense.id, expense.amount, expense.category, expense.comment]) {
                const cell = document.createElement("td");
                cell.textContent = String(value);
                row.appendChild(cell);
            }

            const dateCell = document.createElement("td");
            dateCell.textContent = new Date(expense.createdAt).toLocaleString("ru-RU");
            row.appendChild(dateCell);

            const actionsCell = document.createElement("td");
            const updateButton = document.createElement("button");
            updateButton.className = "action-button";
            updateButton.textContent = "Изменить";
            updateButton.addEventListener("click", function () {
                amountInput.value = String(expense.amount);
                categoryInput.value = expense.category;
                commentInput.value = expense.comment;
                editingExpenseId = expense.id;
                addExpenseButton.textContent = "Сохранить значения";
                cancelEditButton.hidden = false;
            });

            const deleteButton = document.createElement("button");
            deleteButton.className = "action-button action-button--danger";
            deleteButton.textContent = "Удалить";
            deleteButton.addEventListener("click", function () {
                fetch("/expenses/" + expense.id, { method: "DELETE" })
                .then(response => {
                    if (!response.ok) {
                        throw new Error("Не удалось удалить расход");
                    }
                    if (editingExpenseId === expense.id) {
                        resetForm();
                    }
                    loadExpenses();
                })
                .catch(error => showStatus(error.message, "error"));
            });

            actionsCell.appendChild(deleteButton);
            actionsCell.appendChild(updateButton);
            row.appendChild(actionsCell);
            expensesList.appendChild(row);
        });
    })
    .catch (error => {
        showStatus("Не удалось загрузить расходы", "error");
    });
}
loadExpenses();
