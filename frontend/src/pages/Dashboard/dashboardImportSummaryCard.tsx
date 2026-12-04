import { useEffect, useState } from "react";

type ImportSummary = {
	id: number;
	filename: string;
	bank: string;
	imported: number;
	skipped: number;
	date: string;
};
export default function DashboardImportSummaryCard() {
	// TODO fetch data from the backend and pass it to the elements
	const [data, setData] = useState<ImportSummary | null>(null);

	// Function that sends a GET request to the backend to retrieve the import summary
	async function getImportSummary() {
		try {
			// GET request to the backend
			const response = await fetch("http://localhost:3000/api/import", {
				method: "GET",
			});

			if (!response.ok) {
				throw new Error(`HTTP error status ${response.status}`);
			}

			const data = await response.json();
			setData(data);
			console.log(data);
		} catch (error) {
			console.error(
				`Fetch failed: ${error instanceof Error ? error.message : String(error)}`,
			);
		}
	}

	// Runs the function to get the import log when the page is navigated to and anytime a new transaction is uploaded
	useEffect(() => {
		async function load() {
			await getImportSummary();
		}
		load().catch(console.error);
	}, []);

	return (
		<>
			<div className='card bg-base-100 w-full shadow-sm'>
				<div className='card-body gap-1 p-4'>
					<h2 className='card-title'> Last Import</h2>

					<div className='flex w-full justify-between'>
						<p>File</p>
						<p className='ml-auto min-w-0 break-all text-right'>
							{data?.filename}
						</p>
					</div>
					<div className='divider my-1'></div>

					<div className='flex w-full justify-between'>
						<p>Bank</p>
						<p className='ml-auto text-right'>{data?.bank}</p>
					</div>
					<div className='divider my-1'></div>

					<div className='flex flex-row justify-between gap-4'>
						<p>Imported</p>
						<p className='ml-auto text-right text-green-400'>
							{data?.imported} transactions
						</p>
					</div>
					<div className='divider my-1'></div>

					<div className='flex flex-row justify-between gap-4'>
						<p>Skipped</p>
						<p className='ml-auto text-right text-yellow-500'>
							{data?.skipped} rows
						</p>
					</div>
					<div className='divider my-1'></div>

					<div className='flex w-full justify-between'>
						<p>Date</p>
						<p className='ml-auto text-right'>{data?.date}</p>
					</div>
					<div className='divider my-1'></div>
				</div>
			</div>
		</>
	);
}
