import { Router } from "express";
import { deleteExpense, createExpense, updateExpense } from "../controllers/exp.controller.js";
import router from "./user.route";

router = Router();

router.route('/create').post(createExpense);
router.route('/update/:id').patch(updateExpense);
router.route('/delete/:id').delete(deleteExpense);

export default router;