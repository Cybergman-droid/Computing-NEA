import { useEffect, useState } from "react";
import DashboardBudgetCard from "./dashboardBudgetCard";

type BudgetSummary = {
	category: string;
	monthlyLimit: number;
	progress: number;
	date: string;
};

export default function DashboardBudgetCards() {
	const [budgetSummaryData, setBudgetSummaryData] = useState<BudgetSummary[]>(
		[],
	);
	// Function that sends a GET request to the backend to retrieve the budgets data
	async function getBudgetSummaryData() {
		try {
			const response = await fetch("http://localhost:3000/api/budgets/status", {
				method: "GET",
			});

			if (!response.ok) {
				throw new Error(`HTTP error status ${response.status}`);
			}

			const data = await response.json();
			setBudgetSummaryData(data);
		} catch (error) {
			console.error(
				`Fetch failed: ${error instanceof Error ? error.message : String(error)}`,
			);
		}
	}

	// Runs the function to get all transactions when the page is navigated to
	useEffect(() => {
		async function load() {
			await getBudgetSummaryData();
		}
		load().catch(console.error);
	}, []);

	return (
		<div className='card bg-base-0 w-full shadow-sm'>
			<div className='card-body'>
				<h2 className='card-title'>Budget Status</h2>
				<div className='flex flex-row gap-6'>
					{/* Maps the data in the test array into the DashboardBudgetCard component 
				which returns an array of DashboardBudgetCard components that can be rendered  */}

					{budgetSummaryData.map((budgetData, index) => (
						<DashboardBudgetCard
							key={index}
							budgetCategory={budgetData.category}
							currentTotal={budgetData.progress}
							budgetLimit={budgetData.monthlyLimit}
						/>
					))}
				</div>
			</div>
		</div>
	);
}
