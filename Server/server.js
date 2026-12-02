import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./Config/db.js";
import expenseRoutes from './Route/ExpenseRoute.js'

dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());
app.use('/api/expenses', expenseRoutes);

app.use('/expenses', expenseRoutes);
app.get("/",(req,res)=>{
    res.send("Expense Tracker API is running");
})
const port = process.env.PORT || 5000;

try {
    await connectDB();
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
} catch (error) {
    console.error(`Server failed to start: ${error.message}`);
    process.exit(1);
}