import { Database } from "better-sqlite3";
import { Router, type Request, type Response } from "express";
type BudgetSummary = {
	category: string;
	monthlyLimit: number;
	progress: number;
	date: string;
};

export default function createBudgetsRoutes(db: Database) {
	const budgetRouter = Router();

	// TODO: make the POST route to create new budgets categories

	budgetRouter.post("/", (request: Request, response: Response) => {
		const budgetsInsertStatement = `
		INSERT INTO budgets(category, monthly_limit)
		VALUES
		  ('Transport', 250),
		  ('Entertainment', 250),
		  ('Shopping', 250);`;

		const data = db.prepare(budgetsInsertStatement).run();
		console.log(data);
	});

	budgetRouter.get("/status", (request: Request, response: Response) => {
		// const currentMonth = (new Date().getMonth() + 1).toString();

		const currentMonth = "05";
		// Returns the categories, monthly limit, the sum of the amount spent for that month and the date
		const budgetsSelectStatement = `
		SELECT budgets.category, budgets.monthly_limit AS monthlyLimit, SUM(transactions.amount) as progress, transactions.date
		FROM budgets
		INNER JOIN transactions ON budgets.category = transactions.category
		WHERE strftime('%m', date(transactions.date)) = ? AND transactions.amount <= 0
		GROUP BY budgets.category
		`;
		try {
			const data = db
				.prepare<[string], BudgetSummary>(budgetsSelectStatement)
				.all(currentMonth);
			console.log(data);

			const budgetSummaryData: BudgetSummary[] = data.map((row) => ({
				category: row.category,
				monthlyLimit: row.monthlyLimit,
				progress: Math.abs(row.progress ?? 0),
				date: row.date,
			}));

			console.log(budgetSummaryData);
			response.status(200).json(budgetSummaryData);
		} catch (error) {
			// Catches any errors and returns a message to the frontend if the data could not be fetched
			response.status(500).json({ message: "Failed to fetch budgets summary" });
		}
	});

	return budgetRouter;
}
