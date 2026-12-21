# ExpenseTracker

An expense tracker with a .NET 10 console app, an ASP.NET Core API, a React and TypeScript page, and xUnit tests.

## Run the browser app in Visual Studio

1. In Visual Studio, select **File → Open → Project/Solution** and open `ExpenseTracker.slnx`.
2. Wait for NuGet package restore to finish. If Visual Studio asks, select **Build → Build Solution**.
3. In **Solution Explorer**, right-click **ExpensesController.Web** and select **Set as Startup Project**.
4. In the toolbar next to the green Start button, select the **https** launch profile.
5. Press **F5** or click **Start**. Visual Studio starts the API and opens `https://localhost:7098/app/`.

The React page uses the same API at `/expenses`. You can open `https://localhost:7098/expenses` in a browser to see the current expense data as JSON.

### If the React page is missing after a fresh clone or pull

The generated React files in `ExpensesController/wwwroot/app/` are not stored in Git. Build them once through Visual Studio:

1. Make sure Node.js is installed and the **Node.js development** workload is enabled in Visual Studio Installer.
2. In Visual Studio, select **File → Open → Folder** and choose the repository's `frontend` folder. This opens the frontend as a folder; you can reopen the solution afterward.
3. In **Solution Explorer**, right-click `package.json`. Use its **Npm** menu to restore/install the frontend packages, then run the **build** script from the same menu.
4. Reopen `ExpenseTracker.slnx`, select **ExpensesController.Web** as the startup project, choose **https**, and press **F5**.

Visual Studio's Npm menu is available when the Node.js development workload is installed; see [Microsoft's Visual Studio guide](https://learn.microsoft.com/en-us/visualstudio/javascript/develop-javascript-code-without-solutions-projects?view=visualstudio) if the menu is missing. The frontend also has a `pnpm-lock.yaml`; Visual Studio's npm restore may create a local `package-lock.json` that is not part of this repository. After editing React or CSS, run the build script again to update the page served by ASP.NET Core.

## Run the console app

In **Solution Explorer**, right-click **ExpenseTracker** and select **Set as Startup Project**, then press **F5**. The expense menu opens in a console window. To return to the browser app, set **ExpensesController.Web** as the startup project again.

## Run the tests

Open **Test → Test Explorer**, then select **Run All Tests**. The current suite has three `AddExpense` test cases.

## Data storage status

The console app and API currently use `expenses.json`. An EF Core SQLite context and an initial migration are present, but the API has not been switched to SQLite yet. The database is not required to launch the current browser app. SQLite database files are ignored by Git; `ExpensesController/expenses.json` is tracked and contains the existing records.

The older `ExpenseTracker.Web` experiment is outside `ExpenseTracker.slnx`. Use **ExpensesController.Web** to run the expense tracker API.
