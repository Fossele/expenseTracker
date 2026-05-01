import mongoose, {Schema} from "mongoose";


const expenseSchema = new Schema({
    title: {
        type: String,
        required: true,
        maxLength:100,
        trim: true,
    },
    amount: {
         type: Number,
         required: true,
         min: 1,
    },

    category: {
        type: String,
        enum: ["Groceries","Leisure","Electronics","Utilities","Clothing","Health","Others"],
        default: "Others"
    }

}, {timestamps});


export const Expense = mongoose.model('Expense', expenseSchema);