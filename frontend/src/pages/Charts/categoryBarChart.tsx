import { Bar } from "react-chartjs-2";
import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	BarElement,
	Title,
	Tooltip,
	Legend,
} from "chart.js";

ChartJS.register(
	CategoryScale,
	LinearScale,
	BarElement,
	Title,
	Tooltip,
	Legend,
);

// Returns a bar chart wich plots the amount spent per category per month
export default function AmountPerCategoryBarChart() {
	const labels = [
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

	const options = {
		responsive: true,
		plugins: {
			legend: {
				position: "top" as const,
			},
			title: {
				display: true,
				text: "Spending per Category Over Time",
			},
		},
	};

	const data = {
		labels,
		datasets: [
			{
				label: "Savings",
				data: labels.map(() => Math.floor(Math.random() * 1001)),
				backgroundColor: "rgba(255, 99, 132, 0.5)",
				barPercentage: 0.5,
				categoryPercentage: 0.8,
			},
			{
				label: "Transport",
				data: labels.map(() => Math.floor(Math.random() * 1001)),
				backgroundColor: "rgba(53, 162, 235, 0.5)",
				barPercentage: 0.5,
				categoryPercentage: 0.8,
			},
			{
				label: "Shopping",
				data: labels.map(() => Math.floor(Math.random() * 1001)),
				backgroundColor: "rgba(53, 162, 235, 0.5)",
				barPercentage: 0.5,
				categoryPercentage: 0.8,
			},
		],
	};

	return (
		<div>
			<Bar options={options} data={data} />
		</div>
	);
}
