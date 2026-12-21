import AmountPerCategoryBarChart from "./categoryBarChart";
import CategoryButtons from "./categoryButtons";
import LineChartAcrossYear from "./lineChart";

function ChartsPage() {
	return (
		<>
			<div>
				<LineChartAcrossYear />
			</div>

			<div>
				<AmountPerCategoryBarChart />
			</div>

			<div>
				<CategoryButtons />
			</div>
		</>
	);
}

export default ChartsPage;
