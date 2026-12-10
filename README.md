# ExpenseTracker

A .NET 10 expense tracker with a console app, a local web app, and xUnit tests.

## Features

- Add, list, update, and delete expenses in the console or browser.
- Search by ID or category and view spending statistics in the console.
- Store expenses in a local `expenses.json` file.

## Run

Install the .NET 10 SDK. You can also open `ExpenseTracker.slnx` in Visual Studio.

From the repository root, run the console app:

```powershell
dotnet run --project ExpenseTracker/ExpenseTracker.csproj
```

Run the web app:

```powershell
dotnet run --project ExpensesController/ExpensesController.Web.csproj --launch-profile https
```

Open `https://localhost:7098/htmlpage.html`. The port is defined in `ExpensesController/Properties/launchSettings.json` and may differ with another launch profile.

Run the tests:

```powershell
dotnet test ExpenseTracker.slnx
```

## API

| Method | Route | Action |
| --- | --- | --- |
| GET | `/expenses` | List expenses |
| POST | `/expenses` | Add an expense |
| PUT | `/expenses/{id}` | Update an expense |
| DELETE | `/expenses/{id}` | Delete an expense |

POST and PUT accept JSON with `amount`, `category`, and `comment`. The amount must be greater than zero. The browser page sends these requests through `fetch`; the `.http` file is for manual API requests.

Expenses are stored in `expenses.json` relative to the application's working directory.
