import { Expense } from "../models/exp.model.js";

const createExpense = async (req, res) => {
    try {
        const { title, amount, category } = req.body;

        if (!title || !amount || !category) {
            return res.status(400).json({message: 'all fields are required!'});
        }
        const expense = await Expense.create({title, amount, category});
        res.status(201).json({message: 'Expense created successfully!', expense: {id: expense._id, title: expense.title}});
    } catch (error) {
        res.status(500).json({message: 'Server error!', error});
    }
}




const updateExpense = async (req, res) => {
    try {
        if(Object.keys(req.body)==0){
           return res.status(400).json({message: 'no input!'});   
        }
        const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if(!expense) return res.status(400).json({message: 'expense do not exist!'});  
        res.status(200).json({message: 'Expense updated successfully!', expense: expense});
        
    } catch (error) {
          res.status(500).json({message: 'Server error!', error});
    }
}

const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findByIdAndDelete(req.params.id);
        if(!expense) return res.status(400).json({message: 'expense do not exist!'});  
        res.status(200).json({message: 'Expense deleted successfully!', expense: expense});
        
    } catch (error) {
       res.status(500).json({message: 'Server error!', error});
    }
}

export {deleteExpense, updateExpense, createExpense};