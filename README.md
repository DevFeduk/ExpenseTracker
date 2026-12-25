# ExpenseTracker

An expense tracker with a React and TypeScript frontend, an ASP.NET Core API, and a SQLite database. The API supports listing, filtering, adding, updating, and deleting expenses.

## Run in Visual Studio

1. Open `ExpenseTracker.slnx` with **File → Open → Project/Solution**.
2. Wait for NuGet restore to finish.
3. In Solution Explorer, right-click **ExpensesController.Web** and select **Set as Startup Project**.
4. Select the **https** launch profile and press **F5**. Visual Studio opens `https://localhost:7098/app/`.

The API is available at `https://localhost:7098/expenses`. On startup, the API applies its EF Core migrations and creates the local SQLite database if needed. The database file is ignored by Git, so each computer has its own expenses.

## Build the React page after a fresh clone or frontend change

The generated files in `ExpensesController/wwwroot/app/` are not stored in Git. Build them in Visual Studio before opening `/app/`:

1. Make sure Node.js and the **Node.js development** workload for Visual Studio are installed.
2. Open the repository's `frontend` folder with **File → Open → Folder**.
3. In Solution Explorer, right-click `package.json`, use its **Npm** menu to install packages, and run the **build** script.
4. Reopen `ExpenseTracker.slnx` and start **ExpensesController.Web** with the **https** profile.

The React source is in `frontend/`. Its build output is served by ASP.NET Core from `ExpensesController/wwwroot/app/`.

## Data

The application reads and writes `ExpensesController/expenses.db`. `ExpensesController/expenses.json` remains as a legacy one-time import source; normal API requests use SQLite. Local database files are ignored by Git.

The separate console learning application and its xUnit tests live in the `ExpenseTracker.Console` repository.
