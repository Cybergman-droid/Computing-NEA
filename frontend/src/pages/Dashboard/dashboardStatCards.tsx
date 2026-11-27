import DashboardStatCard from "./dashboardStatCard";
import { useEffect, useState } from "react";

type SummaryData = {
	monthlyIncome: number;
	monthlySpent: number;
	balance: number;
};
export default function DashboardStatCards() {
	const [summaryData, setSummaryData] = useState<SummaryData | null>(null);

	// Function that sends a GET request to the backend to retrieve the summary data
	async function getSummaryData() {
		try {
			const response = await fetch("http://localhost:3000/api/stats/summary", {
				method: "GET",
			});

			if (!response.ok) {
				throw new Error(`HTTP error status ${response.status}`);
			}

			const summaryData = await response.json();
			setSummaryData(summaryData);
		} catch (error) {
			console.error(
				`Fetch failed: ${error instanceof Error ? error.message : String(error)}`,
			);
		}
	}

	// Runs the function to get the summary data when the component is mounted
	useEffect(() => {
		async function load() {
			await getSummaryData();
		}
		load().catch(console.error);
	}, []);

	const income = summaryData?.monthlyIncome ?? null;
	const balance = summaryData?.balance ?? null;
	const spent = summaryData?.monthlySpent ?? null;

	return (
		<div className='card bg-base-0 w-full shadow-sm flex flex-row gap-6'>
			<DashboardStatCard title='Balance' amount={balance} variant='balance' />

			<DashboardStatCard
				title='Income This Month'
				amount={income}
				variant='income'
			/>

			<DashboardStatCard
				title='Spent This Month'
				amount={spent}
				variant='spent'
			/>
		</div>
	);
}
