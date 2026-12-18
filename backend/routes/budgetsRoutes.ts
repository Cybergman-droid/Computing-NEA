import { Database } from "better-sqlite3";
import { Router } from "express";

export default function createBudgetsRoutes(db: Database) {
	const budgetRouter = Router();

	// TODO: make the POST route to create new budgets categories

	budgetRouter.get('/status', (request: Request, response: Response) => {
		const budgetsSelectStatement = `
		SELECT * FROM budgets`

		const  data = db.prepare(budgetsSelectStatement).all()
		console.log(data)
	})

	return budgetRouter;
}
