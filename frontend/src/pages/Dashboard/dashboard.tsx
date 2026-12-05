import DashboardBudgetCards from "./dashboardBudgetCards";
import DashboardDoughnutChart from "./dashboardDoughnutChart";
import DashboardImportSummaryCard from "./dashboardImportSummaryCard";
import DashboardStatCards from "./dashboardStatCards";
import DashboardTransactionListCard from "./dashboardTransactionListCard";
import { Link } from "react-router-dom";

function DashboardPage() {
	return (
		<>
			<DashboardStatCards />

			<div className=' flex flex-row gap-4'>
				<Link to={"/Transactions"}>
					<DashboardTransactionListCard />
				</Link>

				<Link to={"/Charts"}>
					<DashboardDoughnutChart />
				</Link>
			</div>

			<Link to={"/Budgets"}>
				<DashboardBudgetCards />
			</Link>

			<Link to={"/Import"}>
				<DashboardImportSummaryCard />
			</Link>
		</>
	);
}

export default DashboardPage;
