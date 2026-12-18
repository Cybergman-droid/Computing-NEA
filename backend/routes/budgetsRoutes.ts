import { Database } from "better-sqlite3";
import { Router } from "express";

export default function createBudgetsRoutes(db: Database) {
	const budgetRouter = Router();

	// TODO: make the POST route to create new categories

	return budgetRouter;
}
