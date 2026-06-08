import dotenv from "dotenv";
dotenv.config();


import connectDB from './lib/database.js';
import express from 'express';
import authRoute from './routes/auth.js';
import cookieParser from 'cookie-parser';


const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended : false}));
const PORT  = process.env.PORT  || 8000;
await connectDB();

app.use('/api' , authRoute);



app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`) 
});



