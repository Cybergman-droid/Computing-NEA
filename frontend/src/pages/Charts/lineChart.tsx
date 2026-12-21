import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	Title,
	Tooltip,
	Legend,
} from "chart.js";
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";

type SummaryOverTime = {
	month: string;
	income: number;
	spent: number;
};
ChartJS.register(
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	Title,
	Tooltip,
	Legend,
);

// Line chart which plots a graph of income and spending across the year
export default function LineChartAcrossYear() {
	const [summaryOverTime, setSummaryOverTime] = useState<SummaryOverTime[]>([]);

	// Function that sends a GET request to the backend to retrieve the summary over time data
	async function getSummaryOverTime() {
		try {
			const response = await fetch(
				"http://localhost:3000/api/stats/summaryOvertime",
				{
					method: "GET",
				},
			);

			if (!response.ok) {
				throw new Error(`HTTP error status ${response.status}`);
			}

			const data = await response.json();
			setSummaryOverTime(data);
		} catch (error) {
			console.error(
				`Fetch failed: ${error instanceof Error ? error.message : String(error)}`,
			);
		}
	}
	// Runs the function to get the summary over time data when the page is navigated to
	useEffect(() => {
		async function load() {
			await getSummaryOverTime();
		}
		load().catch(console.error);
	}, []);

	const options = {
		responsive: true,
		plugins: {
			legend: {
				position: "top" as const,
			},
			title: {
				display: true,
				text: "Spending Aganist Income Over Time",
			},
		},
	};

	const data = {
		labels: summaryOverTime.map((row) => row.month),
		datasets: [
			{
				label: "Income",
				data: summaryOverTime.map((row) => row.income),
				borderColor: "rgb(75, 192, 75)",
				backgroundColor: "rgba(75, 192, 75, 0.5)",
			},
			{
				label: "Spending",
				data: summaryOverTime.map((row) => row.spent),
				borderColor: "rgb(255, 99, 132)",
				backgroundColor: "rgba(255, 99, 132, 0.5)",
			},
		],
	};
	return <Line options={options} data={data} />;
}
