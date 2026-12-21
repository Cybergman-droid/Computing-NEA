import { Database } from "better-sqlite3";
import { Router } from "express";
type IncomeRow = { monthlyIncome: number | null };
type SpentRow = { monthlySpent: number | null };
type CategoryTotal = {
	category: string | null;
	categoryTotal: number | null;
	month?: string;
};

type SummaryData = {
	monthlyIncome: number;
	monthlySpent: number;
	balance: number;
};
type SummaryOverTime = {
	month: string;
	income: number;
	spent: number;
};

export default function createStatsRoutes(db: Database) {
	const statsRouter = Router();

	const currentMonth = (new Date().getMonth() + 1).toString();
	const currentYear = new Date().getFullYear().toString();
	const monthsObj = {
		January: "01",
		February: "02",
		March: "03",
		April: "04",
		May: "05",
		June: "06",
		July: "07",
		August: "08",
		September: "09",
		October: "10",
		November: "11",
		December: "12",
	};
	const months = [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December",
	];
	// const currentMonth = "05";

	// GET route which fetches and calculates the income, spent and balance for the current month
	statsRouter.get("/summary", (request, response) => {
		const summaryStatsIncomeSelectStatement = `
		SELECT SUM(amount) as monthlyIncome , date 
		FROM transactions
		WHERE category = 'Income' AND strftime('%m', date) = ? AND amount >= 0
		`;

		// Selects the amount spent for the current month from the database
		const summaryStatsSpentSelectStatement = `
		SELECT SUM(amount) as monthlySpent, date 
		FROM transactions
		WHERE category != 'Income' AND strftime('%m', date) = ? 
		`;

		try {
			const incomeData = db
				.prepare<[string], IncomeRow>(summaryStatsIncomeSelectStatement)
				.all(currentMonth);

			const spentData = db
				.prepare<[string], SpentRow>(summaryStatsSpentSelectStatement)
				.all(currentMonth);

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

	// GET route which returns the income and the amount spent for each month
	statsRouter.get("/summaryOvertime", (request, response) => {
		let summaryOvertime: SummaryOverTime[] = [];

		// Select statement which returns all the income for the curent year grouped by the months
		const incomePerMonthSelectStatement = `
		SELECT date, sum(amount) as monthlyIncome
		FROM transactions
		WHERE category == 'Income' AND strftime('%Y', date) = ? AND amount >= 0
		GROUP BY strftime('%m', date)
		`;

		// Select statement which returns all the amount spent for the curent year grouped by the months
		const spentPerMonthSelectStatement = `
		SELECT date, sum(amount) as monthlySpent
		FROM transactions
		WHERE category != 'Income' AND strftime('%Y', date) = ? AND amount <= 0
		GROUP BY strftime('%m', date)
		`;

		try {
			const incomeData = db
				.prepare<string, IncomeRow>(incomePerMonthSelectStatement)
				.all(currentYear);

			const spentData = db
				.prepare<string, SpentRow>(spentPerMonthSelectStatement)
				.all(currentYear);

			// For loop that creates an object of the month, amount recieved as income and the amount spent
			for (let i = 0; i < 12; i++) {
				summaryOvertime.push({
					month: months[i],
					income: incomeData[i].monthlyIncome ?? 0,
					spent: Math.abs(spentData[i].monthlySpent ?? 0),
				});
			}

			response.status(200).json(summaryOvertime);
		} catch (error) {
			// Catches any errors and returns a message to the frontend if the data could not be fetched
			response
				.status(500)
				.json({ message: "Failed to fetch summary over time" });
		}
	});

	statsRouter.get("/categoryTotals", (request, response) => {
		const categorySumSelectStatement = `
		SELECT category, sum(amount) as categoryTotal
        FROM transactions
		WHERE category != 'Income' AND strftime('%m', date) = ? 
		GROUP BY category
		`;
		try {
			const categoryTotalsData = db
				.prepare<[string], CategoryTotal>(categorySumSelectStatement)
				.all(currentMonth);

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

	statsRouter.get("/categoryTotalsOverTime", (request, response) => {
		const categoryTotalsAcrossYear: CategoryTotal[] = [];
		const categorySumSelectStatement = `
		SELECT category, sum(amount) as categoryTotal
        FROM transactions
		WHERE category != 'Income' AND strftime('%m', date) = ? AND strftime('%Y', date) = ?
		GROUP BY category
		`;

		try {
			for (const [month, monthNumber] of Object.entries(monthsObj)) {
				const categoryTotalsPerMonth = db
					.prepare<[string, string], CategoryTotal>(categorySumSelectStatement)
					.all(monthNumber, currentYear);
				console.log(categoryTotalsPerMonth);

				for (const row of categoryTotalsPerMonth) {
					row.month = month;
					row.categoryTotal = Math.abs(row.categoryTotal ?? 0);
					categoryTotalsAcrossYear.push(row);
				}
			}
			console.log(categoryTotalsAcrossYear);

			response.status(200).json(categoryTotalsAcrossYear);
		} catch (error) {
			// Catches any errors and returns a message to the frontend if the data could not be fetched
			response
				.status(500)
				.json({ message: "Failed to fetch category totals across the year" });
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
