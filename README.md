# ExpenseTracker

A .NET 10 expense tracker with a console app, an ASP.NET Core API, a React + TypeScript frontend, and xUnit tests.

## Features

- Add, list, update, and delete expenses in the console or browser.
- Search by ID or category and view spending statistics in the console.
- Store expenses in a local `expenses.json` file.

## Run

Install the .NET 10 SDK, Node.js (20.19+ or 22.12+), and pnpm. You can also open `ExpenseTracker.slnx` in Visual Studio. The React app lives in the separate `frontend` folder.

From the repository root, run the console app:

```powershell
dotnet run --project ExpenseTracker/ExpenseTracker.csproj
```

Run the API (keep this terminal open):

```powershell
dotnet run --project ExpensesController/ExpensesController.Web.csproj --launch-profile https
```

In a second terminal, install the frontend dependencies and start Vite:

```powershell
cd frontend
pnpm install
pnpm dev
```

Open `http://localhost:5173/app/`. Vite forwards `/expenses` requests to `https://localhost:7098`, so the API must be running. The API port is defined in `ExpensesController/Properties/launchSettings.json`; if you change it, update the proxy target in `frontend/vite.config.ts`.

To serve the built frontend directly from ASP.NET Core, run `pnpm build` inside `frontend`, then open `https://localhost:7098/app/`. The build is written to `ExpensesController/wwwroot/app/`. Build output and `node_modules` are ignored by Git. The original HTML page remains at `https://localhost:7098/htmlpage.html` for comparison.

Run the tests:

```powershell
dotnet test ExpenseTracker.slnx
```

## API

| Method | Route | Action |
| --- | --- | --- |
| GET | `/expenses` | List expenses |
| GET | `/expenses?category=Food` | Filter by category |
| GET | `/expenses/{id}` | Get an expense by ID |
| POST | `/expenses` | Add an expense |
| PUT | `/expenses/{id}` | Update an expense |
| DELETE | `/expenses/{id}` | Delete an expense |

POST and PUT accept JSON with `amount`, `category`, and `comment`. The amount must be greater than zero. The React page calls the API through `frontend/src/api/expenses.ts`; the `.http` file is for manual API requests.

The frontend has one page component in `frontend/src/App.tsx`. It handles the form, expense table, total, and page state. `frontend/src/api/expenses.ts` contains HTTP calls and expense types; CSS stays in `App.css` and `index.css`.

Expenses are stored in `expenses.json` relative to the application's working directory.
