import { Doughnut } from "react-chartjs-2";

import {
	Chart as ChartJS,
	ArcElement,
	Tooltip,
	Legend,
	type ChartData,
} from "chart.js";
import { useState } from "react";
type CategoryTotal = { category: string; categoryTotal: number };

// Register necessary Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

export default function DashboardDoughnutChart() {
	const [categoryTotals, setCategoryTotals] = useState<CategoryTotal[] | null>(
		null,
	);
	const categoryDropdownOptions = [
		"Groceries",
		"Transport",
		"Eating Out",
		"Shopping",
		"Entertainment",
		"Utilities",
		"Income",
		"Savings",
		"Subscriptions",
		"Miscellaneous",
	];
	const diffTestData = [
		{ category: "Groceries", total: 300 },
		{ category: "Transport", total: 50 },
		{ category: "Eating Out", total: 100 },
		{ category: "Shopping", total: 450 },
		{ category: "Entertainment", total: 845 },
		{ category: "Utilities", total: 48 },
		{ category: "Income", total: 45 },
		{ category: "Savings", total: 15 },
		{ category: "Subscriptions", total: 445 },
		{ category: "Miscellaneous", total: 874 },
	];

	const options = {
		parsing: {
			key: "total",
		},
	};

	const dataObj: ChartData<"doughnut", { category: string; total: number }[]> =
		{
			labels: categoryDropdownOptions,
			datasets: [
				{
					label: "Amount Spent",
					data: diffTestData,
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
