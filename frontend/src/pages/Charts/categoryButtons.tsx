// Checkbox buttons that allows the user to select the categories they want rendered on the bar chart
export default function CategoryButtons() {
	const categories = [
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
	return (
		<div className='flex flex-row gap-6'>
			{categories.map((category) => (
				<label className='label' key={category}>
					<input
						type='checkbox'
						defaultChecked
						className='checkbox checkbox-info'
					/>
					{category}
				</label>
			))}
		</div>
	);
}
