import { Database } from "better-sqlite3";
import { Router } from "express";
import { request } from "node:http";
import { convertProcessSignalToExitCode } from "node:util";
type IncomeRow = { monthlyIncome: number | null };
type SpentRow = { monthlySpent: number | null };
type CategoryTotal = { category: string | null; categoryTotal: number | null };

type SummaryData = {
	monthlyIncome: number;
	monthlySpent: number;
	balance: number;
};

export default function createStatsRoutes(db: Database) {
	const statsRouter = Router();

	// GET route which fetches and calculates the income, spent and balance for the current month
	statsRouter.get("/summary", (request, response) => {
		// const currentMonth = (new Date().getMonth() + 1).toString();
		const month = "05";

		// Selects the income for the current month from the database
		const summaryStatsIncomeImportStatement = `
		SELECT SUM(amount) as monthlyIncome , date 
		FROM transactions
		WHERE category = 'Income' AND strftime('%m', date(date)) = ? AND amount >= 0
		`;

		// Selects the amount spent for the current month from the database
		const summaryStatsSpentImportStatement = `
		SELECT SUM(amount) as monthlySpent, date 
		FROM transactions
		WHERE category != 'Income' AND strftime('%m', date(date)) = ? 
		`;

		try {
			const incomeData = db
				.prepare<[string], IncomeRow>(summaryStatsIncomeImportStatement)
				.all(month);

			const spentData = db
				.prepare<[string], SpentRow>(summaryStatsSpentImportStatement)
				.all(month);

			const monthlyIncome = incomeData[0].monthlyIncome ?? 0;
			const monthlySpent = spentData[0].monthlySpent ?? 0;
			const balance = monthlyIncome + monthlySpent;

			const summaryData: SummaryData = {
				monthlyIncome: monthlyIncome,
				monthlySpent: monthlySpent,
				balance: balance,
			};
			// Sends the stats data to the frontend
			response.status(200).json(summaryData);
		} catch (error) {
			// Catches any errors and returns a message to the frontend if the data could not be fetched
			response.status(500).json({ message: "Failed to fetch summary data" });
		}
	});

	statsRouter.get("/categoryTotals", (request, response) => {
		// const currentMonth = (new Date().getMonth() + 1).toString();
		const month = "05";
		const categorySumImportStatement = `

		SELECT category, sum(amount) as categoryTotal
        FROM transactions
		WHERE category != 'Income' AND strftime('%m', date(date)) = ? 
		GROUP BY category
		`;
		try {
			const categoryTotalsData = db
				.prepare<[string], CategoryTotal>(categorySumImportStatement)
				.all(month);

			console.log(categoryTotalsData);

			const data = categoryTotalsData.map((row) => ({
				category: row.category,
				total: Math.abs(row.categoryTotal ?? 0),
			}));

			console.log(data);
			response.status(200).json(data);
		} catch (error) {
			// Catches any errors and returns a message to the frontend if the data could not be fetched
			response.status(500).json({ message: "Failed to fetch category totals" });
		}
	});

	return statsRouter;
}

// console.log(spentData);
// console.log(incomeData);
// console.log(monthlyIncome);
// console.log(monthlySpent);
// console.log(balance);
// console.log(statObj);
