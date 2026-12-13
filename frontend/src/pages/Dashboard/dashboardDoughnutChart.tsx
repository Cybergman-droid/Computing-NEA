import { Doughnut } from "react-chartjs-2";

import {
	Chart as ChartJS,
	ArcElement,
	Tooltip,
	Legend,
	type ChartData,
} from "chart.js";
import { useEffect, useState } from "react";
type CategoryTotal = { category: string; categoryTotal: number };

// Register necessary Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

export default function DashboardDoughnutChart() {
	const [categoryTotals, setCategoryTotals] = useState<CategoryTotal[]>([]);

	// Function that sends a GET request to the backend to retrieve the category totals
	async function getCategoryTotals() {
		try {
			const response = await fetch(
				"http://localhost:3000/api/stats/categoryTotals",
				{
					method: "GET",
				},
			);

			if (!response.ok) {
				throw new Error(`HTTP error status ${response.status}`);
			}

			const categoryTotalsData = await response.json();
			setCategoryTotals(categoryTotalsData);
			console.log(categoryTotalsData);
		} catch (error) {
			console.error(
				`Fetch failed: ${error instanceof Error ? error.message : String(error)}`,
			);
		}
	}

	// Runs the function to get the transaction data when the component is mounted
	useEffect(() => {
		async function load() {
			await getCategoryTotals();
		}
		load().catch(console.error);
	}, []);

	const options = {
		parsing: {
			key: "total",
		},
	};

	const dataObj: ChartData<"doughnut", CategoryTotal[] | null> = {
		// Creates an array of the categories from the data fetched from the database to be used as the lables for the chart
		labels: categoryTotals.map((row) => row.category),
		datasets: [
			{
				label: "Amount Spent",
				data: categoryTotals,
				backgroundColor: [
					"rgb(255, 99, 132)",
					"rgb(54, 162, 235)",
					"rgb(255, 205, 86)",
					"rgb(75, 192, 192)",
					"rgb(153, 102, 255)",
					"rgb(255, 159, 64)",
					"rgb(201, 203, 207)",
					"rgb(46, 204, 113)",
					"rgb(241, 196, 15)",
					"rgb(52, 73, 94)",
				],
				hoverOffset: 4,
			},
		],
	};

	return (
		<div className='h-200 w-200'>
			<Doughnut options={options} data={dataObj} />
		</div>
	);
}
