import { useEffect, useState } from "react";
import DashboardTransactionElement from "./dashboardTransactionElement";
type Transaction = {
	id?: number;
	amount: number;
	category: string;
	description: string;
	date: string;
	confidence: number | null;
	autoClassified: boolean;
	bank?: string;
};

export default function DashboardTransactionListCard() {
	const [transactionData, setTransactionData] = useState<Transaction[] | null>(
		null,
	);

	// Function that sends a GET request to the backend to retrieve the transaction data with a query parameter to specify the number of transactions to fetch
	async function getTransactionData() {
		try {
			const response = await fetch("http://localhost:3000/api/transactions/5", {
				method: "GET",
			});
			if (!response.ok) {
				throw new Error(`HTTP error status ${response.status}`);
			}
			const transactionData = await response.json();
			setTransactionData(transactionData);
			console.log(transactionData);
		} catch (error) {
			console.error(
				`Fetch failed: ${error instanceof Error ? error.message : String(error)}`,
			);
		}
	}
	// Runs the function to get the transaction data when the component is mounted
	useEffect(() => {
		async function load() {
			await getTransactionData();
		}
		load().catch(console.error);
	}, []);

	return (
		<div className='card bg-base-100 w-96 h-full shadow-sm'>
			<div className='card-body'>
				<h2 className='card-title'>Recent Transactions</h2>

				{/* Maps the data in the test array into the DashboardTransactionElement 
				which returns an array of DashboardTransactionElement components that can be rendered  */}

				{transactionData?.map((transaction, index) => (
					<DashboardTransactionElement
						key={index}
						description={transaction.description}
						category={transaction.category}
						amount={transaction.amount}
					/>
				))}
			</div>
		</div>
	);
}
