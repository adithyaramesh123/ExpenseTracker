import Expense from "../models/Expense.js";

//adding expense using Expense model
export const addExpense = async (req, res) => { 
    try {
        const { title, amount, category } = req.body;
        const newExpense= new Expense({
            title,
            amount,
            category
        });
        await newExpense.save();
         res.status(201).json({message: 'Expense added successfully',success: true, expense: newExpense })
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//Get
export const getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find().sort({ createdAt: -1 })

        res.status(200).json({
            success: true,
            expenses
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

// Delete 
export const deleteExpense = async (req, res) => {
    try {
        const { id } = req.params

        const expense = await Expense.findByIdAndDelete(id)

        if (!expense) {
            return res.status(404).json({
                success: false,
                message: 'Expense not found'
            })
        }

        res.status(200).json({
            success: true,
            message: 'Expense deleted successfully'
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}