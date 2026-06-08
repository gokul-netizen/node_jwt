import dotenv from "dotenv";
dotenv.config();
import { Client } from "pg";


const client = new Client({
    host: 'localhost',
    port: process.env.DB_PORT_NUMBER ,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME

});

async function connectDB(){
    try {
        await client.connect();
        console.log(`Connected to PostgreSQL`)
    } catch (error) {
        console.error('Connection error:', error.message);
    }
}

export default connectDB;
export { client };


